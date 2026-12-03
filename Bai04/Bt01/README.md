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
- Khảo sát các dịch vụ hosting miễn phí hỗ trợ Node.js và triển khai ứng dụng lên **Vercel**.

---

### 1.2. Cấu trúc thư mục dự án

```text
Bt01/
├── public/
│   └── style.css             # Tệp CSS định dạng giao diện và menu điều hướng
├── images/
│   ├── home.png              # Ảnh kết quả route / trên localhost
│   ├── about.png             # Ảnh kết quả route /about trên localhost
│   ├── skills.png            # Ảnh kết quả route /skills trên localhost
│   ├── hobbies.png           # Ảnh kết quả route /hobbies trên localhost
│   ├── contact.png           # Ảnh kết quả route /contact trên localhost
│   ├── 404.png               # Ảnh kết quả xử lý lỗi HTTP 404 trên localhost
│   ├── vercel_domain.png     # Ảnh cấu hình domain Production trên Vercel
│   └── vercel_live.png       # Ảnh ứng dụng hoạt động thực tế trên Vercel
├── app.js                    # Mã nguồn chính Express Server và các Route
├── package.json              # Khai báo thông tin dự án, script start và dependencies
├── package-lock.json         # Khóa phiên bản thư viện cài đặt
├── .gitignore                # Loại trừ thư mục node_modules/ khi đẩy lên GitHub
└── README.md                 # Tài liệu hướng dẫn và báo cáo kết quả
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

## PHẦN 2: KHẢO SÁT FREE HOSTING VÀ TRIỂN KHAI TRÊN VERCEL

### 2.1. Khảo sát 3 dịch vụ Hosting miễn phí hỗ trợ Node.js

| Tiêu chí | **Vercel** (`vercel.com`) | **Render** (`render.com`) | **Koyeb** (`koyeb.com`) |
| :--- | :--- | :--- | :--- |
| **Gói miễn phí (Free Tier)** | Gói **Hobby** miễn phí lâu dài, hỗ trợ chạy Node.js / Express trực tiếp (Serverless Functions). | Gói Free 750 giờ/tháng (tự ngủ sau 15 phút không có truy cập). | Gói Free cho 1 Web Service nano (512MB RAM). |
| **Yêu cầu thẻ ngân hàng** | **Không yêu cầu** thẻ tín dụng/ghi nợ khi đăng ký gói Hobby và deploy từ GitHub. | Yêu cầu xác minh thẻ ngân hàng (tạm giữ xác thực \$1) với một số tài khoản mới dù chọn gói Free. | Yêu cầu nhập thẻ tín dụng khi đăng ký (tạm giữ xác thực trước khi hoàn trả). |
| **Hỗ trợ Node.js / Express** | Hỗ trợ tự động nhận diện Express (`app.js`) và phục vụ tài nguyên tĩnh trong `public/`. | Hỗ trợ Native Node.js runtime thông qua `npm install` và `npm start`. | Hỗ trợ Node.js qua Buildpacks hoặc Dockerfile. |
| **Triển khai từ GitHub** | Kết nối trực tiếp GitHub, hỗ trợ chọn **Root Directory** (`Bai04/Bt01`), tự động build & deploy khi `git push`. | Kết nối GitHub, hỗ trợ Root Directory và auto-deploy. | Kết nối GitHub, hỗ trợ Work Directory và auto-deploy. |
| **Ưu điểm nổi bật** | Đăng ký & triển khai nhanh chóng chỉ bằng GitHub, không cần thẻ thanh toán, không bị ngủ (cold start rất nhanh), cấp sẵn HTTPS `.vercel.app`. | Dễ cấu hình với ứng dụng Node.js chạy liên tục truyền thống. | Có khu vực máy chủ gần Việt Nam (Singapore). |
| **Nhược điểm** | Không chạy tiến trình nền (background worker) liên tục mà chạy theo từng request HTTP. | Khởi động chậm khi bị ngủ đông và bị vướng bước xác minh thẻ ngân hàng. | Thủ tục xác minh thẻ phức tạp cho sinh viên. |

---

### 2.2. Lựa chọn dịch vụ triển khai: **Vercel (vercel.com)**

**Lý do lựa chọn:**
1. **Miễn phí thực sự và không yêu cầu thẻ ngân hàng:** Sinh viên chỉ cần đăng nhập bằng tài khoản GitHub là có thể triển khai ứng dụng ngay với gói **Hobby**.
2. **Hỗ trợ trực tiếp Node.js & Express:** Tự động nhận diện `package.json`, tệp khởi chạy `app.js` và thư mục tĩnh `public/style.css`.
3. **Hỗ trợ Root Directory (`Bai04/Bt01`):** Dễ dàng triển khai riêng thư mục bài tập `Bt01` nằm trong repo tổng `NodeJS/Bai04/Bt01`.
4. **Cấp sẵn tên miền HTTPS công khai** (`.vercel.app`) và tự động cập nhật mỗi khi đẩy mã mới lên GitHub.

---

### 2.3. Các bước triển khai ứng dụng lên Vercel

1. **Bước 1 — Đẩy mã nguồn lên GitHub:**
   - Đảm bảo thư mục `Bai04/Bt01` trên GitHub có đầy đủ `app.js`, `public/style.css`, `package.json`, `.gitignore` (không push `node_modules`).

2. **Bước 2 — Đăng nhập Vercel bằng GitHub:**
   - Truy cập [https://vercel.com](https://vercel.com), chọn **Sign Up / Log In** -> **Continue with GitHub**.
   - Chọn gói **Hobby** (Free).

3. **Bước 3 — Import Project và cấu hình Root Directory:**
   - Tại Dashboard Vercel, nhấn **Add New...** -> **Project**.
   - Chọn repository **`NodeJS`** và bấm **Import**.
   - Tại mục **Root Directory**, nhấn **Edit** và chọn đường dẫn **`Bai04/Bt01`**.
   - Giữ nguyên cấu hình mặc định (Vercel tự nhận diện Express/Node.js) và nhấn **Deploy**.

4. **Bước 4 — Cấu hình tên miền (Domain) và kiểm tra kết quả:**
   - Sau khoảng 30–60 giây, Vercel build thành công và đưa dự án lên trạng thái **Ready / Production**.
   - Vào **Settings -> Domains** để xem hoặc tùy chỉnh tên miền `.vercel.app` (đã thiết lập tên miền `hoang-dev.vercel.app`).

---

### 2.4. Hình ảnh triển khai và đường link ứng dụng trên Vercel

#### 1. Cấu hình Domain Production trên Vercel Dashboard
![Vercel Domains Settings](images/vercel_domain.png)

#### 2. Giao diện ứng dụng chạy thực tế trên tên miền Vercel
![Ứng dụng chạy live trên Vercel](images/vercel_live.png)

#### 3. Đường link ứng dụng đã triển khai thành công

- **Trang chủ (Live Production URL):** [https://hoang-dev.vercel.app](https://hoang-dev.vercel.app)
- **Các đường dẫn đã kiểm thử trực tiếp trên Vercel:**
  - Trang chủ: [https://hoang-dev.vercel.app/](https://hoang-dev.vercel.app/) *(HTTP 200)*
  - Giới thiệu: [https://hoang-dev.vercel.app/about](https://hoang-dev.vercel.app/about) *(HTTP 200)*
  - Kỹ năng: [https://hoang-dev.vercel.app/skills](https://hoang-dev.vercel.app/skills) *(HTTP 200)*
  - Sở thích: [https://hoang-dev.vercel.app/hobbies](https://hoang-dev.vercel.app/hobbies) *(HTTP 200)*
  - Liên hệ: [https://hoang-dev.vercel.app/contact](https://hoang-dev.vercel.app/contact) *(HTTP 200)*
  - Kiểm tra lỗi 404: [https://hoang-dev.vercel.app/duong-dan-sai](https://hoang-dev.vercel.app/duong-dan-sai) *(HTTP 404)*
