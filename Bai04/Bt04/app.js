const express = require('express');
const path = require('path');
const { calculateGrade } = require('./models/gradeModel');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Template Engine Pug và thư mục tĩnh public
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware phân tích dữ liệu form gửi bằng phương thức POST
app.use(express.urlencoded({ extended: true }));

// Route GET / -> Hiển thị biểu mẫu nhập điểm
app.get('/', (req, res) => {
  res.render('index', { formData: {}, result: null, error: null });
});

// Route POST /calculate -> Tiếp nhận dữ liệu, kiểm tra, tính điểm & xếp loại
app.post('/calculate', (req, res, next) => {
  try {
    const result = calculateGrade(req.body);
    res.status(200).render('index', {
      formData: req.body,
      result,
      error: null
    });
  } catch (err) {
    // Chuyển lỗi kiểm tra đầu vào sang Error Handling Middleware
    next(err);
  }
});

// Middleware xử lý đường dẫn không tồn tại (404)
app.use((req, res, next) => {
  const err = new Error(`Đường dẫn "${req.originalUrl}" không tồn tại.`);
  err.status = 404;
  next(err);
});

// Middleware xử lý lỗi tập trung (Error Handling Middleware)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  console.error(`[ERROR ${status}] ${req.method} ${req.originalUrl} -> ${err.message}`);

  res.status(status).render('index', {
    formData: req.body || {},
    result: null,
    error: err.message || 'Đã xảy ra lỗi hệ thống.',
    errorStatus: status
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Ứng dụng tính điểm học tập đang chạy tại http://localhost:${PORT}`);
  });
}

module.exports = app;
