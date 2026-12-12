require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Bỏ qua favicon.ico để log sạch sẽ
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Middleware ghi log mọi API request
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> HTTP ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

// Trang chủ hiển thị giao diện Web Quản lý Công việc kết nối trực tiếp RESTful API & MongoDB
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Endpoint JSON giới thiệu cấu trúc RESTful API
// Trang chủ
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// JSON giới thiệu API
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RESTful API Quản lý Công việc Cá nhân (QuanlyCV)',
    endpoints: {
      listAndFilter: 'GET /api/tasks (?status=completed&priority=high)',
      detail: 'GET /api/tasks/:id',
      create: 'POST /api/tasks',
      update: 'PUT /api/tasks/:id',
      remove: 'DELETE /api/tasks/:id'
    }
  });
});

// Tài liệu API
app.get('/docs', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'docs.html'));
});

// Đảm bảo kết nối MongoDB sẵn sàng trước khi xử lý /api/tasks (quan trọng cho Serverless Vercel)
app.use('/api/tasks', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    err.status = 500;
    next(err);
  }
}, taskRoutes);

// Xử lý 404 và lỗi tập trung
app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Web & RESTful API Quản lý công việc đang chạy tại http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Không thể kết nối MongoDB:', err.message);
      process.exit(1);
    });
}

module.exports = app;
