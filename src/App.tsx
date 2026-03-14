import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Telescope, Map, ListOrdered, Lightbulb, Target, Compass, ArrowRight, CheckCircle2, Layers, Columns, Rows } from 'lucide-react';

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setStartY(e.pageY - scrollRef.current.offsetTop);
    setScrollLeft(scrollRef.current.scrollLeft);
    setScrollTop(scrollRef.current.scrollTop);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const y = e.pageY - scrollRef.current.offsetTop;
    const walkX = (x - startX) * 1.5;
    const walkY = (y - startY) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walkX;
    scrollRef.current.scrollTop = scrollTop - walkY;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-blue-200 selection:text-blue-900">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-700 font-bold text-lg tracking-tight">
            <Compass className="w-6 h-6" />
            <span>ITBA Knowledge Hub</span>
          </div>
          <div className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full hidden sm:block">
            Chủ đề: Thuật ngữ chuyên môn & Tư duy phân tích
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <motion.article 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Header Section */}
          <motion.header variants={itemVariants} className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold tracking-wide uppercase">
              <Target className="w-4 h-4" />
              Bài học #02
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Tầm nhìn & Bức tranh tổng thể
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed text-justify">
              Khi bắt đầu một dự án phần mềm, các ITBA thường có xu hướng "nhảy" ngay vào việc viết chi tiết các yêu cầu (Requirements) hoặc vẽ các luồng quy trình (Flowcharts) phức tạp. Tuy nhiên, điều này rất dễ dẫn đến hội chứng "thầy bói xem voi" – hiểu rất rõ một tính năng nhỏ nhưng lại không biết nó đóng góp gì cho mục tiêu chung. Vì vậy, trước khi đi vào chi tiết, bạn <strong>bắt buộc phải nhìn thấy bức tranh tổng thể</strong> để biết mình đang đứng ở đâu trong dự án.
            </p>
          </motion.header>

          {/* Core Concept Section */}
          <motion.section variants={itemVariants} className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3 border-b border-slate-100 pb-6">
              <Telescope className="w-8 h-8 text-blue-600" />
              Tại sao cần "Bức tranh tổng thể"?
            </h2>
            <div className="prose prose-lg text-slate-600 max-w-none space-y-6">
              <p className="text-justify leading-relaxed">
                Hãy tưởng tượng bạn đang xây dựng một tòa nhà. Bạn không thể bắt đầu bằng việc chọn màu sơn cho sảnh chính hay thiết kế tay nắm cửa khi chưa có <strong>bản vẽ kiến trúc tổng thể</strong> của cả tòa nhà. Nếu thiếu đi bản vẽ này, các tầng có thể không khớp nhau, hệ thống điện nước sẽ chồng chéo, và cuối cùng tòa nhà có thể sụp đổ.
              </p>
              <p className="text-justify leading-relaxed">
                Trong phát triển phần mềm (đặc biệt là Agile/Scrum), "Bức tranh tổng thể" giúp BA, Product Owner (PO) và đội ngũ phát triển (Dev, QA) luôn bám sát mục tiêu cốt lõi, tránh việc lãng phí tài nguyên vào những tính năng không mang lại giá trị (Gold-plating) hoặc làm sai lệch định hướng ban đầu. Bức tranh này được cấu thành từ 3 trụ cột chính: <strong>Product Vision</strong>, <strong>User Story Map</strong>, và <strong>Product Backlog</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <Telescope className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">1. Product Vision</h3>
                <p className="text-base text-slate-600 leading-relaxed text-justify">
                  <strong>Tầm nhìn sản phẩm:</strong> Là "ngọn hải đăng" dẫn đường. Nó trả lời cho câu hỏi "Tại sao chúng ta làm sản phẩm này?", "Khách hàng mục tiêu là ai?" và "Giá trị cốt lõi (USP) mang lại là gì?". Mọi tính năng được xây dựng đều phải phục vụ cho tầm nhìn này.
                </p>
              </div>
              
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 hover:shadow-md transition-shadow ring-2 ring-blue-500/20">
                <div className="w-14 h-14 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                  <Map className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">2. User Story Map</h3>
                <p className="text-base text-slate-600 leading-relaxed text-justify">
                  <strong>Bản đồ câu chuyện người dùng:</strong> Là công cụ trực quan hóa không gian 2 chiều (2D). Nó mô tả toàn bộ hành trình trải nghiệm của người dùng từ đầu đến cuối, giúp team nhìn thấy bức tranh toàn cảnh thay vì một danh sách công việc phẳng.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <ListOrdered className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">3. Product Backlog</h3>
                <p className="text-base text-slate-600 leading-relaxed text-justify">
                  <strong>Danh sách công việc:</strong> Là một danh sách phẳng (1D) chứa tất cả các yêu cầu, tính năng, lỗi (bugs) cần làm. Chúng được sắp xếp theo thứ tự ưu tiên nghiêm ngặt (từ trên xuống dưới) để team Development biết cần làm gì tiếp theo.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Deep Dive: User Story Map Section */}
          <motion.section variants={itemVariants} className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200">
            <div className="flex items-center gap-4 mb-8 border-b border-slate-100 pb-6">
              <div className="p-3 bg-indigo-100 text-indigo-700 rounded-xl">
                <Layers className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Deep Dive: User Story Map là gì?</h2>
                <p className="text-slate-500 mt-1 font-medium">Công cụ mạnh mẽ nhất để chống lại sự "mù mờ" về tổng thể</p>
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-lg text-slate-600 leading-relaxed text-justify">
                Khái niệm <strong>User Story Mapping</strong> được giới thiệu bởi Jeff Patton. Khác với Product Backlog truyền thống chỉ là một danh sách các công việc xếp chồng lên nhau (dễ làm mất đi bối cảnh sử dụng của người dùng), User Story Map sắp xếp các yêu cầu thành một <strong>bản đồ 2 chiều (2D)</strong>.
              </p>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Cấu trúc 3 tầng của User Story Map:</h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-xl">1</div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <Columns className="w-5 h-5 text-blue-600" />
                        The Backbone (Xương sống / User Activities)
                      </h4>
                      <p className="text-slate-600 mt-2 text-justify leading-relaxed">
                        Nằm ở hàng trên cùng của bản đồ (Trục X). Đây là các hoạt động lớn, cấp cao nhất mà người dùng thực hiện theo trình tự thời gian. Ví dụ trong app mua sắm: <em>Tìm kiếm sản phẩm → Chọn sản phẩm → Thanh toán → Nhận hàng</em>. Nó tạo thành "xương sống" của toàn bộ hệ thống.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-xl">2</div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <Rows className="w-5 h-5 text-indigo-600" />
                        User Tasks (Nhiệm vụ của người dùng)
                      </h4>
                      <p className="text-slate-600 mt-2 text-justify leading-relaxed">
                        Nằm ngay dưới Backbone. Đây là các bước cụ thể hơn để hoàn thành một Activity. Ví dụ dưới Activity "Thanh toán", ta có các Tasks: <em>Nhập địa chỉ giao hàng, Chọn phương thức thanh toán, Xác nhận đơn</em>.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-xl">3</div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <ListOrdered className="w-5 h-5 text-emerald-600" />
                        User Stories (Chi tiết yêu cầu & Phân chia Release)
                      </h4>
                      <p className="text-slate-600 mt-2 text-justify leading-relaxed">
                        Nằm ở trục dọc (Trục Y) bên dưới mỗi Task. Đây là các tính năng chi tiết được viết dưới dạng User Story. Các story được sắp xếp từ trên xuống dưới theo mức độ quan trọng. Nhờ cấu trúc này, BA có thể dễ dàng kẻ các đường ngang để chia giai đoạn phát hành (Release 1, Release 2, MVP).
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-5 bg-blue-50 rounded-xl border border-blue-100 flex gap-3 items-start">
                  <Lightbulb className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-900 text-justify leading-relaxed">
                    <strong>Mẹo thực chiến:</strong> Trên thực tế, ngoài việc vẽ sơ đồ 2D trên bảng trắng hoặc Miro/Figma, các BA thường số hóa Story Map thành dạng <strong>Bảng (Tabular View)</strong> trên Excel/Jira với các cột: <em>As a role, Epic, Sub-epic, User Story, So that</em> để dễ dàng quản lý hàng trăm yêu cầu.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Example Section */}
          <motion.section variants={itemVariants} className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-indigo-900 rounded-3xl transform -rotate-1 scale-[1.02] opacity-100"></div>
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-blue-100 relative z-10">
              <div className="flex items-center gap-4 mb-8 border-b border-slate-100 pb-6">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-xl shadow-inner">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Ví dụ thực tế: Ứng dụng đặt đồ ăn (Food App)</h2>
                  <p className="text-slate-500 mt-1 font-medium">Cách áp dụng Vision, Story Map và Backlog vào thực tiễn</p>
                </div>
              </div>

              <div className="space-y-12">
                {/* Vision Example */}
                <div className="bg-blue-50/50 p-8 rounded-3xl border border-blue-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full blur-3xl -mr-10 -mt-10 opacity-50"></div>
                  <div className="relative z-10">
                    <h4 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center text-lg shadow-sm">1</div>
                      Tầm nhìn (Product Vision)
                    </h4>
                    <p className="text-slate-700 text-lg italic text-justify leading-relaxed border-l-4 border-blue-500 pl-5 ml-2">
                      "Trở thành ứng dụng cứu đói số 1 cho dân văn phòng, giúp họ đặt bữa trưa nhanh chóng chỉ trong 3 lượt chạm (clicks), đảm bảo giao hàng nóng hổi dưới 30 phút."
                    </p>
                  </div>
                </div>

                {/* Map Example (Visual Representation) */}
                <div className="bg-indigo-50/30 p-8 rounded-3xl border border-indigo-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200 rounded-full blur-3xl -mr-10 -mt-10 opacity-50"></div>
                  <div className="relative z-10">
                    <h4 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3 border-b border-indigo-100 pb-6">
                      <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-lg shadow-sm">2</div>
                      User Story Map (Bản đồ câu chuyện)
                    </h4>
                    
                    <div className="space-y-12">
                      {/* 2.1 */}
                      <div>
                        <h5 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                          <span className="text-indigo-600">2.1.</span> Trực quan hóa Không gian 2D
                        </h5>
                        <p className="text-slate-600 mb-6 text-justify leading-relaxed">
                          Dưới đây là cách BA phân rã hành trình của người dùng trên không gian 2 chiều. Trục ngang là thời gian (hành trình), trục dọc là mức độ ưu tiên của tính năng.
                        </p>
                        
                        {/* Visual Story Map */}
                        <div className="overflow-x-auto pb-4">
                          <div className="min-w-[1100px] space-y-4">
                            {/* Backbone / Activities */}
                            <div className="flex gap-4">
                              <div className="w-32 shrink-0 flex items-center justify-end pr-4 font-bold text-slate-400 uppercase text-sm text-right">Activities<br/>(Backbone)</div>
                              <div className="flex-1 grid grid-cols-8 gap-4">
                                <div className="col-span-2 bg-indigo-600 text-white p-3 rounded-lg font-bold text-center shadow-sm">Tìm Quán Ăn</div>
                                <div className="col-span-2 bg-indigo-600 text-white p-3 rounded-lg font-bold text-center shadow-sm">Chọn Món</div>
                                <div className="col-span-2 bg-indigo-600 text-white p-3 rounded-lg font-bold text-center shadow-sm">Thanh Toán</div>
                                <div className="col-span-2 bg-indigo-600 text-white p-3 rounded-lg font-bold text-center shadow-sm">Nhận Hàng</div>
                              </div>
                            </div>

                            {/* Tasks */}
                            <div className="flex gap-4">
                              <div className="w-32 shrink-0 flex items-center justify-end pr-4 font-bold text-slate-400 uppercase text-sm text-right">User Tasks</div>
                              <div className="flex-1 grid grid-cols-8 gap-4">
                                <div className="bg-indigo-100 text-indigo-800 p-2 rounded-lg font-medium text-xs text-center border border-indigo-200 flex items-center justify-center">Tìm kiếm & Lọc</div>
                                <div className="bg-indigo-100 text-indigo-800 p-2 rounded-lg font-medium text-xs text-center border border-indigo-200 flex items-center justify-center">Gợi ý quán</div>
                                <div className="bg-indigo-100 text-indigo-800 p-2 rounded-lg font-medium text-xs text-center border border-indigo-200 flex items-center justify-center">Quản lý giỏ hàng</div>
                                <div className="bg-indigo-100 text-indigo-800 p-2 rounded-lg font-medium text-xs text-center border border-indigo-200 flex items-center justify-center">Tùy chỉnh món</div>
                                <div className="bg-indigo-100 text-indigo-800 p-2 rounded-lg font-medium text-xs text-center border border-indigo-200 flex items-center justify-center">Phương thức</div>
                                <div className="bg-indigo-100 text-indigo-800 p-2 rounded-lg font-medium text-xs text-center border border-indigo-200 flex items-center justify-center">Khuyến mãi</div>
                                <div className="bg-indigo-100 text-indigo-800 p-2 rounded-lg font-medium text-xs text-center border border-indigo-200 flex items-center justify-center">Theo dõi đơn</div>
                                <div className="bg-indigo-100 text-indigo-800 p-2 rounded-lg font-medium text-xs text-center border border-indigo-200 flex items-center justify-center">Đánh giá</div>
                              </div>
                            </div>

                            {/* MVP Release Line */}
                            <div className="relative py-2">
                              <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t-2 border-dashed border-emerald-500"></div>
                              </div>
                              <div className="relative flex justify-start">
                                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200 ml-36">Release 1 (MVP - Bắt buộc phải có)</span>
                              </div>
                            </div>

                            {/* Stories - High Priority */}
                            <div className="flex gap-4">
                              <div className="w-32 shrink-0 flex items-center justify-end pr-4 font-bold text-slate-400 uppercase text-sm text-right">Stories<br/>(High Pri)</div>
                              <div className="flex-1 grid grid-cols-8 gap-4">
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center text-center">Tìm bằng từ khóa</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center text-center">Xem quán gần tôi</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center text-center">Thêm/xóa món</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center text-center">Chọn topping</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center text-center">Tiền mặt (COD)</div>
                                <div className="bg-slate-50 p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-400 opacity-50 border-dashed flex items-center justify-center text-center">(Chưa có)</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center text-center">Trạng thái (Text)</div>
                                <div className="bg-slate-50 p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-400 opacity-50 border-dashed flex items-center justify-center text-center">(Chưa có)</div>
                              </div>
                            </div>

                            {/* Release 2 Line */}
                            <div className="relative py-2">
                              <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t-2 border-dashed border-amber-400"></div>
                              </div>
                              <div className="relative flex justify-start">
                                <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold border border-amber-200 ml-36">Release 2 (Nâng cao trải nghiệm)</span>
                              </div>
                            </div>

                            {/* Stories - Medium Priority */}
                            <div className="flex gap-4">
                              <div className="w-32 shrink-0 flex items-center justify-end pr-4 font-bold text-slate-400 uppercase text-sm text-right">Stories<br/>(Med Pri)</div>
                              <div className="flex-1 grid grid-cols-8 gap-4">
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 opacity-80 flex items-center justify-center text-center">Lọc theo đánh giá</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 opacity-80 flex items-center justify-center text-center">Xem quán khuyến mãi</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 opacity-80 flex items-center justify-center text-center">Đổi số lượng</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 opacity-80 flex items-center justify-center text-center">Ghi chú cho quán</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 opacity-80 flex items-center justify-center text-center">Momo/ZaloPay</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 opacity-80 flex items-center justify-center text-center">Nhập mã giảm giá</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 opacity-80 flex items-center justify-center text-center">Vị trí tài xế (Map)</div>
                                <div className="bg-white p-2 rounded-lg text-xs border border-slate-200 shadow-sm text-slate-700 opacity-80 flex items-center justify-center text-center">Đánh giá sao</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Tabular Story Map Example */}
                      <div className="pt-10 border-t border-indigo-100">
                        <h5 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                          <span className="text-indigo-600">2.2.</span> Cấu trúc Bảng (Tabular View)
                        </h5>
                        <p className="text-slate-600 mb-6 text-justify leading-relaxed">
                          Bên cạnh việc vẽ sơ đồ 2D, các ITBA thường trình bày Story Map dưới dạng cấu trúc bảng (thường dùng trên Excel, Google Sheets hoặc Jira/Confluence). Cách này kết hợp chặt chẽ với cú pháp chuẩn của User Story, giúp kiểm soát tốt hệ thống phân cấp (Hierarchy) và dễ dàng quản lý số lượng lớn yêu cầu.
                        </p>
                        
                        <div 
                          ref={scrollRef}
                          onMouseDown={handleMouseDown}
                          onMouseLeave={handleMouseLeave}
                          onMouseUp={handleMouseUp}
                          onMouseMove={handleMouseMove}
                          className={`overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm ${isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'}`}
                        >
                          <table className="w-full text-sm text-left border-collapse min-w-[900px]">
                            <thead>
                              <tr className="bg-indigo-50 text-indigo-900 border-b-2 border-indigo-200">
                                <th className="p-4 font-bold w-[15%]">As a role<br/><span className="text-xs font-normal text-indigo-600">(Vai trò)</span></th>
                                <th className="p-4 font-bold w-[15%]">Epic<br/><span className="text-xs font-normal text-indigo-600">(Tính năng lớn)</span></th>
                                <th className="p-4 font-bold w-[15%]">Sub-epic<br/><span className="text-xs font-normal text-indigo-600">(Tính năng con)</span></th>
                                <th className="p-4 font-bold w-[35%]">User Story<br/><span className="text-xs font-normal text-indigo-600">(Tôi muốn...)</span></th>
                                <th className="p-4 font-bold w-[20%]">So that<br/><span className="text-xs font-normal text-indigo-600">(Để làm gì?)</span></th>
                              </tr>
                            </thead>
                            <tbody className="text-slate-700 divide-y divide-slate-100">
                              {/* Epic 1: Tìm Quán Ăn */}
                              <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-medium text-slate-900 border-r border-slate-200 align-top bg-slate-50/50" rowSpan={14}>Khách hàng</td>
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={4}>Tìm Quán Ăn</td>
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={2}>Tìm kiếm & Lọc</td>
                                <td className="p-4 font-medium text-blue-700">Tôi muốn tìm kiếm quán ăn bằng từ khóa</td>
                                <td className="p-4 text-slate-500">Tôi nhanh chóng tìm thấy quán quen thuộc</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-medium text-blue-700">Tôi muốn lọc quán ăn theo đánh giá sao</td>
                                <td className="p-4 text-slate-500">Tôi chọn được quán ăn ngon, chất lượng</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors border-t border-slate-100">
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={2}>Gợi ý quán</td>
                                <td className="p-4 font-medium text-blue-700">Tôi muốn xem danh sách quán ở gần tôi</td>
                                <td className="p-4 text-slate-500">Tôi có thể đặt đồ ăn giao nhanh hơn</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-medium text-blue-700">Tôi muốn xem các quán đang có khuyến mãi</td>
                                <td className="p-4 text-slate-500">Tôi tiết kiệm được chi phí đặt món</td>
                              </tr>

                              {/* Epic 2: Chọn Món */}
                              <tr className="hover:bg-slate-50 transition-colors border-t border-slate-200">
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={4}>Chọn Món</td>
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={2}>Quản lý giỏ hàng</td>
                                <td className="p-4 font-medium text-blue-700">Tôi muốn thêm/xóa món ăn vào giỏ hàng</td>
                                <td className="p-4 text-slate-500">Tôi có thể điều chỉnh danh sách món trước khi đặt</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-medium text-blue-700">Tôi muốn thay đổi số lượng của từng món</td>
                                <td className="p-4 text-slate-500">Tôi đặt đúng phần ăn cho nhóm của mình</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors border-t border-slate-100">
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={2}>Tùy chỉnh món</td>
                                <td className="p-4 font-medium text-blue-700">Tôi muốn chọn thêm topping (trân châu, đá...)</td>
                                <td className="p-4 text-slate-500">Tôi có ly nước đúng sở thích cá nhân</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-medium text-blue-700">Tôi muốn ghi chú thêm cho quán ăn (ví dụ: ít cay)</td>
                                <td className="p-4 text-slate-500">Quán chuẩn bị món ăn đúng khẩu vị của tôi</td>
                              </tr>

                              {/* Epic 3: Thanh Toán */}
                              <tr className="hover:bg-slate-50 transition-colors border-t border-slate-200">
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={3}>Thanh Toán</td>
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={2}>Phương thức</td>
                                <td className="p-4 font-medium text-blue-700">Tôi muốn chọn thanh toán bằng Tiền mặt (COD)</td>
                                <td className="p-4 text-slate-500">Tôi có thể trả tiền khi nhận được đồ ăn</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-medium text-blue-700">Tôi muốn chọn thanh toán bằng Momo/ZaloPay</td>
                                <td className="p-4 text-slate-500">Tôi thanh toán nhanh chóng không cần tiền lẻ</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors border-t border-slate-100">
                                <td className="p-4 border-r border-slate-200 align-top bg-white">Khuyến mãi</td>
                                <td className="p-4 font-medium text-blue-700">Tôi muốn nhập mã giảm giá trước khi đặt</td>
                                <td className="p-4 text-slate-500">Tôi được giảm tổng tiền thanh toán</td>
                              </tr>

                              {/* Epic 4: Nhận Hàng */}
                              <tr className="hover:bg-slate-50 transition-colors border-t border-slate-200">
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={3}>Nhận Hàng</td>
                                <td className="p-4 border-r border-slate-200 align-top bg-white" rowSpan={2}>Theo dõi đơn</td>
                                <td className="p-4 font-medium text-blue-700">Tôi muốn xem trạng thái đơn hàng bằng chữ</td>
                                <td className="p-4 text-slate-500">Tôi biết tiến độ chuẩn bị của bữa ăn</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-medium text-blue-700">Tôi muốn xem vị trí tài xế trên bản đồ</td>
                                <td className="p-4 text-slate-500">Tôi canh thời gian xuống nhận hàng chính xác</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition-colors border-t border-slate-100">
                                <td className="p-4 border-r border-slate-200 align-top bg-white">Đánh giá</td>
                                <td className="p-4 font-medium text-blue-700">Tôi muốn đánh giá sao cho quán ăn và tài xế</td>
                                <td className="p-4 text-slate-500">Tôi có thể phản hồi về chất lượng dịch vụ</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Backlog Example */}
                <div className="bg-emerald-50/30 p-8 rounded-3xl border border-emerald-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200 rounded-full blur-3xl -mr-10 -mt-10 opacity-50"></div>
                  <div className="relative z-10">
                    <h4 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center text-lg shadow-sm">3</div>
                      Product Backlog (Danh sách thực thi)
                    </h4>
                    <p className="text-slate-600 mb-6 text-justify leading-relaxed">
                      Từ Story Map ở trên, BA sẽ "nhặt" các thẻ (stories) ở phần MVP (Release 1) bỏ vào một danh sách phẳng để team Dev bắt đầu code trong Sprint đầu tiên. Backlog lúc này sẽ trông như sau:
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
                        <div className="flex items-center gap-4">
                          <span className="text-slate-400 font-mono text-sm w-6">#1</span>
                          <div>
                            <div className="text-slate-800 font-medium">Tìm bằng từ khóa</div>
                            <div className="text-xs text-slate-500 mt-1">Epic: Tìm Quán Ăn • Sub-epic: Tìm kiếm & Lọc</div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">Cao nhất</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
                        <div className="flex items-center gap-4">
                          <span className="text-slate-400 font-mono text-sm w-6">#2</span>
                          <div>
                            <div className="text-slate-800 font-medium">Xem quán gần tôi</div>
                            <div className="text-xs text-slate-500 mt-1">Epic: Tìm Quán Ăn • Sub-epic: Gợi ý quán</div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">Cao nhất</span>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
                        <div className="flex items-center gap-4">
                          <span className="text-slate-400 font-mono text-sm w-6">#3</span>
                          <div>
                            <div className="text-slate-800 font-medium">Thêm/xóa món</div>
                            <div className="text-xs text-slate-500 mt-1">Epic: Chọn Món • Sub-epic: Quản lý giỏ hàng</div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">Cao nhất</span>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
                        <div className="flex items-center gap-4">
                          <span className="text-slate-400 font-mono text-sm w-6">#4</span>
                          <div>
                            <div className="text-slate-800 font-medium">Chọn topping</div>
                            <div className="text-xs text-slate-500 mt-1">Epic: Chọn Món • Sub-epic: Tùy chỉnh món</div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">Cao</span>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
                        <div className="flex items-center gap-4">
                          <span className="text-slate-400 font-mono text-sm w-6">#5</span>
                          <div>
                            <div className="text-slate-800 font-medium">Tiền mặt (COD)</div>
                            <div className="text-xs text-slate-500 mt-1">Epic: Thanh Toán • Sub-epic: Phương thức</div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">Cao</span>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
                        <div className="flex items-center gap-4">
                          <span className="text-slate-400 font-mono text-sm w-6">#6</span>
                          <div>
                            <div className="text-slate-800 font-medium">Trạng thái (Text)</div>
                            <div className="text-xs text-slate-500 mt-1">Epic: Nhận Hàng • Sub-epic: Theo dõi đơn</div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">Cao</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Takeaways Section */}
          <motion.section variants={itemVariants} className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl">
            <h2 className="text-3xl font-bold mb-8 border-b border-slate-700 pb-6">Tổng kết: Tại sao BA cần nắm rõ điều này?</h2>
            <ul className="space-y-6">
              {[
                "Tránh hội chứng 'thầy bói xem voi': Không bị lạc lối vào các chi tiết kỹ thuật vụn vặt mà quên mất mục tiêu kinh doanh của sản phẩm.",
                "Xác định đúng MVP (Minimum Viable Product): Nhờ User Story Map, BA dễ dàng vạch ra ranh giới đâu là những tính năng bắt buộc phải có để sản phẩm chạy được luồng cơ bản nhất, đâu là tính năng có thể làm sau.",
                "Giao tiếp hiệu quả: Story Map là ngôn ngữ chung tuyệt vời nhất giữa Khách hàng (Business) và Đội phát triển (Technical). Nó trực quan, dễ hiểu và tập trung hoàn toàn vào trải nghiệm người dùng."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0 mt-1" />
                  <span className="text-slate-300 text-lg leading-relaxed text-justify">{text}</span>
                </li>
              ))}
            </ul>
          </motion.section>

        </motion.article>
      </main>
    </div>
  );
}
