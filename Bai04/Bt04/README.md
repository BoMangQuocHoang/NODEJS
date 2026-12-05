# BÀI 04: XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP VỚI EXPRESS & PUG

---

## PHẦN 1: XÂY DỰNG VÀ CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1.1. Mục tiêu bài tập

- Sử dụng **Template Engine Pug** kết hợp **Express Framework** để xây dựng giao diện ứng dụng tính điểm học tập.
- Tạo biểu mẫu (`form` dùng phương thức **`POST`**) cho phép nhập:
  - Họ và tên sinh viên (`fullName`)
  - Điểm thường xuyên — trọng số **20%** (`regularScore`)
  - Điểm giữa kỳ — trọng số **30%** (`midtermScore`)
  - Điểm cuối kỳ — trọng số **50%** (`finalScore`)
- Tiếp nhận dữ liệu ở route `POST /calculate` thông qua middleware `express.urlencoded({ extended: true })`.
- Tính điểm trung bình theo công thức:
  `ĐTB = (Điểm thường xuyên × 0.2) + (Điểm giữa kỳ × 0.3) + (Điểm cuối kỳ × 0.5)`
- Hiển thị điểm trung bình và **xếp loại học tập** (*Xuất sắc*, *Giỏi*, *Khá*, *Trung bình*, *Yếu*).
- Kiểm tra tính hợp lệ của dữ liệu đầu vào (không để trống họ tên, điểm phải là số từ `0` đến `10`) và chuyển lỗi qua `next(err)` tới **Middleware xử lý lỗi** (`(err, req, res, next)`), phản hồi mã lỗi **HTTP 400** hoặc **HTTP 404**.

---

### 1.2. Cấu trúc thư mục dự án

```text
Bt04/
├── models/
│   └── gradeModel.js       # Logic kiểm tra dữ liệu, tính điểm trọng số 20-30-50 và xếp loại
├── views/
│   └── index.pug           # Template Pug hiển thị form nhập, bảng kết quả và khung báo lỗi
├── public/
│   └── style.css           # CSS định dạng giao diện 2 cột, bảng điểm và huy hiệu xếp loại
├── images/
│   ├── home.png            # Ảnh giao diện nhập điểm ban đầu (GET /)
│   ├── result.png          # Ảnh kết quả tính điểm và xếp loại (POST /calculate hợp lệ)
│   └── error.png           # Ảnh Middleware xử lý lỗi khi nhập điểm không hợp lệ (HTTP 400)
├── app.js                  # Express Server, cấu hình Pug, route GET/POST và Error Middleware
├── package.json            # Khai báo thông tin dự án, script start và dependencies (express, pug)
├── package-lock.json       # Khóa phiên bản thư viện cài đặt
├── .gitignore              # Loại trừ node_modules/ khi đẩy lên GitHub
└── README.md               # Tài liệu mô tả lệnh chạy, ảnh kết quả và cập nhật qua GitHub
```

---

### 1.3. Các lệnh thực hiện trên máy cá nhân

**Bước 1:** Di chuyển vào thư mục `Bai04/Bt04`:

```bash
cd Bai04/Bt04
```

**Bước 2:** Khởi tạo dự án Node.js và cài đặt Express cùng Pug:

```bash
npm init -y
npm install express pug
```

**Bước 3:** Chạy chương trình:

```bash
node app.js
```

*(Hoặc dùng `npm start`)*

Terminal hiển thị:

```text
Ứng dụng tính điểm học tập đang chạy tại http://localhost:3000
```

**Bước 4:** Kiểm thử trên trình duyệt tại `http://localhost:3000`:

- **Trường hợp hợp lệ:** Nhập họ tên `Bo Mang Quốc Hoàng`, Điểm thường xuyên `8`, Giữa kỳ `8.5`, Cuối kỳ `9` -> Nhấn **Tính điểm & Xếp loại** -> Kết quả trả về điểm trung bình **8.65** và xếp loại **Giỏi** (`HTTP 200`).
- **Trường hợp dữ liệu không hợp lệ (kiểm tra Error Middleware):** Bỏ trống họ tên, nhập chữ cái, hoặc nhập điểm ngoài khoảng `0 – 10` (ví dụ `12`) -> Error Handling Middleware bắt lỗi và trả về **HTTP 400** với thông báo chi tiết.

---

### 1.4. Hình ảnh kết quả chạy trên máy cá nhân (Localhost)

#### 1. Giao diện biểu mẫu nhập điểm và bảng quy đổi (`GET /`)
![Giao diện nhập điểm](images/home.png)

#### 2. Kết quả tính điểm trung bình trọng số 20% - 30% - 50% và xếp loại (`POST /calculate`)
![Kết quả tính điểm và xếp loại](images/result.png)

#### 3. Middleware xử lý lỗi khi nhập giá trị không hợp lệ (`HTTP 400`)
![Middleware xử lý lỗi](images/error.png)

---

## PHẦN 2: TRIỂN KHAI TRÊN FREE HOST (VERCEL) & CẬP NHẬT QUA GITHUB

### 2.1. Triển khai ứng dụng ban đầu lên Vercel

1. Đẩy thư mục `Bai04/Bt04` lên repository **`NodeJS`** trên GitHub.
2. Đăng nhập [https://vercel.com](https://vercel.com) bằng tài khoản **GitHub** (gói **Hobby** miễn phí, không cần thẻ ngân hàng).
3. Chọn **Add New... -> Project** -> Import repo **`NodeJS`**.
4. Tại **Root Directory**, nhấn **Edit** và chọn **`Bai04/Bt04`**.
5. Nhấn **Deploy** và chờ bản build hoàn tất (trạng thái **Ready**).

---

### 2.2. Thực hiện cập nhật ứng dụng trên hosting thông qua GitHub (Auto-Deploy)

Sau khi triển khai thành công lần đầu, để đáp ứng yêu cầu **cập nhật ứng dụng trên hosting thông qua việc cập nhật mã nguồn GitHub**, thực hiện các bước sau:

1. **Chỉnh sửa mã nguồn tại máy cá nhân:** Ví dụ cập nhật ghi chú phiên bản hoặc bổ sung thông tin sinh viên trong tệp `views/index.pug` hoặc chỉnh màu giao diện trong `public/style.css`.
2. **Đẩy bản cập nhật mới lên GitHub:**
   ```bash
   git add Bai04/Bt04
   git commit -m "Cap nhat giao dien ung dung tinh diem Bt04"
   git push origin main
   ```
3. **Kiểm tra quá trình tự động triển khai (Auto-Deploy) trên Vercel:**
   - Truy cập **Vercel Dashboard -> Project `bt04` -> Deployments**.
   - Ngay sau khi `git push`, Vercel tự động nhận webhook từ GitHub, tạo một bản Deploy mới với đúng commit message `"Cap nhat giao dien ung dung tinh diem Bt04"`, tự chạy `npm install` và đưa phiên bản mới lên **Production**.
   - Truy cập lại đường link ứng dụng trên trình duyệt để xác nhận thay đổi đã được áp dụng thành công.

*(Chụp ảnh màn hình danh sách Deployments trên Vercel hiển thị 2 lần deploy liên tiếp từ GitHub lưu vào `images/vercel_redeploy.png` nếu muốn bổ sung minh chứng).*

---

### 2.3. Đường link ứng dụng đã triển khai thành công

- **URL ứng dụng (Live Production):** `https://<ten-domain-vercel-cua-ban>.vercel.app/` *(Cập nhật link thực tế sau khi hoàn tất Deploy và Push cập nhật trên Vercel)*
- **Các đường dẫn kiểm thử sau khi deploy:**
  - Trang nhập điểm & tính toán (`GET /` & `POST /calculate`): `https://<ten-domain-vercel-cua-ban>.vercel.app/`
  - Kiểm tra đường dẫn không tồn tại (`404`): `https://<ten-domain-vercel-cua-ban>.vercel.app/khong-ton-tai`
