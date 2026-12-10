# BÀI 05: XÂY DỰNG WEBSITE QUẢN LÝ THƯ VIỆN (EXPRESS MVC)

---

## PHẦN 1: XÂY DỰNG VÀ CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1.1. Mục tiêu bài tập

- Tổ chức mã nguồn theo chuẩn kiến trúc **MVC (Model - View - Controller)** kết hợp tách riêng tầng **Routes** và **Middlewares**:
  - **Models (`models/bookModel.js`)**: Lưu trữ danh sách **12 quyển sách** mẫu (gồm `id`, `title`, `author`, `category`, `year`, `quantity`, `description`), xử lý nghiệp vụ CRUD, tìm kiếm, lọc theo thể loại và kiểm tra tính hợp lệ của dữ liệu.
  - **Views (`views/`)**: Sử dụng Template Engine **Pug** (`layout.pug`, `books/index.pug`, `books/detail.pug`, `books/form.pug`, `error.pug`) kết hợp CSS (`public/style.css`).
  - **Controllers (`controllers/bookController.js`)**: Điều phối yêu cầu từ người dùng giữa Model và View.
  - **Routes (`routes/bookRoutes.js`)**: Định nghĩa các tuyến đường xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách.
  - **Middlewares (`middlewares/`)**: Ghi nhật ký truy cập (`logger.js`) và xử lý lỗi tập trung HTTP `400` / `404` / `500` (`errorHandler.js`).

---

### 1.2. Cấu trúc thư mục dự án

```text
Bt05/
├── controllers/
│   └── bookController.js       # Xử lý luồng dữ liệu cho danh sách, chi tiết, thêm, sửa, xóa, tìm kiếm
├── middlewares/
│   ├── logger.js               # Middleware ghi nhật ký thời gian, phương thức, URL và HTTP status
│   └── errorHandler.js         # Middleware bắt lỗi 404 và xử lý lỗi kiểm tra dữ liệu (400 / 500)
├── models/
│   └── bookModel.js            # Dữ liệu 12 quyển sách mẫu, hàm CRUD, tìm kiếm và validation
├── routes/
│   └── bookRoutes.js           # Khai báo router /books, /books/add, /books/:id, /edit, /delete
├── views/
│   ├── layout.pug              # Khung giao diện chung (Header, Navbar, Footer)
│   ├── error.pug               # Giao diện hiển thị lỗi 404 / 500
│   └── books/
│       ├── index.pug           # Trang danh sách kho sách, KPI, tìm kiếm & lọc thể loại
│       ├── detail.pug          # Trang xem chi tiết một quyển sách
│       └── form.pug            # Biểu mẫu thêm mới và chỉnh sửa thông tin sách
├── public/
│   └── style.css               # Định dạng giao diện hệ thống quản lý thư viện
├── images/
│   ├── books_list.png          # Ảnh trang danh sách 12 quyển sách
│   ├── book_detail.png         # Ảnh xem chi tiết sách S001
│   ├── book_add.png            # Ảnh trang thêm sách mới
│   ├── book_edit.png           # Ảnh trang chỉnh sửa sách
│   ├── book_search.png         # Ảnh kết quả tìm kiếm sách
│   ├── book_validation_error.png # Ảnh Middleware xử lý lỗi dữ liệu đầu vào (HTTP 400)
│   └── book_404.png            # Ảnh xử lý sách/đường dẫn không tồn tại (HTTP 404)
├── app.js                      # Điểm khởi chạy ứng dụng Express
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

### 1.3. Các lệnh thực hiện trên máy cá nhân

**Bước 1:** Di chuyển vào thư mục `Bai04/Bt05`:

```bash
cd Bai04/Bt05
```

**Bước 2:** Khởi tạo dự án Node.js và cài đặt Express cùng Pug:

```bash
npm init -y
npm install express pug
```

**Bước 3:** Khởi động máy chủ:

```bash
node app.js
```

*(Hoặc dùng `npm start`)*

Terminal hiển thị:

```text
Website quản lý thư viện đang chạy tại http://localhost:3000/books
```

**Bước 4:** Các chức năng và đường dẫn kiểm thử trên trình duyệt:

- Xem danh sách sách: `http://localhost:3000/books`
- Tìm kiếm theo tên / mã / tác giả: `http://localhost:3000/books?q=Node.js`
- Xem chi tiết sách: `http://localhost:3000/books/S001`
- Thêm sách mới: `http://localhost:3000/books/add` (`GET` & `POST`)
- Sửa thông tin sách: `http://localhost:3000/books/S001/edit` (`GET` & `POST`)
- Xóa sách: Nhấn nút **Xóa** (`POST /books/:id/delete`)
- Kiểm tra lỗi dữ liệu (trùng mã `S001`, trống tên, năm xuất bản/số lượng không hợp lệ) -> HTTP `400`
- Kiểm tra mã sách không tồn tại (`http://localhost:3000/books/S999`) -> HTTP `404`

---

### 1.4. Hình ảnh kết quả chạy trên máy cá nhân (Localhost)

#### 1. Danh sách 12 quyển sách và thống kê kho (`/books`)
![Danh sách sách](images/books_list.png)

#### 2. Tìm kiếm sách theo từ khóa (`/books?q=Node.js`)
![Tìm kiếm sách](images/book_search.png)

#### 3. Xem chi tiết quyển sách (`/books/S001`)
![Chi tiết sách](images/book_detail.png)

#### 4. Giao diện Thêm sách mới (`/books/add`)
![Thêm sách mới](images/book_add.png)

#### 5. Giao diện Chỉnh sửa thông tin sách (`/books/S001/edit`)
![Chỉnh sửa sách](images/book_edit.png)

#### 6. Kiểm tra tính hợp lệ dữ liệu & Error Handling Middleware (`HTTP 400`)
![Lỗi kiểm tra dữ liệu](images/book_validation_error.png)

#### 7. Xử lý trường hợp không tìm thấy sách (`HTTP 404`)
![Không tìm thấy sách](images/book_404.png)

---

## PHẦN 2: TRIỂN KHAI TRÊN FREE HOST (VERCEL) & KIỂM THỬ CÙNG BẠN HỌC

### 2.1. Các bước triển khai lên Vercel

1. Đẩy thư mục `Bai04/Bt05` lên repository **`NodeJS`** trên GitHub (không đẩy `node_modules`).
2. Đăng nhập [https://vercel.com](https://vercel.com) bằng tài khoản **GitHub** (gói **Hobby** miễn phí, không cần thẻ ngân hàng).
3. Chọn **Add New... -> Project** -> Import repository **`NodeJS`**.
4. Tại mục **Root Directory**, nhấn **Edit** và chọn **`Bai04/Bt05`**.
5. Nhấn **Deploy** và chờ trạng thái chuyển sang **Ready / Production**.

---

### 2.2. Đường link ứng dụng đã triển khai thành công

- **URL ứng dụng (Live Production):** `https://<ten-domain-vercel-cua-ban>.vercel.app/books` *(Cập nhật link thực tế sau khi hoàn tất Deploy trên Vercel)*
- **Các đường dẫn kiểm thử sau khi deploy:**
  - Danh sách & tìm kiếm: `https://quantrithuvien.vercel.app/books`
  - Thêm sách mới: `https://quantrithuvien.vercel.app/books/add`
  - Chi tiết sách: `https://quantrithuvien.vercel.app/books/S001`
  - Kiểm tra 404: `https://quantrithuvien.vercel.app/books/S999`

---

### 2.3. Ghi nhận phản hồi kiểm thử từ 3 bạn học & Cải tiến sản phẩm

Sau khi triển khai lên Vercel, chia sẻ đường link ứng dụng cho ít nhất **3 bạn học** kiểm thử các chức năng (xem danh sách, tìm kiếm, thêm/sửa/xóa, kiểm tra lỗi nhập liệu) và ghi nhận kết quả thực tế vào bảng bên dưới:

| STT | Bạn học kiểm thử | Nội dung phản hồi / Góp ý | Hành động cải tiến đã thực hiện |
| :-: | :--- | :--- | :--- |
| 1 | Cao Bảo Đại | Giao diện danh sách sách dễ sử dụng, tuy nhiên cần cải thiện màu sắc và cách trình bày các nút chức năng. | Điều chỉnh màu sắc giao diện, căn chỉnh các nút Thêm, Sửa, Xóa cho dễ nhìn hơn. |
| 2 | Hồ Sỹ Ngọc Hải | Chức năng tìm kiếm hoạt động tốt nhưng cần thông báo khi không tìm thấy sách. | Bổ sung thông báo khi không có kết quả tìm kiếm phù hợp. |
| 3 | Lê Ngọc Khôi | Chức năng thêm và sửa sách sử dụng được, nhưng cần kiểm tra dữ liệu nhập vào để tránh bỏ trống thông tin. | Bổ sung kiểm tra dữ liệu đầu vào, yêu cầu nhập đầy đủ các thông tin cần thiết. |
