const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// Route danh sách & tìm kiếm sách
router.get('/', bookController.listBooks);

// Route thêm sách mới (đặt trước /:id để tránh xung đột tham số)
router.get('/add', bookController.showAddForm);
router.post('/add', bookController.createBook);

// Route xem chi tiết, sửa và xóa sách theo mã :id
router.get('/:id', bookController.showDetail);
router.get('/:id/edit', bookController.showEditForm);
router.post('/:id/edit', bookController.updateBook);
router.post('/:id/delete', bookController.deleteBook);

module.exports = router;
