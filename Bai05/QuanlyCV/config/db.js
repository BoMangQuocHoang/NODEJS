
const mongoose = require('mongoose');

// Lưu cache kết nối để Vercel không tạo kết nối mới liên tục
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null
  };
}

async function connectDB() {
  // Nếu đã kết nối thì sử dụng lại
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  // Lấy MongoDB Atlas trên Vercel
  // Chỉ sử dụng Localhost khi chạy môi trường Development
  const uri = process.env.MONGODB_URI ||
    (process.env.NODE_ENV !== 'production'
      ? 'mongodb://127.0.0.1:27017/quanly_congviec'
      : null);

  if (!uri) {
    throw new Error('Thiếu biến môi trường MONGODB_URI trên Vercel');
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
  serverSelectionTimeoutMS: 10000,
  maxPoolSize: 10,
  bufferCommands: false
});
  }

  try {
    cached.conn = await cached.promise;

    console.log(
      'MongoDB đã kết nối:',
      mongoose.connection.name
    );

    return cached.conn;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;

    console.error('MongoDB connection error:', error.message);

    throw error;
  }
}

module.exports = connectDB;
