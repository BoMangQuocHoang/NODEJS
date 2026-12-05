# BÀI 02: XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM XE GẮN MÁY HONDA

---

## PHẦN 1: XÂY DỰNG VÀ CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1.1. Mục tiêu bài tập

- Khởi tạo dự án Node.js và cài đặt **Express Framework**.
- Xây dựng mảng dữ liệu **12 mẫu xe gắn máy Honda** (`data/products.js`) gồm đầy đủ các thuộc tính: mã xe (`id`), tên xe (`name`), giá bán (`price`), danh mục (`category`), đường dẫn hình ảnh (`image`), cùng thông số động cơ, mức tiêu thụ nhiên liệu, màu sắc và mô tả.
- Chèn hình ảnh sản phẩm thực tế tương ứng cho từng mẫu xe (`public/images/products/HD01.png` – `HD12.png`) và hiển thị trực quan trên cả trang danh sách lẫn trang chi tiết.
- Xây dựng các tuyến đường (Routes) theo đúng yêu cầu:
  - `/products` — Hiển thị danh sách toàn bộ xe gắn máy Honda (đồng thời chuyển hướng `/` sang `/products`).
  - `/products/:id` — Xem thông tin chi tiết và hình ảnh lớn của một mẫu xe theo mã (`HD01` – `HD12`).
  - `/search?name=...` — Tìm kiếm xe theo tên (không phân biệt hoa/thường).
  - `/filter?maxPrice=...` — Lọc các mẫu xe có giá nhỏ hơn hoặc bằng `maxPrice` (sắp xếp theo giá tăng dần).
- Xử lý đầy đủ các trường hợp **không tìm thấy sản phẩm** (mã `:id` không tồn tại, từ khóa tìm kiếm không khớp, hoặc mức giá lọc không có xe phù hợp) và đường dẫn sai (**HTTP 404**).

---

### 1.2. Cấu trúc thư mục dự án

```text
Bt02/
├── data/
│   └── products.js             # Dữ liệu 12 mẫu xe gắn máy Honda kèm đường dẫn ảnh
├── public/
│   ├── images/
│   │   └── products/           # Ảnh sản phẩm từng mẫu xe (HD01.png -> HD12.png)
│   └── style.css               # CSS giao diện thẻ sản phẩm, hình ảnh, tìm kiếm, lọc và chi tiết
├── images/                     # Ảnh chụp màn hình báo cáo kết quả
│   ├── products.png            # Ảnh danh sách 12 mẫu xe tại /products
│   ├── detail.png              # Ảnh chi tiết xe tại /products/HD07
│   ├── search.png              # Ảnh tìm kiếm tại /search?name=Wave
│   ├── filter.png              # Ảnh lọc giá tại /filter?maxPrice=35000000
│   ├── not_found.png           # Ảnh báo lỗi 404 khi mã xe không tồn tại (/products/HD99)
│   └── search_not_found.png    # Ảnh thông báo khi tìm kiếm không có sản phẩm (/search?name=Yamaha)
├── app.js                      # Mã nguồn Express Server và các Route tra cứu
├── package.json                # Khai báo thông tin dự án, script start và dependencies
├── package-lock.json           # Khóa phiên bản thư viện cài đặt
├── .gitignore                  # Loại trừ node_modules/ khi đẩy lên GitHub
└── README.md                   # Tài liệu mô tả lệnh chạy, ảnh kết quả và triển khai hosting
```

---

### 1.3. Danh sách dữ liệu 12 mẫu xe gắn máy Honda (`data/products.js`)

| Mã xe | Tên mẫu xe | Danh mục | Giá bán đề xuất (VNĐ) | Tệp ảnh sản phẩm |
| :--- | :--- | :--- | ---: | :--- |
| `HD01` | Honda Wave Alpha 110cc | Xe số | 18.190.000 ₫ | `public/images/products/HD01.png` |
| `HD02` | Honda Blade 110cc | Xe số | 19.250.000 ₫ | `public/images/products/HD02.png` |
| `HD03` | Honda Wave RSX FI 110cc | Xe số | 22.440.000 ₫ | `public/images/products/HD03.png` |
| `HD04` | Honda Future 125 FI | Xe số | 31.090.000 ₫ | `public/images/products/HD04.png` |
| `HD05` | Honda Vision 110cc | Xe tay ga | 31.690.000 ₫ | `public/images/products/HD05.jpg` |
| `HD06` | Honda LEAD 125 FI | Xe tay ga | 40.290.000 ₫ | `public/images/products/HD06.png` |
| `HD07` | Honda Air Blade 125 | Xe tay ga | 42.790.000 ₫ | `public/images/products/HD07.png` |
| `HD08` | Honda Vario 125 | Xe tay ga | 41.910.000 ₫ | `public/images/products/HD08.png` |
| `HD09` | Honda Vario 160 | Xe tay ga | 52.490.000 ₫ | `public/images/products/HD09.png` |
| `HD10` | Honda SH Mode 125cc | Xe tay ga | 58.190.000 ₫ | `public/images/products/HD10.png` |
| `HD11` | Honda SH 160i | Xe tay ga | 93.990.000 ₫ | `public/images/products/HD11.png` |
| `HD12` | Honda Winner X 150cc | Xe côn tay | 46.160.000 ₫ | `public/images/products/HD12.png` |

---

### 1.4. Các lệnh thực hiện trên máy cá nhân

**Bước 1:** Di chuyển vào thư mục `Bai04/Bt02`:

```bash
cd Bai04/Bt02
```

**Bước 2:** Khởi tạo dự án Node.js và cài đặt Express:

```bash
npm init -y
npm install express
```

**Bước 3:** Chạy chương trình:

```bash
node app.js
```

*(Hoặc dùng `npm start`)*

Terminal hiển thị:

```text
Website tra cứu xe gắn máy Honda đang chạy tại http://localhost:3000/products
```

**Bước 4:** Các đường dẫn kiểm tra trên trình duyệt:

- Danh sách toàn bộ sản phẩm: `http://localhost:3000/products`
- Chi tiết sản phẩm (ví dụ `HD07`): `http://localhost:3000/products/HD07`
- Tìm kiếm theo tên (ví dụ `Wave`): `http://localhost:3000/search?name=Wave`
- Lọc sản phẩm theo giá tối đa (ví dụ `≤ 35.000.000`): `http://localhost:3000/filter?maxPrice=35000000`
- Kiểm tra không tìm thấy sản phẩm:
  - Mã không tồn tại: `http://localhost:3000/products/HD99`
  - Tên không có kết quả: `http://localhost:3000/search?name=Yamaha`
  - Giá lọc quá thấp: `http://localhost:3000/filter?maxPrice=5000000`

---

### 1.5. Hình ảnh kết quả chạy trên máy cá nhân (Localhost)

#### 1. Danh sách sản phẩm xe gắn máy Honda (`/products`)
![Danh sách sản phẩm](images/products.png)

#### 2. Chi tiết sản phẩm (`/products/HD07`)
![Chi tiết Honda Air Blade 125](images/detail.png)

#### 3. Tìm kiếm sản phẩm theo tên (`/search?name=Wave`)
![Tìm kiếm theo tên](images/search.png)

#### 4. Lọc sản phẩm theo giá tối đa (`/filter?maxPrice=35000000`)
![Lọc sản phẩm theo giá](images/filter.png)

#### 5. Xử lý khi mã sản phẩm không tồn tại (`/products/HD99` - HTTP 404)
![Không tìm thấy mã xe](images/not_found.png)

#### 6. Xử lý khi tìm kiếm không có kết quả (`/search?name=Yamaha` - HTTP 404)
![Tìm kiếm không có kết quả](images/search_not_found.png)

---

## PHẦN 2: TRIỂN KHAI ỨNG DỤNG LÊN FREE HOST (VERCEL)

### 2.1. Lựa chọn dịch vụ triển khai: **Vercel (`vercel.com`)**

- **Gói sử dụng:** **Hobby Plan** (Miễn phí hoàn toàn, **không yêu cầu thẻ ngân hàng** khi đăng ký và triển khai).
- **Tính tương thích:** Tệp `app.js` đã cấu hình sẵn `process.env.PORT || 3000`, xuất `module.exports = app`, phục vụ tài nguyên tĩnh (`public/style.css` và `public/images/products/*`) qua `express.static`, và khai báo `"start": "node app.js"` trong `package.json`, giúp Vercel tự động nhận diện Express Framework và phục vụ đầy đủ giao diện lẫn hình ảnh sản phẩm.

---

### 2.2. Các bước triển khai từ GitHub lên Vercel

1. **Bước 1 — Đẩy mã nguồn lên GitHub:**
   - Đẩy thư mục `Bai04/Bt02` (bao gồm `app.js`, `data/products.js`, `public/`, `package.json`, `package-lock.json`, `.gitignore`, `images/`, `README.md`) lên repository **`NodeJS`** trên GitHub.

2. **Bước 2 — Tạo Project mới trên Vercel:**
   - Truy cập [https://vercel.com](https://vercel.com) và đăng nhập bằng tài khoản **GitHub** (gói **Hobby**).
   - Tại Dashboard, chọn **Add New...** -> **Project**.
   - Chọn repository **`NodeJS`** và bấm **Import**.

3. **Bước 3 — Cấu hình Root Directory:**
   - Tại mục **Root Directory**, nhấn **Edit** và chọn **`Bai04/Bt02`**.
   - Giữ nguyên cấu hình mặc định (Vercel tự động nhận diện Node.js/Express) và nhấn **Deploy**.

4. **Bước 4 — Hoàn tất và kiểm tra đường link:**
   - Chờ Vercel build xong và chuyển sang trạng thái **Ready / Production**.
   - Có thể vào **Settings -> Domains** để đặt tên miền `.vercel.app` gọn đẹp theo ý muốn.

---

### 2.3. Đường link ứng dụng đã triển khai thành công

- **URL trang chủ (Live Production):** `https://<ten-domain-vercel-cua-ban>.vercel.app/products` *(Cập nhật link thực tế sau khi hoàn tất bấm Deploy trên Vercel)*
- **Các đường dẫn kiểm thử sau khi deploy:**
  - Danh sách xe: `https://<ten-domain-vercel-cua-ban>.vercel.app/products`
  - Chi tiết xe: `https://<ten-domain-vercel-cua-ban>.vercel.app/products/HD07`
  - Tìm kiếm theo tên: `https://<ten-domain-vercel-cua-ban>.vercel.app/search?name=Wave`
  - Lọc theo giá: `https://<ten-domain-vercel-cua-ban>.vercel.app/filter?maxPrice=35000000`
  - Kiểm tra không tìm thấy: `https://<ten-domain-vercel-cua-ban>.vercel.app/products/HD99`
