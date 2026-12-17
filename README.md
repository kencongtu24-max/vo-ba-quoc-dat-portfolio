# Võ Bá Quốc Đạt — Trang cá nhân

Portfolio của mình — **sinh viên Công nghệ thông tin** tại Đại học Đông Á, định hướng Web & Software Development. Trang gồm thông tin cá nhân, kỹ năng, kinh nghiệm và các dự án phần mềm đã làm.

🔗 **Xem trực tiếp:** https://vo-ba-quoc-dat-portfolio.vercel.app

![Trang chủ](docs/screenshots/home.jpg)

## Nội dung trang

Toàn bộ nằm trên **một trang**, phong cách **lịch bóc**: giấy báo màu kem, mực đen và màu đỏ của tờ lịch treo tường Việt Nam. Mỗi mục là một "tờ" được đánh số.

| Phần | Nội dung |
|---|---|
| **Hôm nay** (`#trang-chu`) | Tên cỡ lớn, vai trò, nút liên hệ, số dự án / công nghệ; bên phải là cuốn lịch bóc treo đinh, mở đúng ngày hôm nay |
| **01 · Giới thiệu** (`#gioi-thieu`) | Ảnh chân dung, lý lịch (ngày sinh, quê quán, nơi ở, học vấn), những việc đã làm, khẩu hiệu *Build. Learn. Innovate.* |
| **02 · Dự án** (`#du-an`) | Mỗi dự án một tờ lịch: số thứ tự, loại, ảnh giao diện, mô tả; bấm "Chi tiết" để mở trang chi tiết |
| **03 · Công nghệ** (`#cong-nghe`) | Bảng công nghệ theo nhóm, kèm logo |
| **04 · Liên hệ** (`#lien-he`) | Danh sách liên hệ và "phiếu hẹn" mở ứng dụng email với lời nhắn đã điền sẵn |

### Dự án nổi bật

| Dự án | Mô tả ngắn | Công nghệ chính |
|---|---|---|
| **PersonalAIAgentPro** | Trợ lý AI cá nhân: chat có RAG trích nguồn, AI Agent chờ duyệt, kho kiến thức, công việc | React 19, NestJS, PostgreSQL, Qdrant, Claude / OpenAI API |
| **FinFlow** | Quản lý chi tiêu cá nhân chạy hoàn toàn trên trình duyệt · [xem website](https://quan-ly-chi-tieu-gilt.vercel.app/#/dashboard) | React, TypeScript, Recharts |
| **TaskFlow** | Quản lý dự án và công việc, Kanban, phân quyền 4 vai trò | Django 5.2, Bootstrap 5 |
| **UniManage** | Quản lý sinh viên toàn trường cho 8 vai trò | React 19, Express, Prisma, PostgreSQL |
| **CenterX** | Quản lý trung tâm giáo dục ngoài giờ, có cổng phụ huynh | React, Express, PostgreSQL, Vercel |
| **HeritageGo Hội An** | Hướng dẫn viên trực tuyến, thuyết minh 5 ngôn ngữ · [xem website](https://huongdanvien.tuoitredaihocdonga.org.vn) | React 18, Web Audio API, Media Session API |

![Phần Dự án](docs/screenshots/projects.jpg)

## Giao diện

- **Lịch bóc:** tờ lịch ở đầu trang hiện ngày hôm nay (thứ, số tuần, âm lịch, ngày can chi) cùng một dòng ghi chú về mình. Bấm vào tờ lịch để bóc sang ngày tiếp theo, mỗi tờ một ghi chú khác; ngày 02/11 hiện lời chúc sinh nhật. Chủ nhật in số đỏ như lịch thật.
- **Âm lịch** tính ngay trên trình duyệt theo thuật toán của Hồ Ngọc Đức, múi giờ Việt Nam ([`src/lunar.js`](src/lunar.js)).
- **Chữ:** [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) cho số và tiêu đề, [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) cho nội dung, [Newsreader](https://fonts.google.com/specimen/Newsreader) nghiêng cho lời chú thích, đều đủ dấu tiếng Việt.
- **Trang chi tiết dự án** mở chồng lên trang chính: ảnh bìa, thuộc tính (loại, trạng thái, website, mã nguồn, công nghệ) và danh sách chức năng. Đóng bằng nút ✕, phím Esc hoặc bấm ra ngoài; trên điện thoại trượt lên từ dưới.
- **Logo công nghệ** lấy từ [Simple Icons](https://simpleicons.org/); logo màu quá tối tự đổi theo màu chữ để dễ đọc.
- Hiển thị tốt trên điện thoại; tôn trọng chế độ giảm chuyển động (`prefers-reduced-motion`), kể cả hiệu ứng bóc lịch.
- SEO cơ bản: meta description, Open Graph, Twitter Card, favicon.

## Công nghệ sử dụng

- [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- [motion](https://motion.dev/) — hiệu ứng bóc lịch, mở / đóng trang chi tiết dự án
- [simple-icons](https://github.com/simple-icons/simple-icons) — logo công nghệ
- [Vercel](https://vercel.com/) — triển khai

## Cấu trúc thư mục

```
├── public/
│   └── projects/         # Ảnh chụp giao diện các dự án
├── docs/screenshots/     # Ảnh dùng trong README
├── src/
│   ├── components/       # Topbar, Hero (lịch bóc), About, ProjectGallery, Stack, ProjectPeek, Contact, Blocks...
│   ├── lunar.js          # Đổi ngày dương sang âm lịch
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

Dự án có `features` mở được trang chi tiết. Dự án có `image` đứng đầu; dự án chưa có ảnh hiện số thứ tự lớn thay cho ảnh.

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
