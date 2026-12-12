require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const { Task } = require('./models/taskModel');

const sampleTasks = [
  {
    title: 'Hoàn thành bài tập RESTful API Node.js',
    description: 'Xây dựng đầy đủ CRUD, lọc theo status/priority và kiểm thử bằng Postman.',
    dueDate: '2026-12-15T17:00:00.000Z',
    priority: 'high',
    status: 'in-progress'
  },
  {
    title: 'Ôn tập kiến thức MongoDB Aggregation',
    description: 'Xem lại cách dùng $match, $group, $lookup và tối ưu truy vấn.',
    dueDate: '2026-12-14T20:00:00.000Z',
    priority: 'medium',
    status: 'completed'
  },
  {
    title: 'Cấu hình biến môi trường trên Vercel',
    description: 'Thêm MONGODB_URI từ MongoDB Atlas vào Project Settings -> Environment Variables.',
    dueDate: '2026-12-16T10:00:00.000Z',
    priority: 'high',
    status: 'pending'
  },
  {
    title: 'Dọn dẹp thư mục và cập nhật README.md',
    description: 'Bổ sung ảnh chụp kiểm thử Postman và đường link deploy lên GitHub.',
    dueDate: '2026-12-18T18:00:00.000Z',
    priority: 'low',
    status: 'completed'
  },
  {
    title: 'Chuẩn bị bài thuyết trình nhóm Node.js',
    description: 'Tổng hợp slide mô hình MVC và kiến trúc REST API.',
    dueDate: '2026-12-20T09:00:00.000Z',
    priority: 'high',
    status: 'completed'
  },
  {
    title: 'Tập thể dục buổi chiều',
    description: 'Chạy bộ 30 phút để giữ sức khỏe và tinh thần thoải mái.',
    dueDate: '2026-12-13T17:30:00.000Z',
    priority: 'low',
    status: 'pending'
  }
];

async function runSeed() {
  try {
    await connectDB();
    await Task.deleteMany({});
    const inserted = await Task.insertMany(sampleTasks);
    console.log(`Đã khởi tạo thành công ${inserted.length} công việc mẫu vào MongoDB!`);
  } catch (err) {
    console.error('Lỗi seed dữ liệu:', err.message);
  } finally {
    await mongoose.connection.close();
  }
}

runSeed();
