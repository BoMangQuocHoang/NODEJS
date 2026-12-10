const bookModel = require('../models/bookModel');

const FLASH_MESSAGES = {
  created: 'Đã thêm sách mới vào thư viện thành công.',
  updated: 'Đã cập nhật thông tin sách thành công.',
  deleted: 'Đã xóa sách khỏi thư viện thành công.'
};

// GET /books -> Hiển thị danh sách + tìm kiếm + lọc theo thể loại
exports.listBooks = (req, res) => {
  const q = req.query.q || '';
  const category = req.query.category || '';
  const msgKey = req.query.msg || '';

  const books = bookModel.getAll({ q, category });
  const categories = bookModel.getCategories();
  const stats = bookModel.getStats();

  res.render('books/index', {
    title: 'Danh sách sách thư viện',
    books,
    categories,
    stats,
    filters: { q, category },
    flashMessage: FLASH_MESSAGES[msgKey] || ''
  });
};

// GET /books/add -> Hiển thị form thêm sách
exports.showAddForm = (req, res) => {
  res.render('books/form', {
    title: 'Thêm sách mới',
    mode: 'add',
    book: {},
    categories: bookModel.getCategories(),
    error: null
  });
};

// POST /books/add -> Kiểm tra hợp lệ và thêm sách mới
exports.createBook = (req, res, next) => {
  try {
    bookModel.create(req.body);
    res.redirect('/books?msg=created');
  } catch (err) {
    err.view = 'books/form';
    err.viewData = {
      title: 'Thêm sách mới',
      mode: 'add',
      book: req.body,
      categories: bookModel.getCategories()
    };
    next(err);
  }
};

// GET /books/:id -> Xem chi tiết một quyển sách
exports.showDetail = (req, res, next) => {
  const book = bookModel.getById(req.params.id);
  if (!book) {
    const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.id}".`);
    err.status = 404;
    return next(err);
  }

  const msgKey = req.query.msg || '';
  res.render('books/detail', {
    title: book.title,
    book,
    flashMessage: FLASH_MESSAGES[msgKey] || ''
  });
};

// GET /books/:id/edit -> Hiển thị form chỉnh sửa thông tin sách
exports.showEditForm = (req, res, next) => {
  const book = bookModel.getById(req.params.id);
  if (!book) {
    const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.id}" để chỉnh sửa.`);
    err.status = 404;
    return next(err);
  }

  res.render('books/form', {
    title: `Chỉnh sửa: ${book.title}`,
    mode: 'edit',
    book,
    categories: bookModel.getCategories(),
    error: null
  });
};

// POST /books/:id/edit -> Kiểm tra hợp lệ và cập nhật sách
exports.updateBook = (req, res, next) => {
  try {
    const updated = bookModel.update(req.params.id, req.body);
    res.redirect(`/books/${encodeURIComponent(updated.id)}?msg=updated`);
  } catch (err) {
    if (err.status === 400) {
      err.view = 'books/form';
      err.viewData = {
        title: `Chỉnh sửa sách (${req.params.id})`,
        mode: 'edit',
        book: { ...req.body, id: req.params.id },
        categories: bookModel.getCategories()
      };
    }
    next(err);
  }
};

// POST /books/:id/delete -> Xóa sách khỏi danh sách
exports.deleteBook = (req, res, next) => {
  try {
    bookModel.remove(req.params.id);
    res.redirect('/books?msg=deleted');
  } catch (err) {
    next(err);
  }
};
