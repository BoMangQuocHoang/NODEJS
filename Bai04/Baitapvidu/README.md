# BÀI 4 - BÀI TẬP VÍ DỤ: XÂY DỰNG WEB VỚI NỀN TẢNG EXPRESS (EXPRESS FRAMEWORK)

## 1. Mục tiêu bài thực hành

Thực hành toàn bộ các ví dụ và dự án mẫu trong **Bài 4: Xây dựng web với nền tảng Express**, bao gồm:
1. **Ví dụ 1 (`app.js`)**: Tạo ứng dụng Express đầu tiên (`Hello, Express!`).
2. **Ví dụ 2 (`express_route.js`)**: Định nghĩa và xử lý các **Route** (`/`, `/about`, `/users?name=...`, và route `404`).
3. **Ví dụ 3 (`express_middleware.js`)**: Viết và đăng ký **Middleware** ghi log yêu cầu HTTP với `app.use()` và `next()`.
4. **Ví dụ 4 (`express_pug.js`, `express_handlebars.js`)**: Sử dụng **Template Engine** (**Pug** và **Handlebars**) để kết xuất trang HTML động từ thư mục `views/`.
5. **Ví dụ 5 (`express_errorhandling.js`)**: Xử lý biểu mẫu `POST` với `body-parser` và bắt lỗi đầu vào (**Error Handling**, ví dụ chia cho `0`).
6. **Ví dụ 6 (`my-express-app/`)**: Xây dựng dự án **Calculator App** hoàn chỉnh kết hợp **Express + mô hình MVC (Model - View - Controller) + Pug + Static CSS + Error Handling**.

---

## 2. Cấu trúc thư mục `Baitapvidu`

```text
Baitapvidu/
├── app.js                       # Ví dụ 1: Ứng dụng Express đầu tiên
├── express_route.js             # Ví dụ 2: Route trong Express
├── express_middleware.js        # Ví dụ 3: Middleware ghi log
├── express_pug.js               # Ví dụ 4a: Template Engine Pug
├── express_handlebars.js        # Ví dụ 4b: Template Engine Handlebars
├── express_errorhandling.js     # Ví dụ 5: Xử lý lỗi (Error Handling)
├── views/
│   ├── index.pug                # Giao diện mẫu Pug
│   └── index.handlebars         # Giao diện mẫu Handlebars
├── my-express-app/              # Ví dụ 6: Dự án MVC Calculator hoàn chỉnh
│   ├── app.js
│   ├── controllers/
│   │   └── calculatorController.js
│   ├── models/
│   │   └── calculatorModel.js
│   ├── public/
│   │   └── styles.css
│   └── views/
│       └── calculator.pug
├── images/                      # Ảnh kết quả chạy các ví dụ
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 3. Các lệnh cài đặt chung

Di chuyển vào thư mục `Baitapvidu`:

```bash
cd Bai04/Baitapvidu
```

Khởi tạo dự án và cài đặt đầy đủ các thư viện cần thiết cho tất cả ví dụ:

```bash
npm init -y
npm install express pug express-handlebars body-parser
```

*(Lưu ý: Mỗi ví dụ đều chạy trên cổng `3000`, hãy nhấn `Ctrl + C` để dừng ví dụ đang chạy trước khi chạy ví dụ tiếp theo).*

---

## 4. Chi tiết các ví dụ, lệnh chạy và hình ảnh kết quả

### Ví dụ 1: Tạo ứng dụng đầu tiên với Express (`app.js`)

**Lệnh thực hiện:**
```bash
node app.js
```

**Kết quả Terminal:**
```text
Server is running on port 3000
```

**Truy cập trình duyệt:** `http://localhost:3000` -> Hiển thị `Hello, Express!`.

![Ví dụ 1 - Hello Express](images/vidu1_hello.png)

---

### Ví dụ 2: Route trong Express (`express_route.js`)

**Lệnh thực hiện:**
```bash
node express_route.js
```

**Các đường dẫn kiểm tra:**
- `http://localhost:3000/` -> `Trang chủ`
- `http://localhost:3000/about` -> `Trang giới thiệu`
- `http://localhost:3000/users?name=Minh` -> `Xin chào, Minh`
- Đường dẫn không tồn tại (vd `/abc`) -> Mã lỗi `404`: `Không tìm thấy trang`

**Hình ảnh kết quả:**

- Trang chủ (`/`):
![Route Trang chủ](images/vidu2_route_home.png)

- Trang giới thiệu (`/about`):
![Route Giới thiệu](images/vidu2_route_about.png)

- Trang người dùng với query parameter (`/users?name=Minh`):
![Route Users](images/vidu2_route_users.png)

---

### Ví dụ 3: Middleware trong Express (`express_middleware.js`)

**Lệnh thực hiện:**
```bash
node express_middleware.js
```

**Hoạt động:**
- Khi truy cập `http://localhost:3000/`, Middleware chạy trước để in log ra Terminal:
  ```text
  Yêu cầu đến địa chỉ: /
  ```
- Sau đó gọi `next()` để chuyển quyền điều khiển sang route chính trả về `Chào mừng đến với ứng dụng Express!`.

![Ví dụ 3 - Middleware](images/vidu3_middleware.png)

---

### Ví dụ 4: Template Engine (Pug & Handlebars)

#### 4a. Sử dụng Pug (`express_pug.js` & `views/index.pug`)

**Lệnh thực hiện:**
```bash
node express_pug.js
```

Truy cập `http://localhost:3000/` -> Kết xuất động `Hello, John Doe!`:

![Ví dụ 4a - Pug](images/vidu4_pug.png)

#### 4b. Sử dụng Handlebars (`express_handlebars.js` & `views/index.handlebars`)

**Lệnh thực hiện:**
```bash
node express_handlebars.js
```

Truy cập `http://localhost:3000/` -> Kết xuất động `Hello, John Doe!`:

![Ví dụ 4b - Handlebars](images/vidu4_handlebars.png)

---

### Ví dụ 5: Xử lý lỗi - Error Handling (`express_errorhandling.js`)

**Lệnh thực hiện:**
```bash
node express_errorhandling.js
```

**Hoạt động:**
- Truy cập `http://localhost:3000/` hiển thị biểu mẫu nhập `Dividend` và `Divisor`.
- Khi nhấn **Submit**, route `POST /divide` thực hiện kiểm tra dữ liệu:
  - Hợp lệ (vd `10 / 2`) -> Trả về `Result: 5`.
  - Không hợp lệ hoặc chia cho `0` (vd `1 / 0`) -> Trả về HTTP `400 Bad Request` với thông báo `Invalid input`.

![Ví dụ 5 - Error Handling](images/vidu5_errorhandling.png)

---

### Ví dụ 6: Dự án ứng dụng Calculator với Express và mô hình MVC (`my-express-app/`)

**Lệnh thực hiện:**
```bash
cd my-express-app
node app.js
```

*(Hoặc từ `Baitapvidu` chạy `node my-express-app/app.js`)*

**Kết quả Terminal:**
```text
Server is running on http://localhost:3000/calculator
```

**Kiểm tra trên trình duyệt (`http://localhost:3000/calculator`):**
- Giao diện máy tính sử dụng template `views/calculator.pug` và tệp tĩnh `public/styles.css`.
- Gửi phép tính qua `POST /calculator/calculate`:
  - `calculatorController.js` nhận dữ liệu và gọi `calculatorModel.calculate(num1, num2, operation)`.
  - Phép tính hợp lệ (cộng, trừ, nhân, chia) -> Hiển thị `Result: <kết quả>`.
  - Chia cho `0` hoặc nhập sai -> Gọi `next(err)` chuyển về Error Handling Middleware trả về HTTP `400`.

![Ví dụ 6 - Giao diện Calculator MVC](images/calculator.png)

---

## 5. Kết quả đạt được

- Thực thi và kiểm chứng thành công toàn bộ **6 ví dụ** trong Bài 4 (từ ứng dụng Express cơ bản, Route, Middleware, Template Engine Pug/Handlebars, Error Handling đến dự án MVC `my-express-app`).
- Nắm vững cách cấu hình `express.Router()`, `express.static()`, `body-parser`, `view engine` và Error Handling Middleware.
- Tổ chức dự án gọn gàng, đầy đủ `package.json`, `package-lock.json`, `.gitignore` và minh họa trực quan.

---

## 6. Kết luận

Qua toàn bộ các ví dụ của Bài 4, em đã hiểu rõ cách xây dựng ứng dụng web phía máy chủ bằng Express Framework theo kiến trúc MVC, tách biệt rõ ràng giữa Model (xử lý logic), View (hiển thị giao diện động) và Controller (điều hướng yêu cầu), đồng thời làm chủ cơ chế Middleware và xử lý lỗi trong Express.js.
