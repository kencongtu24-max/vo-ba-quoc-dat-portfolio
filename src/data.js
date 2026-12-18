export const role = "Information Technology Student";

// Short intro shown under the name at the top of the page.
export const headline =
  "Sinh viên Công nghệ Thông tin tại Trường Đại học Đông Á, định hướng Web & Software Development. Tự xây dựng ứng dụng web từ phân tích yêu cầu, thiết kế, lập trình đến triển khai thực tế.";

export const aboutInfo = [
  { icon: "🎂", label: "Ngày sinh", value: "02/11/2004" },
  { icon: "📍", label: "Quê quán", value: "Hà Tĩnh" },
];

// Shown as a pill beside email and phone in the header.
export const location = "Đà Nẵng";

export const education = [
  { title: "Đại học Đông Á – Đà Nẵng", detail: "Ngành Công nghệ thông tin · Khóa K25" },
];

export const itSkills = [
  {
    cat: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite", "Tailwind CSS", "Bootstrap", "Ant Design", "React Router", "Recharts", "Three.js"],
  },
  { cat: "Mobile", items: ["React Native", "Expo", "PWA"] },
  {
    cat: "Backend",
    items: ["Node.js", "Express", "NestJS", "Python", "Django", "FastAPI", "Java", "Spring Boot", "Prisma", "TypeORM", "REST API", "JWT"],
  },
  { cat: "Database", items: ["PostgreSQL", "MySQL", "SQL Server", "SQLite", "Cloud Firestore", "Qdrant"] },
  {
    cat: "DevOps",
    items: ["Docker", "Nginx", "Caddy", "Cloudflare Tunnel", "Vercel", "Render", "GitHub Actions"],
  },
  { cat: "Testing", items: ["Playwright", "Node Test Runner", "Django Test", "pytest"] },
  { cat: "Tools", items: ["Git", "GitHub", "FFmpeg"] },
  {
    cat: "AI",
    items: ["Claude API", "OpenAI API", "Gemini", "Google ADK", "RAG", "AI Agent", "PyTorch", "ONNX Runtime", "Whisper", "VieNeu-TTS", "CosyVoice"],
  },
];

export const itPersonalProjects = [
  {
    tag: "Website bán hàng",
    title: "NexTech",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    image: "projects/nextech.jpg",
    desc: "Giao diện cửa hàng điện thoại và phụ kiện với mô hình điện thoại 3D, đi trọn luồng từ chọn máy, giỏ hàng đến tra cứu đơn.",
    features: [
      "Mô hình điện thoại 3D dựng bằng Three.js ngay ở đầu trang.",
      "Cửa hàng lọc theo danh mục, thương hiệu, khoảng giá; tìm kiếm và 6 kiểu sắp xếp, bộ lọc lưu trên đường dẫn.",
      "Trang sản phẩm chọn màu, dung lượng; giá tự đổi theo dung lượng.",
      "Giỏ hàng, mã giảm giá, chọn cách giao hàng và thanh toán, đặt đơn và tra cứu đơn.",
      "Danh sách yêu thích, tài khoản, tin tức, hỏi đáp và các trang chính sách.",
      "Bản demo frontend: sản phẩm mẫu, giỏ hàng và đơn hàng lưu trên trình duyệt, chưa có thanh toán thật.",
    ],
    tools: ["React 18", "Vite", "React Router", "Three.js", "React Three Fiber", "localStorage"],
  },
  {
    tag: "Website du lịch",
    title: "TripNest",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    image: "projects/tripnest.jpg",
    desc: "Website tour du lịch Việt Nam: tìm tour, xem lịch trình từng ngày, đặt chỗ và tự tra cứu hoặc hủy đơn.",
    features: [
      "Tìm tour và điểm đến không cần gõ dấu; lọc theo vùng miền, thời gian, giá và sắp xếp.",
      "Trang tour có thư viện ảnh, lịch trình từng ngày, dịch vụ bao gồm và chọn số khách.",
      "Đặt tour: kiểm tra thông tin nhập, tính giá người lớn / trẻ em và tiền cọc, cấp mã đơn.",
      "Tra cứu đơn bằng mã và số điện thoại; hủy đơn có báo mức hoàn tiền theo số ngày còn lại.",
      "Tour yêu thích, trang điểm đến, blog, chính sách và liên hệ.",
      "Bản demo frontend: tour mẫu, đơn đặt lưu trên trình duyệt, chưa có thanh toán thật.",
    ],
    tools: ["React 19", "Vite", "React Router", "localStorage"],
  },
  {
    tag: "Website giới thiệu",
    title: "Momentia",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    image: "projects/momentia.jpg",
    desc: "Website studio chụp ảnh cưới: bộ sưu tập ảnh, bảng giá theo gói, cẩm nang cưới và form đặt lịch.",
    features: [
      "Bộ sưu tập lọc theo thể loại, xem ảnh phóng to và chuyển ảnh bằng phím mũi tên.",
      "Bảng giá 3 gói chụp, dịch vụ lẻ và chính sách; bấm chọn gói thì form đặt lịch điền sẵn gói đó.",
      "Form đặt lịch kiểm tra số điện thoại, email, ngày cưới rồi mở ứng dụng email với nội dung soạn sẵn.",
      "Cẩm nang cưới, quy trình làm việc, câu hỏi thường gặp, bản đồ và nút gọi / Zalo.",
      "Toàn bộ nội dung nằm trong một file dữ liệu để dễ thay; hiện dùng thông tin studio và ảnh mẫu.",
    ],
    tools: ["React 18", "Vite", "React Router", "CSS"],
  },
  {
    tag: "Website giới thiệu",
    title: "HeritageGo Hội An",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    desc: "Hướng dẫn viên thuyết minh 5 ngôn ngữ cho Làng gốm Thanh Hà và Làng rau Trà Quế — công trình Chuyển đổi số của tuổi trẻ ĐH Đông Á.",
    link: "https://huongdanvien.tuoitredaihocdonga.org.vn",
    image: "projects/heritagego.jpg",
    features: [
      "Thuyết minh thu sẵn 5 ngôn ngữ (Việt, Anh, Trung, Nhật, Hàn), khoảng 189 phút âm thanh cho hai làng nghề.",
      "Nghe từng mục hoặc toàn bài; tự mở và cuộn tới mục đang đọc, đổi ngôn ngữ vẫn nghe tiếp đúng mục.",
      "Điều khiển từ màn hình khóa, tai nghe (Media Session) và phím tắt.",
      "Trình phát cố định: tua, chỉnh tốc độ 0,75×–1,5×, tự chuyển mục, nhớ chỗ đang nghe khi mở lại trang.",
      "Thư viện ảnh phóng to, vuốt chuyển ảnh; bản đồ Google Maps có nút chỉ đường.",
      "Nhạc nền acoustic phát lặp, tự tạm dừng khi chuyển tab, bật/tắt và ghi nhớ lựa chọn.",
      "Nút liên hệ Zalo / Gọi điện, màu sắc riêng cho từng làng, hiển thị tốt trên điện thoại.",
    ],
    tools: ["React 18", "Vite 5", "Web Audio API", "Media Session API", "VieNeu-TTS", "CosyVoice 2", "Whisper", "FFmpeg", "Google Maps"],
  },
  {
    tag: "Ứng dụng quản lý",
    title: "FinFlow",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    desc: "Quản lý chi tiêu gọn như một tờ lịch bóc: ngân sách, mục tiêu tiết kiệm, báo cáo trực quan — dữ liệu chỉ nằm trên máy bạn.",
    link: "https://quan-ly-chi-tieu-gilt.vercel.app/#/dashboard",
    image: "projects/finflow.jpg",
    features: [
      "Trang Tổng quan dạng lịch bóc: số đã chi hôm nay, lịch tháng tô màu theo mức chi, nhận xét nhanh về chi tiêu.",
      "Tổng quan số dư, thu nhập, chi tiêu, tiết kiệm; biểu đồ 6 tháng, ngân sách và các khoản sắp tới.",
      "Thêm, sửa, xoá thu – chi có hoàn tác; lịch sử giao dịch tìm kiếm không dấu, lọc và sắp xếp.",
      "Danh mục tuỳ chỉnh biểu tượng, màu; ngân sách theo tháng và theo danh mục, cảnh báo sắp hết / vượt.",
      "Chi cố định hằng tuần / tháng / năm, tự ghi nhận giao dịch khi đến hạn.",
      "Báo cáo theo ngày, tháng, danh mục, so sánh với kỳ trước; mỗi biểu đồ có dạng bảng đi kèm.",
      "Tìm kiếm nhanh ⌘K, giao diện sáng / tối, xuất CSV, PDF, JSON để sao lưu và khôi phục.",
      "Nhiều tài khoản (tiền mặt, ngân hàng, ví điện tử, thẻ), chuyển tiền giữa các tài khoản.",
      "Mục tiêu tiết kiệm: nạp / rút, theo dõi tiến độ, tính số tiền cần góp mỗi tháng.",
    ],
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "localStorage"],
  },
  {
    tag: "Ứng dụng quản lý",
    title: "CenterX",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    link: "https://centerx-cyan.vercel.app",
    image: "projects/centerx.jpg",
    desc: "Vận hành trung tâm giáo dục ngoài giờ trọn gói: lớp học, điểm danh, học phí, công nợ và cổng thông tin riêng cho phụ huynh.",
    features: [
      "Điểm danh theo buổi: tự cộng buổi đã dạy, tính % chuyên cần, vắng thì tạo yêu cầu học bù và báo phụ huynh.",
      "Cổng phụ huynh: lịch học, điểm danh, học bạ, ảnh lớp, học phí và nhắn tin với giáo viên.",
      "Học phí: gói học, hoá đơn, công nợ tự tính quá hạn, thu nhiều lần, in phiếu thu; sổ thu – chi theo tháng, xuất CSV.",
      "Phân quyền 5 vai trò (Admin, Quản lý, Giáo viên, Tư vấn viên, Phụ huynh), kiểm tra quyền ở server; nhật ký thao tác trước / sau.",
      "Bảo mật: mật khẩu bcrypt, JWT trong cookie httpOnly, giới hạn đăng nhập sai, bắt đổi mật khẩu lần đầu.",
      "Lịch làm việc theo tuần (lịch dạy, ca làm, lịch hẹn), tự sinh các buổi còn lại của lớp theo lịch cố định.",
      "Chuyển học viên học thử thành học viên chính thức: tạo hồ sơ, xếp lớp và hoá đơn học phí.",
      "Báo cáo học viên, chuyển đổi học thử, chuyên cần, thu – chi, công nợ, giờ dạy; sao lưu CSDL tự động hằng ngày.",
      "Tài liệu theo lớp, tài liệu chung và nội bộ; thông báo trong ứng dụng kèm hàng đợi SMS / Zalo cho phụ huynh.",
    ],
    tools: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "bcrypt",
      "Docker Compose",
      "Caddy",
      "Vercel",
      "Neon",
      "Node Test Runner",
    ],
  },
  {
    tag: "Ứng dụng AI",
    title: "PersonalAIAgentPro",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    image: "projects/personalaiagentpro.jpg",
    desc: "Aether — trợ lý AI cá nhân gom trò chuyện, AI Agent, kho kiến thức và công việc vào một nơi, trên dữ liệu của chính bạn.",
    features: [
      "AI Chat stream câu trả lời, tự tìm trong kiến thức cá nhân (RAG) và trích nguồn tới đúng đoạn, mục và số trang.",
      "AI Agent lập kế hoạch và gọi công cụ tạo / sửa việc, dự án, kiến thức; mỗi hành động ghi dữ liệu đều chờ người dùng duyệt.",
      "Nhiều người dùng bằng mã mời, xác thực 2 lớp (TOTP), mã hoá API key AES-256-GCM, xuất / nhập dữ liệu JSON, Markdown.",
      "Triển khai Docker Compose với HTTPS, sao lưu tự động, giám sát và cảnh báo; giao diện sáng / tối đạt WCAG 2.2 AA.",
      "Chế độ chat lập trình, trò chuyện bằng giọng nói, thông báo đẩy và cài lên điện thoại (PWA).",
      "Công việc dạng Kanban kéo – thả, việc con, việc lặp lại, nhắc việc; lịch tuần kéo việc đổi hạn; dự án theo dõi tiến độ.",
      "Kho kiến thức: ghi chú, tải PDF / Word, chia đoạn theo mục / trang, tìm kiếm ngữ nghĩa.",
      "Bảng lệnh ⌘K tạo việc bằng câu tự nhiên tiếng Việt.",
    ],
    tools: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite",
      "NestJS 11",
      "TypeORM",
      "PostgreSQL 16",
      "Qdrant",
      "Claude API",
      "OpenAI API",
      "Web Push",
      "Docker Compose",
      "Nginx",
      "Caddy",
      "Cloudflare Tunnel",
      "Playwright",
      "GitHub Actions",
    ],
  },
  {
    tag: "Ứng dụng AI",
    title: "VietHeritage AI",
    repo: "https://github.com/kencongtu24-max/VietHeritageAI",
    image: "projects/vietheritage-ai.jpg",
    desc: "Trợ lý di sản cho phố cổ Hội An: chụp ảnh nhận diện di tích, đọc chữ Hán, trò chuyện với hiện vật — câu nào chưa chắc thì nói rõ là chưa chắc.",
    features: [
      "Làm cho Hackathon GDG DevFest Miền Trung 2026, nhóm 2 người; mình là trưởng nhóm, phụ trách Backend / AI.",
      "Ống kính di sản: Gemini so ảnh với danh mục di tích, độ tin cậy thấp hoặc ngoài danh mục thì không nêu tên.",
      "Lớp chống bịa: code kiểm tra trích dẫn và con số, thêm một agent kiểm chứng, rồi mới gắn nhãn ✅ / ⚠️ cho từng câu.",
      "Đọc chữ Hán trên hoành phi, câu đối: đối chiếu với câu khắc có nguồn và dữ liệu Unihan.",
      "Năm hiện vật nhập vai kể chuyện, hỏi và nghe trả lời bằng giọng nói.",
      "Lịch trình đi bộ theo thời gian, ngân sách, giờ mở cửa, vẽ tuyến lên bản đồ.",
      "Giao diện tiếng Việt, Anh, Trung; cài được lên điện thoại (PWA); Gemini lỗi thì chuyển sang hiện nguyên văn tư liệu.",
    ],
    tools: ["Python", "FastAPI", "Gemini", "Google ADK", "JavaScript", "PWA", "Web Speech API", "Google Maps", "Leaflet", "Docker"],
  },
  {
    tag: "Nghiên cứu khoa học",
    title: "Viết chữ Hán",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    image: "projects/viet-chu-han.jpg",
    desc: "Viết một chữ Hán lên màn hình, mô hình CNN tự huấn luyện nhận ra chữ và trả về âm Hán-Việt, pinyin, nghĩa tiếng Việt.",
    features: [
      "Đề tài nghiên cứu khoa học sinh viên tại Đại học Đông Á: đánh giá các mô hình CNN cho tra cứu chữ Hán viết tay.",
      "Nhận diện 3.755 chữ, phủ toàn bộ chữ HSK 1–6; sau mỗi nét hiện 5 gợi ý, không chắc thì nhắc người học tự chọn.",
      "Huấn luyện và so sánh 6 kiến trúc CNN trên CASIA-HWDB / OLHWDB, lặp nhiều seed; bản ResNet-18 đang dùng đạt khoảng 96,7% top-1 trên tập kiểm thử HWDB.",
      "Server vẽ nét bằng đúng hàm tiền xử lý lúc huấn luyện rồi chạy mô hình ONNX.",
      "Chi tiết chữ: phát âm, cấp HSK, số nét, bộ thủ, phồn thể, hoạt ảnh thứ tự nét và từ thường gặp.",
      "Sổ chữ lưu các chữ đã tra, tìm theo chữ Hán, âm Hán-Việt, pinyin hoặc nghĩa; giao diện sáng / tối.",
      "Một mã nguồn Expo cho web, Android và iOS.",
    ],
    tools: ["React Native", "Expo", "TypeScript", "Python", "FastAPI", "PyTorch", "ONNX Runtime", "SQLite", "Kaggle", "Docker"],
  },
  {
    tag: "Ứng dụng AI",
    title: "AIStudyAssistant",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    desc: "Biến tài liệu học thành gia sư riêng: hỏi đáp có trích nguồn, tóm tắt, quiz, flashcard và kế hoạch ôn thi do AI soạn.",
    features: [
      "AI Chat hỏi đáp trên tài liệu đã tải lên (RAG), trích dẫn nguồn và chọn mức độ giải thích.",
      "Tải PDF, DOCX, TXT / Markdown: tự trích văn bản, chia đoạn, tạo embedding và lưu vào Qdrant.",
      "Tóm tắt tài liệu dài theo kiểu map-reduce.",
      "Sinh câu hỏi trắc nghiệm, chấm điểm, giải thích đáp án và gắn nhãn chủ đề.",
      "Flashcard tự tạo, ôn tập lặp lại ngắt quãng theo hệ Leitner 5 hộp.",
      "Kế hoạch học theo ngày từ mục tiêu, hạn thi, số giờ mỗi ngày và tài liệu.",
      "Theo dõi chuỗi ngày học, điểm trung bình, thẻ đã thuộc; phân tích điểm mạnh / yếu theo chủ đề kèm lời khuyên.",
      "Tìm kiếm lai ngữ nghĩa + từ khoá; gia sư AI giải thích một khái niệm ở 3 mức từ cơ bản đến nâng cao.",
    ],
    tools: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "NestJS", "TypeORM", "MySQL", "Qdrant", "Claude API", "Voyage AI", "RAG", "JWT", "Docker Compose"],
  },
  {
    tag: "Ứng dụng quản lý",
    title: "TaskFlow",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    image: "projects/taskflow.jpg",
    desc: "Quản lý dự án nhóm với bảng Kanban kéo – thả, phân quyền 4 vai trò và thông báo qua email mỗi khi công việc thay đổi.",
    link: "https://taskflow-seven-wine.vercel.app",
    features: [
      "Bảng Kanban kéo – thả, tự báo khi người khác vừa cập nhật; lịch công việc theo hạn chót.",
      "Phân quyền 4 vai trò: Chủ dự án, Quản lý, Thành viên, Người xem.",
      "Thông báo trong ứng dụng và qua email khi được giao việc, có bình luận mới hoặc đổi trạng thái.",
      "Bình luận, nhật ký hoạt động, tệp đính kèm có kiểm soát quyền tải và giới hạn dung lượng.",
      "Quản lý công việc: độ ưu tiên, người thực hiện, hạn chót, cảnh báo quá hạn, công việc con và nhãn màu.",
      "Quản lý dự án: thành viên, trạng thái, thời gian, % tiến độ; tìm kiếm và lọc dự án, công việc.",
      "Xuất công việc ra CSV, giao diện sáng / tối, API JSON chỉ đọc và trang quản trị Django.",
      "Đăng ký, đăng nhập, hồ sơ cá nhân; trang tổng quan với thống kê cá nhân.",
    ],
    tools: ["Python", "Django 5.2", "Bootstrap 5", "PostgreSQL", "Django Admin", "JSON API", "Django Test", "Vercel", "Vercel Blob"],
  },
  {
    tag: "Ứng dụng quản lý",
    title: "UniManage",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    desc: "Quản lý sinh viên toàn trường cho 8 vai trò — đăng ký học phần, điểm, chuyên cần, học bổng — mỗi người chỉ thấy đúng phạm vi của mình.",
    link: "https://quan-ly-sinh-vien-toan-truong.vercel.app",
    image: "projects/unimanage.jpg",
    features: [
      "Đăng ký học phần tự phục vụ: kiểm tra trùng môn, trùng lịch, môn tiên quyết, tín chỉ và sĩ số trong transaction.",
      "Nhập điểm thành phần, tự tính điểm tổng kết, điểm chữ, GPA theo cấu hình; khoá điểm theo học phần.",
      "Chuyên cần theo buổi, thời khoá biểu, lịch thi; cảnh báo học vụ quét tự động theo ngưỡng cấu hình.",
      "Rèn luyện, khen thưởng, kỷ luật, học bổng, hoạt động; đơn từ qua nhiều bước duyệt, lưu lịch sử.",
      "Phân quyền kiểm tra ở backend theo phạm vi dữ liệu (toàn trường, khoa, lớp, học phần, cá nhân), có bộ kiểm thử phân quyền.",
      "Dashboard và báo cáo theo vai trò, xuất Excel, in PDF; nhật ký hoạt động, sao lưu / khôi phục cấu hình.",
      "Quản lý khoa, ngành, khoá, lớp, giảng viên, môn học (có môn tiên quyết); nhập / xuất Excel có kiểm tra trùng.",
      "Hồ sơ sinh viên nhiều tab, tìm kiếm, lọc, chuyển lớp / ngành / trạng thái có lịch sử, in hồ sơ A4.",
      "Thông báo theo phạm vi trường / khoa / khoá / lớp / cá nhân, có mức độ quan trọng và trạng thái đã đọc.",
    ],
    tools: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Recharts",
      "ExcelJS",
      "Node.js",
      "Express",
      "Prisma ORM",
      "PostgreSQL 16",
      "JWT",
      "bcrypt",
      "Vercel",
      "Render",
    ],
  },
  {
    tag: "Ứng dụng quản lý",
    title: "ClassHub",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    desc: "Sổ chủ nhiệm điện tử: điểm rèn luyện, thi đua tổ, vi phạm và báo bài, đồng bộ tức thì trên mọi thiết bị.",
    features: [
      "Tổng quan tháng: điểm, xếp hạng tổ và xếp loại rèn luyện tính lại trực tiếp từ từng giao dịch điểm.",
      "Nhập điểm tuần, thi đua theo tổ, theo dõi vi phạm và rèn luyện cá nhân.",
      "Theo dõi học tập, thời khoá biểu và báo bài cho học sinh.",
      "Đồng bộ thời gian thực nhiều thiết bị bằng Cloud Firestore; báo rõ khi chưa kết nối cơ sở dữ liệu.",
      "Tài khoản giáo viên chủ nhiệm, ban cán sự, khách / phụ huynh với quy tắc bảo mật Firestore theo vai trò.",
      "Biểu đồ thống kê, nhập / xuất Excel, cài đặt lớp và logo lớp.",
    ],
    tools: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Firebase", "Cloud Firestore", "React Router", "Recharts", "Excel"],
  },
  {
    tag: "Nền tảng học tập",
    title: "CodeForge",
    repo: "", // link GitHub mã nguồn, để trống thì ẩn nút
    image: "projects/codeforge.jpg",
    desc: "Nền tảng khoá học trực tuyến cho Quản trị viên, Giảng viên và Học viên: học theo bài, đánh giá, thống kê trên REST API thật.",
    features: [
      "Học viên: khám phá, tìm kiếm và đăng ký khoá học, lưu yêu thích, học theo từng bài và đánh dấu hoàn thành.",
      "Đánh giá và bình luận khoá học; hồ sơ cá nhân với thống kê học tập / giảng dạy.",
      "Giảng viên: tạo, sửa, xoá khoá học của mình, quản lý nội dung bài học, xem học viên đăng ký kèm biểu đồ.",
      "Quản trị viên: quản lý khoá học, danh mục, người dùng; dashboard xu hướng đăng ký và top khoá học; xuất CSV.",
      "Tìm kiếm toàn cục ở thanh trên cùng; route được bảo vệ theo vai trò.",
      "Đăng nhập JWT, mật khẩu mã hoá bcrypt; phân quyền kiểm tra cả ở API.",
    ],
    tools: ["React 19", "Vite", "Ant Design", "React Router", "Recharts", "Node.js", "Express", "Prisma", "PostgreSQL", "JWT", "bcrypt", "Docker Compose"],
  },
];

// Team projects: add { tag, title, desc } here; when empty, "Sắp ra mắt" is shown.
export const itTeamProjects = [];

export const contacts = [
  { label: "Email", value: "vquocdat.tech@gmail.com", href: "mailto:vquocdat.tech@gmail.com", icon: "mail" },
  { label: "Điện thoại", value: "0364 009 204", href: "tel:0364009204", icon: "phone" },
  { label: "GitHub", value: "Quốc Đạt", href: "https://github.com/kencongtu24-max", icon: "github" },
  { label: "Facebook", value: "Quốc Đạt", href: "https://web.facebook.com/w.daw.04/", icon: "facebook" },
];

export const experience = [
  "Tự xây dựng các ứng dụng web hoàn chỉnh từ thiết kế, frontend, backend đến triển khai: trợ lý AI, quản lý chi tiêu, quản lý dự án, quản lý sinh viên, quản lý trung tâm đào tạo, khoá học trực tuyến.",
  "Nghiên cứu khoa học sinh viên: huấn luyện và so sánh 6 mô hình CNN nhận diện chữ Hán viết tay, làm ứng dụng tra âm Hán-Việt cho người học tiếng Trung.",
  "Trưởng nhóm phát triển VietHeritage AI tại Hackathon GDG DevFest Miền Trung 2026 — trợ lý di sản cho phố cổ Hội An, phụ trách Backend / AI.",
  "Cùng một bạn thiết kế và phát triển HeritageGo Hội An — công trình thanh niên Chuyển đổi số, thuyết minh 5 ngôn ngữ cho hai làng nghề.",
];

export const goal = {
  tagline: "Build. Learn. Innovate.",
  text: "Tập trung phát triển Web Development & Software Engineering, hướng đến trở thành một Software Developer chuyên nghiệp, luôn sẵn sàng khám phá công nghệ mới và tạo ra những giải pháp thông minh, hiệu quả và có giá trị.",
};
