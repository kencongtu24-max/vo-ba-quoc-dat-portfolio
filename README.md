# Võ Bá Quốc Đạt — Trang cá nhân

Portfolio của mình — **sinh viên Công nghệ thông tin** tại Đại học Đông Á, định hướng Web & Software Development. Trang gồm thông tin cá nhân, kỹ năng, kinh nghiệm và các dự án phần mềm đã làm.

🔗 **Xem trực tiếp:** https://vo-ba-quoc-dat-portfolio.vercel.app

![Trang chủ](docs/screenshots/home.jpg)

## Nội dung trang

Toàn bộ nằm trên **một trang**, phong cách **terminal / dev log** nền sáng: trắng xám (#F8FAFC), chữ monospace, cả trang là một phiên làm việc trong shell. Mỗi mục là một câu lệnh và kết quả của nó; thanh trạng thái kiểu tmux ở cuối màn hình dùng để chuyển mục.

| Phần | Lệnh | Nội dung |
|---|---|---|
| **Đầu trang** (`#trang-chu`) | `whoami` | Tên cỡ lớn, vai trò, số dự án / công nghệ, nút liên hệ; bên phải là **shell gõ lệnh được thật** |
| **Giới thiệu** (`#gioi-thieu`) | `cat gioi-thieu.md` | Ảnh, lý lịch dạng YAML, những việc đã làm, khẩu hiệu *Build. Learn. Innovate.* |
| **Dự án** (`#du-an`) | `ls -la ~/du-an` | Mỗi dự án một khung, nhãn `live` / `local`; bấm `open` để mở trang chi tiết |
| **Công nghệ** (`#cong-nghe`) | `cat cong-nghe.json` | Công nghệ theo nhóm, in như file JSON có tô màu cú pháp |
| **Liên hệ** (`#lien-he`) | `./lien-he.sh` | Liên hệ dạng `ls -l` (symlink), form hỏi đáp mở ứng dụng email với lời nhắn điền sẵn |

### Dự án nổi bật

| Dự án | Mô tả ngắn | Công nghệ chính |
|---|---|---|
| **PersonalAIAgentPro** | Trợ lý AI cá nhân: chat có RAG trích nguồn, AI Agent chờ duyệt, kho kiến thức, công việc | React 19, NestJS, PostgreSQL, Qdrant, Claude / OpenAI API |
| **VietHeritage AI** | Trợ lý di sản Hội An: nhận diện di tích, đọc chữ Hán, hỏi đáp có nguồn · [mã nguồn](https://github.com/kencongtu24-max/VietHeritageAI) | FastAPI, Gemini, Google ADK |
| **Viết chữ Hán** | Nhận diện chữ Hán viết tay, tra âm Hán-Việt (đề tài NCKH sinh viên) | Expo, FastAPI, PyTorch, ONNX Runtime |
| **FinFlow** | Quản lý chi tiêu cá nhân chạy hoàn toàn trên trình duyệt · [xem website](https://quan-ly-chi-tieu-gilt.vercel.app/#/dashboard) | React, TypeScript, Recharts |
| **TaskFlow** | Quản lý dự án và công việc, Kanban, phân quyền 4 vai trò | Django 5.2, Bootstrap 5 |
| **UniManage** | Quản lý sinh viên toàn trường cho 8 vai trò | React 19, Express, Prisma, PostgreSQL |
| **CenterX** | Quản lý trung tâm giáo dục ngoài giờ, có cổng phụ huynh | React, Express, PostgreSQL, Vercel |
| **HeritageGo Hội An** | Hướng dẫn viên trực tuyến, thuyết minh 5 ngôn ngữ · [xem website](https://huongdanvien.tuoitredaihocdonga.org.vn) | React 18, Web Audio API, Media Session API |
| **NexTech** | Giao diện cửa hàng điện thoại có mô hình 3D | React 18, Three.js |
| **TripNest** | Website tour du lịch, đặt tour và tra cứu đơn | React 19, React Router |
| **Momentia** | Website studio chụp ảnh cưới | React 18, React Router |

![Phần Dự án](docs/screenshots/projects.jpg)

## Giao diện

- **Điểm nhấn:** dòng "QUỐC ĐẠT" được bôi nền xanh như đoạn chữ đang được chọn trong terminal (hiện dần khi tải trang), tiêu đề mỗi mục có vệt bút dạ xanh.
- **Màn hình chào** kiểu terminal nền tối chạy `./chao-mung.sh`: các dòng khởi động `[ OK ]` (số dự án, công nghệ lấy từ dữ liệu thật), tiêu đề "Chào mừng đến với / Portfolio của mình" có nền xanh quét qua, hàng icon phím bấm, khung ngắm 4 góc kèm đồng hồ chạy từng giây và các mẩu code trôi mờ hai bên. Màn hình **đứng chờ đến khi bấm Enter** (trên điện thoại thì chạm vào màn hình) rồi cuộn lên như màn cửa để lộ trang sáng. Hiện một lần mỗi phiên trình duyệt; tải lại trang trước khi vào thì vẫn hiện.
- **Shell ở đầu trang** chạy được các lệnh: `help`, `whoami`, `about`, `ls du-an`, `open <dự án>` (mở trang chi tiết), `stack`, `contact`, `cd <mục>` (cuộn tới mục), `date` (kèm âm lịch), `sudo hire-me`, `clear`. Có lịch sử lệnh (↑ / ↓), Tab để tự điền tên lệnh / dự án, Ctrl+L để xoá màn hình. Ai không muốn gõ thì bấm các gợi ý bên dưới.
- **Âm lịch** cho lệnh `date` tính ngay trên trình duyệt theo thuật toán của Hồ Ngọc Đức ([`src/lunar.js`](src/lunar.js)).
- **Chữ:** [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) cho toàn trang, đủ dấu tiếng Việt. Màu theo kiểu trình soạn code trên nền sáng: lời nhắc và điểm nhấn xanh lá (giữ từ bản nền tối), chuỗi vàng đất, khoá hồng sẫm, đường dẫn xanh dương.
- **Trang chi tiết dự án** mở như `less README.md`: ảnh bìa, thuộc tính (loại, trạng thái, website, mã nguồn, công nghệ) và danh sách chức năng. Đóng bằng phím `q`, Esc, nút đóng hoặc bấm ra ngoài; trên điện thoại trượt lên từ dưới.
- **Logo công nghệ** lấy từ [Simple Icons](https://simpleicons.org/); logo màu quá tối tự đổi theo màu chữ.
- Hiển thị tốt trên điện thoại; tôn trọng chế độ giảm chuyển động (`prefers-reduced-motion`), con trỏ thôi nhấp nháy.
- SEO cơ bản: meta description, Open Graph, Twitter Card, favicon.

## Công nghệ sử dụng

- [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- [motion](https://motion.dev/) — hiệu ứng xuất hiện, mở / đóng trang chi tiết dự án
- [simple-icons](https://github.com/simple-icons/simple-icons) — logo công nghệ
- [Vercel](https://vercel.com/) — triển khai

## Cấu trúc thư mục

```
├── public/
│   └── projects/         # Ảnh chụp giao diện các dự án
├── docs/screenshots/     # Ảnh dùng trong README
├── src/
│   ├── components/       # Welcome (màn hình chào), Topbar (thanh tmux), Hero, Shell, About, ProjectGallery, Stack, ProjectPeek, Contact, Blocks...
│   ├── lunar.js          # Đổi ngày dương sang âm lịch (lệnh date)
│   ├── data.js           # Toàn bộ nội dung: kỹ năng, dự án, liên hệ...
│   ├── techIcons.js      # Ghép tên công nghệ với logo
│   ├── App.jsx / App.css # Layout chính và style
│   └── main.jsx          # Điểm khởi chạy
```

## Chạy trên máy

Yêu cầu Node.js 20 trở lên.

```bash
npm install       # cài thư viện
npm run dev       # chạy dev server
npm run build     # build bản production vào dist/
npm run preview   # xem thử bản build
```

## Chỉnh sửa nội dung

Hầu hết nội dung nằm trong [`src/data.js`](src/data.js), sửa file này là đủ, không cần đụng vào component.

Mỗi dự án trong `itPersonalProjects` có các trường:

| Trường | Ý nghĩa |
|---|---|
| `tag`, `title`, `desc` | Loại dự án, tên, mô tả ngắn |
| `image` | Ảnh giao diện, đặt trong `public/projects/` (ví dụ `"projects/finflow.jpg"`, tỉ lệ 16:9 hoặc 16:10) |
| `link` | Website đang chạy — có thì hiện nhãn "Đang chạy trực tuyến" và dòng "Website" trong trang chi tiết |
| `repo` | Link GitHub mã nguồn — để trống thì dòng "Mã nguồn" được ẩn |
| `features` | Danh sách chức năng, hiện trong trang chi tiết |
| `tools` | Công nghệ, hiện trong trang chi tiết |

Dự án có `features` mở được trang chi tiết. Dự án có `image` đứng đầu; dự án chưa có ảnh hiện dòng `$ npm run build` thay cho ảnh.

Các mục khác cũng nằm trong `data.js`: `role` và `headline` (dòng vai trò và đoạn giới thiệu ở đầu trang), `aboutInfo`, `location`, `education`, `contacts`, `experience`, `goal`.

**Thêm logo cho công nghệ mới:** thêm một dòng vào `RULES` trong [`src/techIcons.js`](src/techIcons.js), ví dụ `[/^redis/i, siRedis]` (nhớ import `siRedis` từ `simple-icons`). Công nghệ không có logo sẽ chỉ hiện chữ.

## Triển khai

Trang chạy trên Vercel (project `vo-ba-quoc-dat-portfolio`). Đăng bản mới bằng:

```bash
vercel deploy --prod
```

## Liên hệ

- Email: [vquocdat.tech@gmail.com](mailto:vquocdat.tech@gmail.com)
- GitHub: [@kencongtu24-max](https://github.com/kencongtu24-max)
- Facebook: [Quốc Đạt](https://web.facebook.com/w.daw.04/)
