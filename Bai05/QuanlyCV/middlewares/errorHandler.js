
function notFoundHandler(req, res, next) {
  const err = new Error(
    `Đường dẫn "${req.method} ${req.originalUrl}" không tồn tại.`
  );

  err.status = 404;
  next(err);
}

function errorHandler(err, req, res, next) {
  // JSON gửi lên sai cú pháp
  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    'body' in err
  ) {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu JSON trong phần body không đúng cú pháp.'
    });
  }

  // Dữ liệu Mongoose không hợp lệ
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map(
      item => item.message
    );

    return res.status(400).json({
      success: false,
      message: details[0] || 'Dữ liệu đầu vào không hợp lệ.',
      errors: details
    });
  }

  // ID hoặc dữ liệu không đúng kiểu
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Giá trị "${err.value}" không đúng định dạng trường ${err.path}.`
    });
  }

  // Dữ liệu bị trùng trong MongoDB
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Dữ liệu đã tồn tại, vui lòng kiểm tra lại.'
    });
  }

  // Xác định mã HTTP hợp lệ
  const status =
    Number.isInteger(err.status) &&
    err.status >= 400 &&
    err.status <= 599
      ? err.status
      : 500;

  console.error(
    `[API ERROR ${status}] ${req.method} ${req.originalUrl} -> ${err.message}`
  );

  return res.status(status).json({
    success: false,
    message:
      status === 500
        ? 'Lỗi máy chủ nội bộ (Internal Server Error).'
        : err.message,
    ...(err.errors ? { errors: err.errors } : {})
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
