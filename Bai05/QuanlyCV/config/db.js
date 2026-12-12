const mongoose = require('mongoose');

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/quanly_congviec';

// Lưu cache kết nối để tương thích cả Localhost lẫn Serverless (Vercel)
let cachedConn = null;
let cachedPromise = null;

async function connectDB() {
  if (cachedConn && mongoose.connection.readyState === 1) {
    return cachedConn;
  }

  const uri = process.env.MONGODB_URI || DEFAULT_URI;

  if (!cachedPromise) {
    cachedPromise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    }).then((conn) => {
      cachedConn = conn;
      console.log(`Đã kết nối MongoDB thành công (${mongoose.connection.name})`);
      return conn;
    }).catch((err) => {
      cachedPromise = null;
      throw err;
    });
  }

  return cachedPromise;
}

module.exports = connectDB;
