# Võ Bá Quốc Đạt — Trang cá nhân

Portfolio của mình — **sinh viên Công nghệ thông tin** tại Đại học Đông Á, định hướng Web & Software Development. Trang gồm thông tin cá nhân, kỹ năng, kinh nghiệm và các dự án phần mềm đã làm.

🔗 **Xem trực tiếp:** [tinyurl.com/voquocdat](https://tinyurl.com/voquocdat) · link gốc: https://kencongtu24-max.github.io/vo-ba-quoc-dat-portfolio/

![Trang chủ](docs/screenshots/home.jpg)

## Nội dung trang

Toàn bộ nằm trên **một trang**, phong cách poster đồ hoạ: nền tối, tên chữ đậm cỡ lớn, khung ảnh màu và các hình trang trí hình học.

| Phần | Nội dung |
|---|---|
| **Đầu trang** | Vai trò, tên cỡ lớn, đoạn giới thiệu, nút liên hệ (Email, Điện thoại, nơi ở) và biểu tượng GitHub / Facebook; ảnh chân dung bên phải |
| **Thông tin** | Ngày sinh, quê quán, học vấn |
| **Kỹ năng** (`#ky-nang`) | Công nghệ theo nhóm, kèm logo |
| **Kinh nghiệm** | Những việc đã làm |
| **Dự án** (`#du-an`) | Gallery dự án cá nhân / nhóm, bấm vào thẻ để mở trang chi tiết |
| **Mục tiêu** | Khối màu xanh với khẩu hiệu *Build. Learn. Innovate.* |

### Dự án nổi bật

| Dự án | Mô tả ngắn | Công nghệ chính |
|---|---|---|
| **PersonalAIAgentPro** | Trợ lý AI cá nhân: chat có RAG trích nguồn, AI Agent chờ duyệt, kho kiến thức, công việc | React 19, NestJS, PostgreSQL, Qdrant, Claude / OpenAI API |
| **FinFlow** | Quản lý chi tiêu cá nhân chạy hoàn toàn trên trình duyệt · [xem website](https://quan-ly-chi-tieu-gilt.vercel.app/#/dashboard) | React, TypeScript, Recharts |
| **TaskFlow** | Quản lý dự án và công việc, Kanban, phân quyền 4 vai trò | Django 5.2, Bootstrap 5 |
| **UniManage** | Quản lý sinh viên toàn trường cho 8 vai trò | React 19, Express, Prisma, PostgreSQL |
| **CenterX** | Quản lý trung tâm giáo dục ngoài giờ, có cổng phụ huynh | React, Express, PostgreSQL, Vercel |
| **HeritageGo Hội An** | Hướng dẫn viên trực tuyến, thuyết minh 5 ngôn ngữ · [xem website](https://huongdanvien.tuoitredaihocdonga.org.vn) | React 18, Web Audio API, Media Session API |

![Phần Information Technology](docs/screenshots/projects.jpg)

## Giao diện

- **Phong cách poster:** font [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) (đủ dấu tiếng Việt), tiêu đề chữ in hoa đậm, nút liên hệ dạng viên thuốc có dải màu chuyển, các hình trang trí (ngôi sao, viên thuốc xanh, vòng tròn, chấm bi, nửa vòng chuyển màu).
- **Gallery dự án:** mỗi thẻ có ảnh chụp giao diện thật (hoặc biểu tượng nếu chưa có ảnh), loại dự án và nhãn "Đang chạy trực tuyến" cho dự án có website.
- **Trang chi tiết dự án** mở chồng lên trang chính: ảnh bìa, thuộc tính (loại, trạng thái, website, mã nguồn, công nghệ) và danh sách chức năng. Đóng bằng nút ✕, phím Esc hoặc bấm ra ngoài; trên điện thoại trượt lên từ dưới.
- **Logo công nghệ** cho nhãn kỹ năng và công nghệ (từ [Simple Icons](https://simpleicons.org/)); logo màu quá tối tự đổi theo màu chữ để đọc được ở cả hai chế độ.
- **Tối (nền than chì) / sáng (nền giấy kem)** theo hệ thống hoặc chọn tay, lưu vào `localStorage`, không chớp sai màu khi tải trang.
- Hiển thị tốt trên điện thoại (hai cột xếp thành một); tôn trọng chế độ giảm chuyển động (`prefers-reduced-motion`).
- SEO cơ bản: meta description, Open Graph, Twitter Card, favicon.

## Công nghệ sử dụng

- [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- [motion](https://motion.dev/) — hiệu ứng mở / đóng trang chi tiết dự án
- [simple-icons](https://github.com/simple-icons/simple-icons) — logo công nghệ
- GitHub Actions + GitHub Pages — tự động build và triển khai

## Cấu trúc thư mục

```
├── public/
│   └── projects/         # Ảnh chụp giao diện các dự án
├── docs/screenshots/     # Ảnh dùng trong README
├── src/
│   ├── components/       # Topbar, Profile (đầu trang), ITPart, gallery dự án, trang chi tiết, khối dùng chung (Blocks)...
│   ├── hooks/            # useTheme
│   ├── data.js           # Toàn bộ nội dung: kỹ năng, dự án, liên hệ...
│   ├── techIcons.js      # Ghép tên công nghệ với logo
│   ├── App.jsx / App.css # Layout chính và style
│   └── main.jsx          # Điểm khởi chạy
└── .github/workflows/deploy.yml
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

Dự án có `features` mở được trang chi tiết và đứng đầu gallery; dự án chỉ có `tag`, `title`, `desc` hiện thẻ kèm nhãn "Đang cập nhật". Biểu tượng của dự án lấy theo `tag` (`TAG_ICONS` trong [`src/components/ProjectGallery.jsx`](src/components/ProjectGallery.jsx)).

Các mục khác cũng nằm trong `data.js`: `role` và `headline` (dòng vai trò và đoạn giới thiệu ở đầu trang), `aboutInfo`, `location`, `education`, `contacts`, `experience`, `goal`.

**Thêm logo cho công nghệ mới:** thêm một dòng vào `RULES` trong [`src/techIcons.js`](src/techIcons.js), ví dụ `[/^redis/i, siRedis]` (nhớ import `siRedis` từ `simple-icons`). Công nghệ không có logo sẽ chỉ hiện chữ.

## Triển khai

Mỗi lần push lên nhánh `main`, workflow [`deploy.yml`](.github/workflows/deploy.yml) tự build và đăng lên GitHub Pages. Có thể chạy tay trong tab **Actions** (`workflow_dispatch`).

## Liên hệ

- Email: [vquocdat.tech@gmail.com](mailto:vquocdat.tech@gmail.com)
- GitHub: [@kencongtu24-max](https://github.com/kencongtu24-max)
- Facebook: [Quốc Đạt](https://web.facebook.com/w.daw.04/)
