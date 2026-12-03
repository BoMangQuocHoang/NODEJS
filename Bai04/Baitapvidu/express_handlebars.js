const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');
const app = express();

// Thiết lập template engine Handlebars
app.engine('handlebars', exphbs.engine({
  // Không dùng thư mục layouts
  layoutsDir: path.join(__dirname, 'views/nonexistent_layouts'),
  defaultLayout: false
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Xử lý yêu cầu GET đến đường dẫn '/'
app.get('/', (req, res) => {
  const name = 'John Doe';
  res.render('index', { name });
});

// Khởi động server và lắng nghe yêu cầu tại cổng 3000
app.listen(3000, () => {
  console.log('Server đang chạy tại cổng 3000');
});
