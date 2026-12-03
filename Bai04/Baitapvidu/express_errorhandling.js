const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

// Trang giao diện
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head><meta charset="UTF-8"><title>Error Handling</title></head>
    <body>
      <form action="/divide" method="post">
        <label for="dividend">Dividend:</label>
        <input type="number" id="dividend" name="dividend" required>
        <br>
        <label for="divisor">Divisor:</label>
        <input type="number" id="divisor" name="divisor" required>
        <br>
        <input type="submit" value="Submit">
      </form>
    </body>
    </html>
  `);
});

// Xử lý yêu cầu POST
app.post('/divide', (req, res) => {
  const dividend = parseFloat(req.body.dividend);
  const divisor = parseFloat(req.body.divisor);

  if (isNaN(dividend) || isNaN(divisor) || divisor === 0) {
    // Xử lý lỗi
    res.status(400).send('Invalid input');
    return;
  }

  const result = dividend / divisor;
  res.send(`Result: ${result}`);
});

app.listen(3000, () => {
  console.log('Server đang chạy tại cổng 3000');
});
