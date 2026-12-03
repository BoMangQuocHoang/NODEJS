const express = require('express');
const app = express();

// Định nghĩa route cho đường dẫn gốc
app.get('/', (req, res) => {
  res.send('Trang chủ');
});

// Định nghĩa route cho đường dẫn '/about'
app.get('/about', (req, res) => {
  res.send('Trang giới thiệu');
});

// Định nghĩa route cho đường dẫn '/users' với tham số query
app.get('/users', (req, res) => {
  const { name } = req.query;
  res.send(`Xin chào, ${name || 'bạn'}`);
});

// Định nghĩa route mặc định khi không tìm thấy route phù hợp
app.use((req, res) => {
  res.status(404).send('Không tìm thấy trang');
});

// Khởi động server và lắng nghe yêu cầu tại cổng 3000
app.listen(3000, () => {
  console.log('Server đang chạy tại cổng 3000');
});
