# BÀI 03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP VỚI EXPRESS

---

## PHẦN 1: XÂY DỰNG VÀ CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1.1. Mục tiêu bài tập

- Xây dựng ứng dụng web bằng **Express Framework** gồm 4 trang chức năng:
  - `/` — Trang chủ tổng quan hệ thống giám sát truy cập.
  - `/news` — Trang tin tức công khai.
  - `/admin` — Trang quản trị được bảo vệ bằng **mã truy cập giả lập** (`admin123`).
  - `/stats` — Trang thống kê số lượng yêu cầu gửi đến máy chủ và bảng nhật ký truy cập mới nhất.
- Viết **Middleware ghi nhật ký (Logger)**: tự động ghi nhận **Thời gian**, **Phương thức HTTP**, **Đường dẫn truy cập**, **Mã trạng thái HTTP** và xuất ra `console.log()` để theo dõi trên Terminal / Server Logs.
- Viết **Middleware đếm số lượng yêu cầu (Request Counter)**: thống kê tổng số request, số lượt truy cập từng đường dẫn và số lượng từng mã trạng thái (`200`, `403`, `404`).
- Xây dựng **Middleware kiểm soát truy cập (`/admin`)**: kiểm tra tham số `?code=admin123` (hoặc `?token=admin123` / header `x-access-token`); trả về **HTTP 403** nếu thiếu hoặc sai mã, trả về **HTTP 200** nếu hợp lệ.
- Xử lý đường dẫn không tồn tại trả về chuẩn **HTTP 404**.

---

### 1.2. Cấu trúc thư mục dự án

```text
Bt03/
├── public/
│   └── style.css           # CSS giao diện bảng thống kê, thẻ KPI, trang tin tức và báo lỗi
├── images/
│   ├── home.png            # Ảnh trang chủ (/) - HTTP 200
│   ├── news.png            # Ảnh trang tin tức (/news) - HTTP 200
│   ├── admin_403.png       # Ảnh chặn truy cập /admin khi thiếu/sai mã - HTTP 403
│   ├── admin_200.png       # Ảnh truy cập /admin thành công với mã admin123 - HTTP 200
│   ├── 404.png             # Ảnh trang báo lỗi đường dẫn không tồn tại - HTTP 404
│   └── stats.png           # Ảnh trang thống kê /stats và nhật ký truy cập - HTTP 200
├── app.js                  # Mã nguồn Express Server, các Middleware và Route
├── package.json            # Khai báo thông tin dự án, script start và dependencies
├── package-lock.json       # Khóa phiên bản thư viện cài đặt
├── .gitignore              # Loại trừ thư mục node_modules/ khi đẩy lên GitHub
└── README.md               # Tài liệu mô tả lệnh chạy, ảnh kết quả và hướng dẫn xem Logs
```

---

### 1.3. Các lệnh thực hiện trên máy cá nhân

**Bước 1:** Di chuyển vào thư mục `Bai04/Bt03`:

```bash
cd Bai04/Bt03
```

**Bước 2:** Khởi tạo dự án Node.js và cài đặt Express:

```bash
npm init -y
npm install express
```

**Bước 3:** Khởi động máy chủ:

```bash
node app.js
```

*(Hoặc dùng `npm start`)*

Terminal hiển thị:

```text
Hệ thống giám sát truy cập đang chạy tại http://localhost:3000
Mã truy cập quản trị giả lập (/admin?code=...): admin123
```

**Bước 4:** Các đường dẫn kiểm thử trên trình duyệt:

- Trang chủ (`HTTP 200`): `http://localhost:3000/`
- Tin tức (`HTTP 200`): `http://localhost:3000/news`
- Quản trị không có mã (`HTTP 403`): `http://localhost:3000/admin`
- Quản trị sai mã (`HTTP 403`): `http://localhost:3000/admin?code=sai123`
- Quản trị đúng mã (`HTTP 200`): `http://localhost:3000/admin?code=admin123`
- Đường dẫn không tồn tại (`HTTP 404`): `http://localhost:3000/duong-dan-sai`
- Trang thống kê (`HTTP 200`): `http://localhost:3000/stats`

**Mẫu Server Logs ghi nhận trên Terminal khi truy cập:**

```text
[12:42:32 05/12/2026] GET / -> HTTP 200 (12ms) | Total Requests: 1
[12:42:33 05/12/2026] GET /news -> HTTP 200 (4ms) | Total Requests: 2
[12:42:34 05/12/2026] GET /admin -> HTTP 403 (5ms) | Total Requests: 3
[12:42:35 05/12/2026] GET /admin?code=admin123 -> HTTP 200 (4ms) | Total Requests: 4
[12:42:36 05/12/2026] GET /duong-dan-sai -> HTTP 404 (3ms) | Total Requests: 5
[12:42:37 05/12/2026] GET /stats -> HTTP 200 (6ms) | Total Requests: 6
```

---

### 1.4. Hình ảnh kết quả chạy trên máy cá nhân (Localhost)

#### 1. Trang chủ (`/`) — HTTP 200
![Trang chủ](images/home.png)

#### 2. Trang Tin tức (`/news`) — HTTP 200
![Trang tin tức](images/news.png)

#### 3. Kiểm soát truy cập `/admin` khi thiếu/sai mã — HTTP 403 Forbidden
![Chặn truy cập 403](images/admin_403.png)

#### 4. Truy cập `/admin?code=admin123` hợp lệ — HTTP 200 OK
![Truy cập Admin thành công](images/admin_200.png)

#### 5. Xử lý đường dẫn không tồn tại — HTTP 404 Not Found
![Lỗi 404](images/404.png)

#### 6. Trang Thống kê (`/stats`) hiển thị bộ đếm và bảng nhật ký truy cập
![Trang thống kê](images/stats.png)

---

## PHẦN 2: TRIỂN KHAI TRÊN FREE HOST (VERCEL) VÀ QUAN SÁT SERVER LOGS

### 2.1. Lựa chọn dịch vụ triển khai: **Vercel (`vercel.com`)**

- **Gói sử dụng:** **Hobby Plan** (miễn phí, không yêu cầu thẻ ngân hàng).
- **Tính tương thích:** Tệp `app.js` xuất `module.exports = app` và sử dụng `process.env.PORT || 3000`. Mọi thông tin log từ Middleware (`console.log(logLine)`) đều được hệ thống **Vercel Runtime Logs** thu thập theo thời gian thực.

---

### 2.2. Các bước triển khai lên Vercel

1. **Bước 1 — Đẩy mã nguồn lên GitHub:**
   - Đẩy thư mục `Bai04/Bt03` (`app.js`, `public/style.css`, `package.json`, `package-lock.json`, `.gitignore`, `images/`, `README.md`) lên repository **`NodeJS`** trên GitHub.
2. **Bước 2 — Import Project trên Vercel:**
   - Truy cập [https://vercel.com](https://vercel.com) -> **Add New...** -> **Project**.
   - Chọn repository **`NodeJS`** -> bấm **Import**.
3. **Bước 3 — Cấu hình Root Directory:**
   - Tại mục **Root Directory**, nhấn **Edit** và chọn **`Bai04/Bt03`**.
   - *(Tùy chọn)* Trong **Environment Variables**, có thể thêm biến `ADMIN_ACCESS_CODE` nếu muốn đổi mã truy cập quản trị mặc định (`admin123`).
   - Nhấn **Deploy** và chờ trạng thái chuyển sang **Ready**.

---

### 2.3. Cách quan sát Server Logs trên Vercel khi người dùng truy cập

1. Mở trang quản lý Project `bt03` trên **Vercel Dashboard**.
2. Ở thanh menu bên trái, chọn mục **Logs** (hoặc vào **Deployments -> chọn bản deploy Production -> Runtime Logs**).
3. Mở một tab trình duyệt khác và lần lượt truy cập các địa chỉ:
   - `https://<ten-domain-vercel-cua-ban>.vercel.app/` (`200`)
   - `https://<ten-domain-vercel-cua-ban>.vercel.app/news` (`200`)
   - `https://<ten-domain-vercel-cua-ban>.vercel.app/admin` (`403`)
   - `https://<ten-domain-vercel-cua-ban>.vercel.app/admin?code=admin123` (`200`)
   - `https://<ten-domain-vercel-cua-ban>.vercel.app/khong-ton-tai` (`404`)
   - `https://<ten-domain-vercel-cua-ban>.vercel.app/stats` (`200`)
4. Quay lại tab **Logs** trên Vercel Dashboard: bạn sẽ thấy từng dòng nhật ký do Middleware ghi lại (`[Thời gian] GET /... -> HTTP 200/403/404 | Total Requests: ...`) hiển thị trực tiếp theo thời gian thực cùng mã trạng thái HTTP tương ứng.

*(Chụp ảnh màn hình tab Logs trên Vercel lưu vào `images/vercel_logs.png` nếu muốn đính kèm thêm vào báo cáo).*

---

### 2.4. Đường link ứng dụng đã triển khai thành công

- **URL trang chủ (Live Production):** `https://<ten-domain-vercel-cua-ban>.vercel.app/` *(Cập nhật link thực tế sau khi Deploy xong trên Vercel)*
- **Các đường dẫn kiểm thử sau khi deploy:**
  - Trang chủ (`200`): `https://<ten-domain-vercel-cua-ban>.vercel.app/`
  - Tin tức (`200`): `https://<ten-domain-vercel-cua-ban>.vercel.app/news`
  - Quản trị chặn quyền (`403`): `https://<ten-domain-vercel-cua-ban>.vercel.app/admin`
  - Quản trị hợp lệ (`200`): `https://<ten-domain-vercel-cua-ban>.vercel.app/admin?code=admin123`
  - Thống kê (`200`): `https://<ten-domain-vercel-cua-ban>.vercel.app/stats`
  - Kiểm tra không tìm thấy (`404`): `https://<ten-domain-vercel-cua-ban>.vercel.app/duong-dan-sai`
