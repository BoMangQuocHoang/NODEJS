# BÀI TẬP BÀI 5: XÂY DỰNG RESTFUL API QUẢN LÝ CÔNG VIỆC CÁ NHÂN (`QuanlyCV`)

---

## PHẦN 1: XÂY DỰNG VÀ KIỂM THỬ API TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1.1. Mục tiêu bài tập

- Xây dựng hệ thống **RESTful API** quản lý công việc cá nhân bằng **Node.js**, **Express Framework** và lưu trữ dữ liệu trong **MongoDB** (qua **Mongoose**).
- Mỗi công việc gồm các trường:
  - `title` — Tiêu đề công việc (bắt buộc).
  - `description` — Mô tả chi tiết.
  - `dueDate` — Thời hạn hoàn thành (kiểu ngày `Date`, bắt buộc).
  - `priority` — Mức độ ưu tiên (`low`, `medium`, `high`).
  - `status` — Trạng thái công việc (`pending`, `in-progress`, `completed`).
- Tổ chức mã nguồn tách biệt rõ ràng theo mô hình `models/`, `controllers/`, `routes/`, `config/`, `middlewares/`.
- Trao đổi dữ liệu hoàn toàn bằng **JSON** và phản hồi chuẩn các mã trạng thái HTTP: **`200`**, **`201`**, **`400`**, **`404`**, **`500`**.
- Kiểm thử toàn bộ API (cả trường hợp hợp lệ lẫn dữ liệu không hợp lệ) bằng **Postman**.

---

### 1.2. Cấu trúc thư mục dự án

```text
QuanlyCV/
├── config/
│   └── db.js                   # Kết nối MongoDB (hỗ trợ cache cho cả Localhost & Vercel)
├── controllers/
│   └── taskController.js       # Xử lý logic CRUD, lọc status/priority và kiểm tra dữ liệu
├── middlewares/
│   └── errorHandler.js         # Bắt lỗi 404, lỗi JSON (400), Mongoose ValidationError và 500
├── models/
│   └── taskModel.js            # Schema & Model Task trong MongoDB
├── public/
│   ├── index.html              # Giao diện Web Dashboard kết nối trực tiếp API & MongoDB
│   ├── style.css               # CSS định dạng giao diện TaskFlow hiện đại
│   └── client.js               # Gọi RESTful API (fetch) thực hiện CRUD & lọc thời gian thực
├── routes/
│   └── taskRoutes.js           # Định nghĩa các tuyến đường RESTful /api/tasks
├── images/                     # Thư mục lưu ảnh chụp kết quả kiểm thử Postman & Terminal
├── app.js                      # Điểm khởi chạy ứng dụng Express
├── seed.js                     # Script khởi tạo 6 công việc mẫu vào MongoDB
├── postman_collection.json     # File Collection mẫu để Import trực tiếp vào Postman
├── .env.example                # Mẫu biến môi trường (PORT, MONGODB_URI)
├── .gitignore                  # Loại trừ node_modules/ và .env khi đẩy lên GitHub
├── package.json
├── package-lock.json
└── README.md
```

---

### 1.3. Bảng đặc tả RESTful API

| Method | Endpoint | Chức năng | Mã HTTP phản hồi |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | Lấy danh sách toàn bộ công việc | `200`, `500` |
| `GET` | `/api/tasks/:id` | Xem chi tiết một công việc theo ID | `200`, `400`, `404`, `500` |
| `POST` | `/api/tasks` | Thêm công việc mới | `201`, `400`, `500` |
| `PUT` | `/api/tasks/:id` | Cập nhật thông tin công việc theo ID | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/tasks/:id` | Xóa công việc theo ID | `200`, `400`, `404`, `500` |
| `GET` | `/api/tasks?status=completed` | Lọc công việc đã hoàn thành | `200`, `400`, `500` |
| `GET` | `/api/tasks?priority=high` | Lọc công việc có mức độ ưu tiên cao | `200`, `400`, `500` |

---

### 1.4. Các lệnh thực hiện trên máy cá nhân

**Bước 1:** Di chuyển vào thư mục `Bai05/QuanlyCV`:

```bash
cd Bai05/QuanlyCV
```

**Bước 2:** Cài đặt các thư viện cần thiết (nếu mới clone từ GitHub):

```bash
npm install
```

**Bước 3:** Đảm bảo dịch vụ **MongoDB** đang chạy cục bộ (`mongodb://127.0.0.1:27017`), sau đó tạo dữ liệu mẫu:

```bash
node seed.js
```

*(Hoặc `npm run seed`)*

**Bước 4:** Khởi động server API:

```bash
node app.js
```

*(Hoặc `npm start`)*

Terminal hiển thị:

```text
Đã kết nối MongoDB thành công (quanly_congviec)
Server RESTful API đang chạy tại http://localhost:3000
```

---

### 1.5. Kiểm thử API bằng Postman

1. Mở ứng dụng **Postman** trên máy tính.
2. Chọn **Import** -> chọn tệp **`postman_collection.json`** trong thư mục `Bai05/QuanlyCV`.
3. Thực hiện chạy lần lượt từng request trong Collection:
   - **Lấy danh sách:** `GET http://localhost:3000/api/tasks` (`200 OK`)
   - **Thêm công việc mới:** `POST http://localhost:3000/api/tasks` (`201 Created`) với body JSON:
     ```json
     {
       "title": "Học kiểm thử API bằng Postman",
       "description": "Kiểm tra đầy đủ GET, POST, PUT, DELETE và mã trạng thái HTTP.",
       "dueDate": "2026-12-22",
       "priority": "high",
       "status": "pending"
     }
     ```
   - **Xem chi tiết:** `GET http://localhost:3000/api/tasks/<_id>` (`200 OK`)
   - **Cập nhật công việc:** `PUT http://localhost:3000/api/tasks/<_id>` (`200 OK`)
   - **Lọc theo trạng thái hoàn thành:** `GET http://localhost:3000/api/tasks?status=completed` (`200 OK`)
   - **Lọc theo ưu tiên cao:** `GET http://localhost:3000/api/tasks?priority=high` (`200 OK`)
   - **Xóa công việc:** `DELETE http://localhost:3000/api/tasks/<_id>` (`200 OK`)
   - **Kiểm tra dữ liệu không hợp lệ (`400 Bad Request`):**
     - Gửi `POST /api/tasks` thiếu `title` hoặc sai `priority` (vd `"urgent"`).
     - Gửi `GET /api/tasks/id-khong-hop-le` (sai định dạng ObjectId).
   - **Kiểm tra không tìm thấy (`404 Not Found`):**
     - Gửi `GET /api/tasks/64b000000000000000000000` hoặc xóa ID không tồn tại.

#### Hình ảnh kết quả kiểm thử trên Giao diện Web & Postman

0. **Giao diện Web Dashboard Quản lý Công việc kết nối MongoDB (`http://localhost:3000/`):**
   ![Web Dashboard TaskFlow](images/web_dashboard.png)

1. **Khởi động Server và kết nối MongoDB trên Terminal:**
   ![Terminal](images/terminal.png)
2. **Kiểm thử `GET /api/tasks` (200 OK):**
   ![GET danh sách](images/postman_get_all.png)
3. **Kiểm thử `POST /api/tasks` (201 Created):**
   ![POST thêm công việc](images/postman_post_201.png)
4. **Kiểm thử `GET /api/tasks/:id` (200 OK):**
   ![GET chi tiết](images/postman_get_id.png)
5. **Kiểm thử `PUT /api/tasks/:id` (200 OK):**
   ![PUT cập nhật](images/postman_put_200.png)
6. **Kiểm thử lọc `?status=completed` và `?priority=high` (200 OK):**
   ![Lọc status](images/postman_filter_status.png)
   ![Lọc priority](images/postman_filter_priority.png)
7. **Kiểm thử `DELETE /api/tasks/:id` (200 OK):**
   ![DELETE xóa công việc](images/postman_delete_200.png)
8. **Kiểm thử trường hợp dữ liệu không hợp lệ (`400 Bad Request`) và không tìm thấy (`404 Not Found`):**
   ![Lỗi 400](images/postman_error_400.png)
   ![Lỗi 404](images/postman_error_404.png)

---

## PHẦN 2: TRIỂN KHAI LÊN FREE HOST (VERCEL + MONGODB ATLAS)

Vì cơ sở dữ liệu MongoDB cục bộ (`127.0.0.1:27017`) chỉ hoạt động trên máy cá nhân, khi đưa RESTful API lên **Vercel**, ứng dụng cần kết nối tới cơ sở dữ liệu đám mây miễn phí **MongoDB Atlas**.

### 2.1. Tạo cơ sở dữ liệu miễn phí trên MongoDB Atlas

1. Đăng ký/đăng nhập [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) và tạo Cluster gói **M0 Free**.
2. Vào **Database Access** tạo tài khoản database (username + password).
3. Vào **Network Access** -> chọn **Add IP Address** -> **Allow Access from Anywhere (`0.0.0.0/0`)** để máy chủ Vercel có thể kết nối.
4. Nhấn **Connect -> Drivers** để sao chép chuỗi kết nối dạng:
   `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/quanly_congviec?retryWrites=true&w=majority`

---

### 2.2. Triển khai dự án lên Vercel

1. Đẩy thư mục `Bai05/QuanlyCV` lên repository **`NodeJS`** trên GitHub (không đẩy `node_modules` và `.env`).
2. Đăng nhập [https://vercel.com](https://vercel.com) -> **Add New... -> Project** -> Import repository **`NodeJS`**.
3. Tại mục **Root Directory**, chọn **`Bai05/QuanlyCV`**.
4. Mở mục **Environment Variables**, thêm biến:
   - **Name:** `MONGODB_URI`
   - **Value:** *(dán chuỗi kết nối MongoDB Atlas ở bước 2.1)*
5. Nhấn **Deploy** và chờ bản build hoàn tất (**Ready**).

---

### 2.3. Đường link ứng dụng đã triển khai thành công

- **URL API gốc (Live Production):** `https://<ten-domain-vercel-cua-ban>.vercel.app/api/tasks` *(Cập nhật link thực tế sau khi Deploy xong trên Vercel)*
- **Các endpoint kiểm thử trên Postman với URL Live:**
  - `GET https://<ten-domain-vercel-cua-ban>.vercel.app/api/tasks`
  - `POST https://<ten-domain-vercel-cua-ban>.vercel.app/api/tasks`
  - `GET https://<ten-domain-vercel-cua-ban>.vercel.app/api/tasks?status=completed`
  - `GET https://<ten-domain-vercel-cua-ban>.vercel.app/api/tasks?priority=high`
