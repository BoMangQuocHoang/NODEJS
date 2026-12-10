const express = require('express');
const path = require('path');

const requestLogger = require('./middlewares/logger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Template Engine Pug và tài nguyên tĩnh public
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Bỏ qua yêu cầu favicon mặc định của trình duyệt để giữ Server Logs sạch
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Middleware phân tích dữ liệu form POST và ghi nhật ký truy cập
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Chuyển hướng trang gốc về danh sách sách thư viện
app.get('/', (req, res) => {
  res.redirect('/books');
});

// Gắn Routes quản lý sách theo mô hình MVC
app.use('/books', bookRoutes);

// Middleware xử lý đường dẫn không tồn tại (404) và lỗi tập trung
app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Website quản lý thư viện đang chạy tại http://localhost:${PORT}/books`);
  });
}

module.exports = app;
