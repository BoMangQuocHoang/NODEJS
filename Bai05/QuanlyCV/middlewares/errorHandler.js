function notFoundHandler(req, res, next) {
  const err = new Error(`Đường dẫn "${req.method} ${req.originalUrl}" không tồn tại.`);
  err.status = 404;
  next(err);
}

function errorHandler(err, req, res, next) {
  // Bắt lỗi cú pháp JSON gửi lên từ body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu JSON trong phần body không đúng cú pháp.'
    });
  }

  // Bắt lỗi Mongoose ValidationError / CastError
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: details[0] || 'Dữ liệu đầu vào không hợp lệ.',
      errors: details
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Giá trị "${err.value}" không đúng định dạng trường ${err.path}.`
    });
  }

  const status = err.status || 500;
  console.error(`[API ERROR ${status}] ${req.method} ${req.originalUrl} -> ${err.message}`);

  return res.status(status).json({
    success: false,
    message: status === 500 ? 'Lỗi máy chủ nội bộ (Internal Server Error).' : err.message,
    ...(err.errors ? { errors: err.errors } : {})
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
