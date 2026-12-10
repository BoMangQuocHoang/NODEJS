/**
 * Middleware xử lý đường dẫn không tồn tại (404) và lỗi tập trung (400 / 404 / 500)
 */
function notFoundHandler(req, res, next) {
  const err = new Error(`Đường dẫn "${req.originalUrl}" không tồn tại trong hệ thống thư viện.`);
  err.status = 404;
  next(err);
}

function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  console.error(`[ERROR ${status}] ${req.method} ${req.originalUrl} -> ${err.message}`);

  // Nếu lỗi phát sinh từ form thêm/sửa sách, hiển thị lại biểu mẫu kèm thông báo lỗi
  if (err.view) {
    return res.status(status).render(err.view, {
      ...err.viewData,
      error: err.message
    });
  }

  return res.status(status).render('error', {
    title: `Lỗi ${status}`,
    status,
    message: err.message || 'Đã xảy ra lỗi không mong muốn trên máy chủ.'
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
