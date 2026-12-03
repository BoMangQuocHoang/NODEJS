const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware phân tích dữ liệu form gửi lên qua phương thức POST
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware phục vụ các tệp tĩnh (CSS, hình ảnh...) từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình Template Engine là Pug và đường dẫn thư mục views
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Route mặc định chuyển hướng về trang máy tính /calculator
app.get('/', (req, res) => {
  res.redirect('/calculator');
});

// Đăng ký Controller xử lý các route bắt đầu bằng /calculator
const calculatorController = require('./controllers/calculatorController');
app.use('/calculator', calculatorController);

// Middleware xử lý lỗi (đặt sau các route để bắt lỗi chuyển từ next(err))
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).send(err.message || 'Something broke!');
});

// Khởi động máy chủ Express tại cổng 3000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}/calculator`);
});
