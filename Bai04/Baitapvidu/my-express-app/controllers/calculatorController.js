const express = require('express');
const router = express.Router();
const calculatorModel = require('../models/calculatorModel');

// Route GET /calculator -> hiển thị giao diện máy tính
router.get('/', (req, res) => {
  res.render('calculator');
});

// Route POST /calculator/calculate -> nhận dữ liệu từ form và trả về kết quả
router.post('/calculate', (req, res, next) => {
  const { num1, num2, operation } = req.body;
  const result = calculatorModel.calculate(num1, num2, operation);

  if (Number.isNaN(result)) {
    const err = new Error('Invalid input (Không thể chia cho 0 hoặc dữ liệu không hợp lệ)');
    err.status = 400;
    return next(err);
  }

  res.render('calculator', { result, num1, num2, operation });
});

module.exports = router;
