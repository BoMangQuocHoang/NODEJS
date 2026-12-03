# BÀI 01: XÂY DỰNG WEBSITE GIỚI THIỆU CÁ NHÂN VỚI EXPRESS

---

## PHẦN 1: XÂY DỰNG VÀ CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1.1. Mục tiêu bài tập

- Khởi tạo dự án Node.js độc lập và cài đặt **Express Framework**.
- Xây dựng website giới thiệu cá nhân gồm đầy đủ 5 tuyến đường (Routes):
  - `/` — Trang chủ giới thiệu tổng quan.
  - `/about` — Thông tin giới thiệu bản thân.
  - `/skills` — Danh sách kỹ năng chuyên môn.
  - `/hobbies` — Sở thích cá nhân.
  - `/contact` — Thông tin liên hệ và biểu mẫu gửi lời nhắn (`GET` & `POST`).
- Thiết kế giao diện HTML/CSS đơn giản, hiện đại, có thanh **menu điều hướng (Navbar)** đồng nhất và làm nổi bật trang đang truy cập.
- Xây dựng middleware xử lý đường dẫn không tồn tại trả về mã lỗi chuẩn **HTTP 404**.
- Cấu hình `process.env.PORT || 3000` và script `"start": "node app.js"` để sẵn sàng triển khai lên dịch vụ Hosting miễn phí.

---

### 1.2. Cấu trúc thư mục dự án

```text
Bt01/
├── public/
│   └── style.css          # Tệp CSS định dạng giao diện và menu điều hướng
├── images/
│   ├── home.png           # Ảnh kết quả route /
│   ├── about.png          # Ảnh kết quả route /about
│   ├── skills.png         # Ảnh kết quả route /skills
│   ├── hobbies.png        # Ảnh kết quả route /hobbies
│   ├── contact.png        # Ảnh kết quả route /contact
│   └── 404.png            # Ảnh kết quả xử lý lỗi HTTP 404
├── app.js                 # Mã nguồn chính Express Server và các Route
├── package.json           # Khai báo thông tin dự án, script start và dependencies
├── package-lock.json      # Khóa phiên bản thư viện cài đặt
├── .gitignore             # Loại trừ thư mục node_modules/ khi đẩy lên GitHub
└── README.md              # Tài liệu hướng dẫn và báo cáo kết quả
```

---

### 1.3. Các lệnh thực hiện trên máy cá nhân

**Bước 1:** Di chuyển vào thư mục `Bai04/Bt01`:

```bash
cd Bai04/Bt01
```

**Bước 2:** Khởi tạo dự án Node.js và cài đặt Express:

```bash
npm init -y
npm install express
```

**Bước 3:** Khởi động Web Server:

```bash
node app.js
```

*(Hoặc dùng lệnh `npm start`)*

Khi khởi động thành công, Terminal hiển thị thông báo:

```text
Website giới thiệu cá nhân đang chạy tại http://localhost:3000
```

**Bước 4:** Mở trình duyệt và kiểm tra các đường dẫn:

- Trang chủ: `http://localhost:3000/`
- Giới thiệu: `http://localhost:3000/about`
- Kỹ năng: `http://localhost:3000/skills`
- Sở thích: `http://localhost:3000/hobbies`
- Liên hệ: `http://localhost:3000/contact`
- Đường dẫn sai (kiểm tra HTTP 404): `http://localhost:3000/duong-dan-sai`

---

### 1.4. Hình ảnh kết quả chạy trên máy cá nhân (Localhost)

#### 1. Trang chủ (`/`)
![Trang chủ](images/home.png)

#### 2. Trang Giới thiệu (`/about`)
![Giới thiệu](images/about.png)

#### 3. Trang Kỹ năng (`/skills`)
![Kỹ năng](images/skills.png)

#### 4. Trang Sở thích (`/hobbies`)
![Sở thích](images/hobbies.png)

#### 5. Trang Liên hệ (`/contact`)
![Liên hệ](images/contact.png)

#### 6. Xử lý đường dẫn không tồn tại (`HTTP 404`)
![Trang lỗi 404](images/404.png)

---

## PHẦN 2: KHẢO SÁT FREE HOSTING VÀ TRIỂN KHAI ỨNG DỤNG

### 2.1. Khảo sát 3 dịch vụ Hosting miễn phí hỗ trợ Node.js

| Tiêu chí | **Render** (`render.com`) | **Koyeb** (`koyeb.com`) | **Railway** (`railway.app`) |
| :--- | :--- | :--- | :--- |
| **Gói miễn phí (Free Tier)** | Có gói Free vĩnh viễn cho Web Service (750 giờ/tháng, tự ngủ sau 15 phút không có truy cập). | Có gói Free (1 Web Service nano miễn phí liên tục). | Tặng \$5 credit dùng thử trong 30 ngày đầu (sau đó chuyển sang gói giới hạn thấp). |
| **Yêu cầu thẻ tín dụng** | **Không yêu cầu** thẻ ngân hàng khi tạo tài khoản và deploy. | Thường **không yêu cầu** (hoặc xác minh GitHub). | Thường yêu cầu xác minh GitHub lâu năm hoặc thẻ cho một số tài khoản mới. |
| **Hỗ trợ Node.js / Express** | Hỗ trợ trực tiếp (Native Node.js runtime), tự động nhận `package.json`. | Hỗ trợ trực tiếp qua Buildpacks hoặc Dockerfile. | Hỗ trợ trực tiếp bằng Nixpacks, cấu hình đơn giản. |
| **Triển khai từ GitHub** | Kết nối trực tiếp repo GitHub, hỗ trợ chọn **Root Directory** (rất tiện cho repo nhiều bài tập như `Bai04/Bt01`) và tự động deploy khi push. | Kết nối repo GitHub, hỗ trợ chọn thư mục con (Work directory) và auto-deploy. | Kết nối repo GitHub, hỗ trợ chọn Root Directory và auto-deploy. |
| **Ưu điểm nổi bật** | Dễ dùng nhất cho sinh viên, miễn phí hoàn toàn, cấp sẵn tên miền HTTPS `.onrender.com`. | Server chạy ổn định, độ trễ thấp, có khu vực châu Á (Singapore). | Giao diện trực quan, tốc độ build nhanh, xem log thời gian thực tốt. |
| **Nhược điểm** | Thời gian khởi động lại (cold start) khoảng 30–50 giây nếu lâu không có người truy cập. | Cấu hình giao diện nhiều tùy chọn kỹ thuật hơn cho người mới. | Giới hạn thời gian/credit dùng thử ở gói Free. |

---

### 2.2. Lựa chọn dịch vụ triển khai: **Render (render.com)**

**Lý do lựa chọn:**
1. Miễn phí hoàn toàn và **không yêu cầu thẻ tín dụng** đối với sinh viên.
2. Hỗ trợ thiết lập **Root Directory** (`Bai04/Bt01`) ngay trên giao diện cấu hình, phù hợp với cấu trúc repo `NodeJS/Bai04/Bt01`.
3. Tự động cung cấp chứng chỉ bảo mật **HTTPS** và tên miền công khai dạng `https://<ten-dich-vu>.onrender.com`.
4. Tương thích hoàn toàn với cấu hình `process.env.PORT` trong `app.js` và lệnh `npm start` trong `package.json`.

---

### 2.3. Các bước triển khai ứng dụng lên Render

1. **Bước 1 — Đẩy mã nguồn lên GitHub:**
   - Đảm bảo thư mục `Bai04/Bt01` có đầy đủ `app.js`, `public/style.css`, `package.json`, `.gitignore` (không push `node_modules`).
   - Đẩy toàn bộ lên repository `NodeJS` trên GitHub.

2. **Bước 2 — Đăng nhập Render và tạo dịch vụ mới:**
   - Truy cập [https://render.com](https://render.com) và đăng nhập bằng tài khoản **GitHub** (`Sign in with GitHub`).
   - Tại Dashboard, chọn **New +** -> **Web Service**.

3. **Bước 3 — Kết nối Repository và cấu hình thông số:**
   - Chọn repository **`NodeJS`** của bạn và nhấn **Connect**.
   - Điền các thông số triển khai như sau:
     - **Name:** `bo-mang-quoc-hoang-bt01` (hoặc tên tùy chọn).
     - **Language / Runtime:** `Node`.
     - **Branch:** `main` (hoặc nhánh mặc định của repo).
     - **Root Directory:** `Bai04/Bt01` *(Quan trọng: trỏ đúng vào thư mục con chứa bài tập)*.
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
     - **Instance Type:** Chọn **Free** (\$0/month).

4. **Bước 4 — Hoàn tất Deploy:**
   - Nhấn nút **Create Web Service**.
   - Chờ khoảng 1–2 phút để Render chạy `npm install` và `npm start`. Khi màn hình Logs hiện thông báo `Website giới thiệu cá nhân đang chạy tại http://localhost:...` và trạng thái chuyển sang **Live** (màu xanh) là triển khai thành công.

---

### 2.4. Đường link ứng dụng đã triển khai thành công

- **Trạng thái:** Sẵn sàng triển khai từ repo `NodeJS/Bai04/Bt01`
- **URL ứng dụng (Live Demo):** `https://<ten-service-cua-ban>.onrender.com` *(Cập nhật đường link thực tế sau khi bấm Deploy trên Render)*
- **Các đường dẫn kiểm thử sau khi deploy:**
  - `https://<ten-service-cua-ban>.onrender.com/`
  - `https://<ten-service-cua-ban>.onrender.com/about`
  - `https://<ten-service-cua-ban>.onrender.com/skills`
  - `https://<ten-service-cua-ban>.onrender.com/hobbies`
  - `https://<ten-service-cua-ban>.onrender.com/contact`
  - `https://<ten-service-cua-ban>.onrender.com/not-found` (kiểm tra 404)
