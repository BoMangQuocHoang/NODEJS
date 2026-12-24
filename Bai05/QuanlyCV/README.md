# 📋 TaskFlow Pro (`QuanlyCV`) — Hệ thống Quản lý Công việc Cá nhân (RESTful API & Web Dashboard)

Ứng dụng **Quản lý Công việc Cá nhân (`QuanlyCV`)** được xây dựng bằng **Node.js**, **Express.js (v5)** và **MongoDB (Mongoose)** theo kiến trúc mô hình phân tầng rõ ràng (`models/`, `controllers/`, `routes/`, `config/`, `middlewares/`). Dự án cung cấp đầy đủ **RESTful JSON API** chuẩn HTTP Status Code, giao diện **Web Dashboard (TaskFlow Pro)** trực quan với chế độ Danh sách / Bảng Kanban, cùng trang **API Documentation (`/docs`)** tích hợp sẵn.

---

## 📑 Mục lục

- [1. Tính năng nổi bật](#-1-tính-năng-nổi-bật)
- [2. Giao diện ứng dụng thực tế](#-2-giao-diện-ứng-dụng-thực-tế)
- [3. Công nghệ sử dụng](#-3-công-nghệ-sử-dụng)
- [4. Cấu trúc thư mục dự án](#-4-cấu-trúc-thư-mục-dự-án)
- [5. Thiết kế dữ liệu (MongoDB Schema)](#-5-thiết-kế-dữ-liệu-mongodb-schema)
- [6. Đặc tả RESTful API & Ví dụ JSON](#-6-đặc-tả-restful-api--ví-dụ-json)
- [7. Hướng dẫn cài đặt và chạy trên Localhost](#-7-hướng-dẫn-cài-đặt-và-chạy-trên-localhost)
- [8. Kiểm thử API bằng Postman & Live API Console](#-8-kiểm-thử-api-bằng-postman--live-api-console)
- [9. Triển khai lên Vercel & MongoDB Atlas](#-9-triển-khai-lên-vercel--mongodb-atlas)

---

## ✨ 1. Tính năng nổi bật

### Backend & RESTful API
- **CRUD đầy đủ** cho công việc qua `/api/tasks` (`GET`, `POST`, `PUT`, `DELETE`).
- **Lọc và sắp xếp thông minh**: hỗ trợ lọc theo `?status=...` và `?priority=...` (hoặc kết hợp cả hai); tự động sắp xếp theo hạn hoàn thành tăng dần (`dueDate: 1`) và mới tạo trước (`createdAt: -1`).
- **Kiểm tra dữ liệu chặt chẽ (Strict Validation)**: kiểm tra định dạng `ObjectId`, kiểu dữ liệu, độ dài chuỗi, giá trị `enum`, từ chối các trường lạ không nằm trong danh sách cho phép (`title`, `description`, `dueDate`, `priority`, `status`).
- **Xử lý lỗi tập trung (`errorHandler`)**: phản hồi JSON nhất quán với các mã HTTP chuẩn: `200`, `201`, `400`, `404`, `409`, `500`.
- **Tối ưu cho Serverless (Vercel)**: cache kết nối MongoDB trong `config/db.js` giúp tránh tạo kết nối dư thừa khi chạy trên môi trường Serverless.

### Frontend Web Dashboard (`TaskFlow Pro`)
- **Bảng thống kê KPI thời gian thực**: tổng số công việc, số lượng `pending`, `in-progress`, `completed` và thanh tiến độ tỷ lệ hoàn thành (%).
- **2 chế độ xem linh hoạt**: chế độ **Danh sách (List)** và **Bảng Kanban** (3 cột trạng thái).
- **Tìm kiếm & Bộ lọc nhanh**: tìm theo tiêu đề/mô tả và lọc trực tiếp theo trạng thái, mức độ ưu tiên.
- **Xem chi tiết JSON (`GET /api/tasks/:id`)**: mở modal xem cấu trúc document MongoDB trả về ngay trên giao diện.
- **Live API Console**: theo dõi log request/response theo thời gian thực ngay dưới form và hỗ trợ nút **Thử lỗi HTTP 400** để kiểm thử xử lý lỗi.
- **Chế độ Sáng / Tối (Light & Dark Mode)** và chuyển đổi ngôn ngữ **Tiếng Việt / English (`VI / EN`)**.
- **Trang tài liệu API tích hợp (`/docs`)** và endpoint tổng quan **`/api`**.

---

## 📸 2. Giao diện ứng dụng thực tế

### 2.1. Web Dashboard — Chế độ Sáng (Danh sách công việc)
Hiển thị thanh KPI thống kê, biểu mẫu tạo/cập nhật công việc kèm Live API Console ở cột trái và danh sách công việc đồng bộ trực tiếp với MongoDB ở cột phải.

![Giao diện Web Dashboard TaskFlow Pro (Chế độ Sáng)](images/web_dashboard.png)

### 2.2. Web Dashboard — Chế độ Tối (Dark Mode)
Hỗ trợ chuyển đổi giao diện tối (`Chế độ Tối` / `Chế độ Sáng`) giúp dễ quan sát khi làm việc ban đêm, đồng thời hiển thị cảnh báo quá hạn theo thời gian thực.

![Giao diện Web Dashboard TaskFlow Pro (Chế độ Tối)](images/web_dark_mode.png)

### 2.3. Chế độ Bảng Kanban 3 cột
Chuyển sang tab **Bảng Kanban** để quản lý trực quan theo 3 cột trạng thái: **Chờ xử lý (`pending`)**, **Đang thực hiện (`in-progress`)** và **Đã hoàn thành (`completed`)**.

![Chế độ hiển thị Bảng Kanban](images/web_kanban.png)

### 2.4. Modal xem chi tiết JSON (`GET /api/tasks/:id`)
Khi nhấn nút **JSON** trên một thẻ công việc, hệ thống gọi `GET /api/tasks/:id` và hiển thị nguyên bản dữ liệu JSON từ MongoDB trong cửa sổ Modal.

![Modal xem chi tiết công việc JSON](images/web_detail_modal.png)

### 2.5. Trang Tài liệu API (`/docs`) và Endpoint tổng quan (`/api`)
Ứng dụng tích hợp sẵn trang tài liệu **RESTful API Documentation** tại `/docs` và endpoint JSON giới thiệu cấu trúc API tại `/api`:

![Trang tài liệu API Documentation (/docs)](images/api_docs.png)

![Chi tiết danh sách Endpoint trên trang /docs](images/api_docs_endpoints.png)

![Kết quả JSON trả về tại GET /api](images/api_json.png)

---

## 🛠️ 3. Công nghệ sử dụng

| Thành phần | Công nghệ / Thư viện | Phiên bản (`package.json`) |
| :--- | :--- | :--- |
| **Runtime** | Node.js | `>= 18.0.0` |
| **Web Framework** | Express.js | `^5.3.0` |
| **Cơ sở dữ liệu & ODM** | MongoDB + Mongoose | `^9.13.4` |
| **Biến môi trường** | dotenv | `^18.0.10` |
| **CORS Middleware** | cors | `^2.8.6` |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (Fetch API) | — |
| **Kiểm thử API** | Postman (`QuanlyCV - RESTful API Quản lý công việc cá nhân/`) / Live API Console | — |

---

## 📁 4. Cấu trúc thư mục dự án

```text
QuanlyCV/
├── config/
│   └── db.js                      # Kết nối MongoDB có cache (hỗ trợ cả Localhost & Vercel)
├── controllers/
│   └── taskController.js          # Logic CRUD, lọc status/priority và validate dữ liệu đầu vào
├── middlewares/
│   └── errorHandler.js            # Middleware xử lý 404, SyntaxError JSON, ValidationError, CastError, 409, 500
├── models/
│   └── taskModel.js               # Mongoose Schema & Model Task (PRIORITIES, STATUSES)
├── public/
│   ├── index.html                 # Giao diện chính TaskFlow Pro (Dashboard & Kanban)
│   ├── docs.html                  # Trang tài liệu API tích hợp tại /docs
│   ├── style.css                  # Định dạng giao diện Light/Dark Mode và responsive
│   └── client.js                  # Gọi RESTful API qua fetch, quản lý UI, i18n (VI/EN) và Live API Console
├── routes/
│   └── taskRoutes.js              # Định tuyến các endpoint /api/tasks
├── images/                        # Thư mục ảnh chụp thực tế của ứng dụng & kiểm thử Postman
│   ├── web_dashboard.png
│   ├── web_dark_mode.png
│   ├── web_kanban.png
│   ├── web_detail_modal.png
│   ├── api_docs.png
│   ├── api_docs_endpoints.png
│   ├── api_json.png
│   ├── postman_01_get_tasks.png
│   ├── postman_02_post_create.png
│   ├── postman_03_get_detail.png
│   ├── postman_04_put_update.png
│   ├── postman_05_filter_status.png
│   ├── postman_06_filter_priority.png
│   ├── postman_07_delete.png
│   ├── postman_08_error_400_validation.png
│   ├── postman_09_error_400_id.png
│   └── postman_10_error_404.png
├── QuanlyCV - RESTful API Quản lý công việc cá nhân/ # Collection kiểm thử đầy đủ 10 request trong Postman
├── app.js                         # Khởi tạo Express server, middleware log, static files và routes
├── seed.js                        # Script xóa cũ & nạp 6 công việc mẫu vào MongoDB
├── tasks.json                     # Dữ liệu JSON mẫu xuất từ MongoDB (6 bản ghi)
├── .env.example                   # Mẫu biến môi trường (PORT, MONGODB_URI)
├── .gitignore                     # Loại trừ node_modules/ và .env
├── package.json
├── package-lock.json
└── README.md
```

---

## 🗄️ 5. Thiết kế dữ liệu (MongoDB Schema)

Collection `tasks` được định nghĩa trong `models/taskModel.js` với `timestamps: true` (tự động sinh `createdAt`, `updatedAt`) và `versionKey: false`:

| Trường | Kiểu dữ liệu | Bắt buộc | Mặc định | Ràng buộc & Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| `title` | `String` | Có | — | Tiêu đề công việc, tự động `trim()`, độ dài từ `2` đến `150` ký tự |
| `description` | `String` | Không | `""` | Mô tả chi tiết công việc, tự động `trim()`, tối đa `1000` ký tự |
| `dueDate` | `Date` | Có | — | Thời hạn hoàn thành công việc (định dạng ngày/ISO hợp lệ) |
| `priority` | `String` | Không | `"medium"` | Mức độ ưu tiên, chỉ nhận: `"low"`, `"medium"`, `"high"` |
| `status` | `String` | Không | `"pending"` | Trạng thái công việc, chỉ nhận: `"pending"`, `"in-progress"`, `"completed"` |
| `createdAt` | `Date` | Tự động | `Date.now` | Thời điểm tạo bản ghi |
| `updatedAt` | `Date` | Tự động | `Date.now` | Thời điểm cập nhật gần nhất |

---

## 🔌 6. Đặc tả RESTful API & Ví dụ JSON

### Bảng tổng hợp Endpoints

| Method | Endpoint | Chức năng | Mã HTTP |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Mở giao diện Web Dashboard `TaskFlow Pro` | `200` |
| `GET` | `/docs` | Mở trang tài liệu `API Documentation` | `200` |
| `GET` | `/api` | Trả về JSON giới thiệu danh sách endpoint | `200` |
| `GET` | `/api/tasks` | Lấy toàn bộ danh sách công việc | `200`, `500` |
| `GET` | `/api/tasks?status=completed` | Lọc công việc theo trạng thái (`pending`, `in-progress`, `completed`) | `200`, `400`, `500` |
| `GET` | `/api/tasks?priority=high` | Lọc công việc theo mức độ ưu tiên (`low`, `medium`, `high`) | `200`, `400`, `500` |
| `GET` | `/api/tasks/:id` | Xem chi tiết một công việc theo MongoDB `_id` | `200`, `400`, `404`, `500` |
| `POST` | `/api/tasks` | Tạo công việc mới | `201`, `400`, `500` |
| `PUT` | `/api/tasks/:id` | Cập nhật một hoặc nhiều trường của công việc | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/tasks/:id` | Xóa công việc theo `_id` | `200`, `400`, `404`, `500` |

### Ví dụ Request & Response

#### 1. Tạo công việc mới (`POST /api/tasks`)
**Request Body:**
```json
{
  "title": "Học kiểm thử API bằng Postman",
  "description": "Kiểm tra đầy đủ GET, POST, PUT, DELETE và mã trạng thái HTTP.",
  "dueDate": "2026-12-22",
  "priority": "high",
  "status": "pending"
}
```
**Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Tạo công việc thành công.",
  "data": {
    "title": "Học kiểm thử API bằng Postman",
    "description": "Kiểm tra đầy đủ GET, POST, PUT, DELETE và mã trạng thái HTTP.",
    "dueDate": "2026-12-22T00:00:00.000Z",
    "priority": "high",
    "status": "pending",
    "_id": "6b2387266a3fa99834f6be0c",
    "createdAt": "2026-12-17T06:54:30.246Z",
    "updatedAt": "2026-12-17T06:54:30.246Z"
  }
}
```

#### 2. Lấy danh sách & lọc (`GET /api/tasks?status=completed&priority=high`)
**Response (`200 OK`):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "6b23870d89e224f7a9565399",
      "title": "Chuẩn bị bài thuyết trình nhóm Node.js",
      "description": "Tổng hợp slide mô hình MVC và kiến trúc REST API.",
      "dueDate": "2026-12-20T09:00:00.000Z",
      "priority": "high",
      "status": "completed",
      "createdAt": "2026-12-17T06:54:05.229Z",
      "updatedAt": "2026-12-17T06:54:05.229Z"
    }
  ]
}
```

#### 3. Các trường hợp lỗi chuẩn (`400 Bad Request`, `404 Not Found`)
- **Dữ liệu không hợp lệ (`POST /api/tasks` với `title` rỗng hoặc `priority` sai):**
  ```json
  HTTP 400 Bad Request
  {
    "success": false,
    "message": "Tiêu đề phải có ít nhất 2 ký tự."
  }
  ```
- **Sai định dạng ObjectId (`GET /api/tasks/id-khong-hop-le`):**
  ```json
  HTTP 400 Bad Request
  {
    "success": false,
    "message": "ID công việc không hợp lệ."
  }
  ```
- **Không tìm thấy công việc (`GET /api/tasks/64b000000000000000000000`):**
  ```json
  HTTP 404 Not Found
  {
    "success": false,
    "message": "Không tìm thấy công việc."
  }
  ```

---

## 💻 7. Hướng dẫn cài đặt và chạy trên Localhost

### Yêu cầu môi trường
- **Node.js** phiên bản `>= 18.0.0`
- **MongoDB Community Server** đang chạy tại `mongodb://127.0.0.1:27017` (hoặc dùng chuỗi kết nối MongoDB Atlas)

### Các bước thực hiện

**Bước 1:** Di chuyển vào thư mục dự án:
```bash
cd Bai05/QuanlyCV
```

**Bước 2:** Cài đặt các thư viện phụ thuộc:
```bash
npm install
```

**Bước 3:** Tạo tệp cấu hình `.env` từ `.env.example` (tuỳ chọn, nếu không tạo thì ứng dụng mặc định dùng cổng `3000` và `mongodb://127.0.0.1:27017/quanly_congviec` ở chế độ development):
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/quanly_congviec
```

**Bước 4:** Nạp 6 công việc mẫu vào MongoDB:
```bash
npm run seed
```
Kết quả hiển thị:
```text
MongoDB đã kết nối: quanly_congviec
Đã khởi tạo thành công 6 công việc mẫu vào MongoDB!
```

**Bước 5:** Khởi động máy chủ Express:
```bash
npm start
```
Terminal hiển thị:
```text
MongoDB đã kết nối: quanly_congviec
Web & RESTful API Quản lý công việc đang chạy tại http://localhost:3000
```

**Bước 6:** Truy cập trên trình duyệt:
- **Web Dashboard:** `http://localhost:3000/`
- **API Documentation:** `http://localhost:3000/docs`
- **JSON API Overview:** `http://localhost:3000/api`
- **Danh sách Task JSON:** `http://localhost:3000/api/tasks`

---

## 🧪 8. Kiểm thử API bằng Postman & Live API Console

### Cách 1: Kiểm thử tất cả API bằng Postman (bao gồm dữ liệu không hợp lệ)
1. Mở ứng dụng **Postman** và mở Collection `QuanlyCV - RESTful API Quản lý công việc cá nhân` trong thư mục dự án.
2. Collection đã cấu hình sẵn biến `{{baseUrl}}` (`http://localhost:3000`) và gồm **10 request kiểm thử** bao phủ đầy đủ CRUD, lọc dữ liệu và các trường hợp dữ liệu không hợp lệ (`200`, `201`, `400`, `404`).

#### 8.1. Kiểm thử các API CRUD & Lọc dữ liệu (`200 OK`, `201 Created`)

1. **`GET /api/tasks` — Lấy danh sách công việc (`200 OK`)**
   ![Postman GET danh sách công việc](images/postman_01_get_tasks.png)

2. **`POST /api/tasks` — Thêm công việc mới (`201 Created`)**
   ![Postman POST tạo công việc mới](images/postman_02_post_create.png)

3. **`GET /api/tasks/:id` — Xem chi tiết công việc (`200 OK`)**
   ![Postman GET chi tiết công việc](images/postman_03_get_detail.png)

4. **`PUT /api/tasks/:id` — Cập nhật công việc (`200 OK`)**
   ![Postman PUT cập nhật công việc](images/postman_04_put_update.png)

5. **`GET /api/tasks?status=completed` — Lọc công việc đã hoàn thành (`200 OK`)**
   ![Postman lọc công việc theo trạng thái completed](images/postman_05_filter_status.png)

6. **`GET /api/tasks?priority=high` — Lọc công việc ưu tiên cao (`200 OK`)**
   ![Postman lọc công việc theo mức độ ưu tiên high](images/postman_06_filter_priority.png)

7. **`DELETE /api/tasks/:id` — Xóa công việc (`200 OK`)**
   ![Postman DELETE xóa công việc](images/postman_07_delete.png)

#### 8.2. Kiểm thử các trường hợp dữ liệu không hợp lệ & Lỗi HTTP (`400`, `404`)

8. **`[Lỗi 400]` Thêm công việc thiếu `title` / sai `priority` (`400 Bad Request`)**
   ![Postman kiểm thử lỗi 400 dữ liệu không hợp lệ](images/postman_08_error_400_validation.png)

9. **`[Lỗi 400]` ID không đúng định dạng ObjectId (`400 Bad Request`)**
   ![Postman kiểm thử lỗi 400 sai định dạng ObjectId](images/postman_09_error_400_id.png)

10. **`[Lỗi 404]` Không tìm thấy công việc theo ID (`404 Not Found`)**
    ![Postman kiểm thử lỗi 404 không tìm thấy công việc](images/postman_10_error_404.png)

### Cách 2: Kiểm thử nhanh ngay trên Web Dashboard
- Mọi thao tác thêm/sửa/xóa/lọc trên `http://localhost:3000/` đều được ghi lại trong khung **Live API Console** (hiển thị Method, Endpoint, HTTP Status và thời gian phản hồi tính bằng `ms`).
- Nhấn nút **Thử lỗi HTTP 400** trong Live API Console để kiểm tra nhanh luồng bắt lỗi `400 Bad Request` từ backend.

---

## ☁️ 9. Triển khai lên Vercel & MongoDB Atlas

Vì MongoDB cục bộ (`127.0.0.1:27017`) chỉ hoạt động trên máy cá nhân, khi triển khai lên **Vercel**, cần cấu hình cơ sở dữ liệu đám mây **MongoDB Atlas**.

### 9.1. Tạo cơ sở dữ liệu miễn phí trên MongoDB Atlas
1. Đăng nhập [MongoDB Atlas](https://www.mongodb.com/atlas) và tạo Cluster gói **M0 Free**.
2. Vào **Database Access** -> tạo tài khoản database (`username` + `password`).
3. Vào **Network Access** -> chọn **Add IP Address** -> **Allow Access from Anywhere (`0.0.0.0/0`)** để Vercel có thể kết nối.
4. Nhấn **Connect -> Drivers** để lấy chuỗi kết nối dạng:
   ```text
   mongodb+srv://<username>:<password>@<cluster-url>/quanly_congviec?retryWrites=true&w=majority
   ```
   *(Lưu ý: không công khai mật khẩu thật lên GitHub/README công khai).*

### 9.2. Cấu hình triển khai trên Vercel
1. Đẩy mã nguồn lên GitHub (đảm bảo `.gitignore` đã loại trừ `node_modules/` và `.env`).
2. Đăng nhập [Vercel](https://vercel.com) -> **Add New... -> Project** -> Import repository.
3. Tại mục **Root Directory**, chọn `Bai05/QuanlyCV`.
4. Trong **Settings -> Environment Variables**, thêm biến:
   - **Name:** `MONGODB_URI`
   - **Value:** chuỗi kết nối MongoDB Atlas của bạn.
5. Nhấn **Deploy** và kiểm tra các đường dẫn sau khi deploy thành công:
   - **Web Dashboard:** `https://quanlycongviec-kappa.vercel.app/` *(thay bằng domain Vercel thực tế của bạn)*
   - **API Documentation:** `https://quanlycongviec-kappa.vercel.app/docs`
   - **RESTful API Endpoint:** `https://quanlycongviec-kappa.vercel.app/api/tasks`
