
const mongoose = require('mongoose');
const {
  Task,
  PRIORITIES,
  STATUSES
} = require('../models/taskModel');

// Tạo lỗi HTTP
function createError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

// Kiểm tra dữ liệu công việc
function validateTask(body, isUpdate = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError(400, 'Dữ liệu gửi lên không hợp lệ.');
  }

  const allowedFields = [
    'title',
    'description',
    'dueDate',
    'priority',
    'status'
  ];

  const payload = {};

  const hasField = allowedFields.some(
    field => body[field] !== undefined
  );

  if (isUpdate && !hasField) {
    throw createError(400, 'Vui lòng nhập thông tin cần cập nhật.');
  }

  // Tiêu đề
  if (!isUpdate || body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      throw createError(400, 'Tiêu đề không được để trống.');
    }

    payload.title = body.title.trim();
  }

  // Nội dung
  if (body.description !== undefined) {
    if (typeof body.description !== 'string') {
      throw createError(400, 'Nội dung phải là chuỗi ký tự.');
    }

    payload.description = body.description.trim();
  }

  // Thời hạn
  if (!isUpdate || body.dueDate !== undefined) {
    if (!body.dueDate) {
      throw createError(400, 'Vui lòng nhập thời hạn.');
    }

    const date = new Date(body.dueDate);

    if (Number.isNaN(date.getTime())) {
      throw createError(400, 'Thời hạn không hợp lệ.');
    }

    payload.dueDate = date;
  }

  // Mức độ ưu tiên
  if (body.priority !== undefined) {
    if (!PRIORITIES.includes(body.priority)) {
      throw createError(
        400,
        `Mức độ ưu tiên phải là: ${PRIORITIES.join(', ')}`
      );
    }

    payload.priority = body.priority;
  }

  // Trạng thái
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      throw createError(
        400,
        `Trạng thái phải là: ${STATUSES.join(', ')}`
      );
    }

    payload.status = body.status;
  }

  return payload;
}

// Kiểm tra ID MongoDB
function validateId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw createError(400, 'ID công việc không hợp lệ.');
  }
}

// 1. Lấy danh sách và lọc công việc
exports.getAllTasks = async (req, res, next) => {
  try {
    const { status, priority } = req.query;

    const filter = {};

    if (status) {
      if (!STATUSES.includes(status)) {
        throw createError(400, 'Trạng thái lọc không hợp lệ.');
      }

      filter.status = status;
    }

    if (priority) {
      if (!PRIORITIES.includes(priority)) {
        throw createError(400, 'Mức độ ưu tiên lọc không hợp lệ.');
      }

      filter.priority = priority;
    }

    const tasks = await Task.find(filter)
      .sort({ dueDate: 1, createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });

  } catch (error) {
    next(error);
  }
};

// 2. Xem chi tiết công việc
exports.getTaskById = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const task = await Task.findById(req.params.id).lean();

    if (!task) {
      throw createError(404, 'Không tìm thấy công việc.');
    }

    res.status(200).json({
      success: true,
      data: task
    });

  } catch (error) {
    next(error);
  }
};

// 3. Thêm công việc
exports.createTask = async (req, res, next) => {
  try {
    const payload = validateTask(req.body);

    const task = await Task.create(payload);

    res.status(201).json({
      success: true,
      message: 'Thêm công việc thành công.',
      data: task
    });

  } catch (error) {
    next(error);
  }
};

// 4. Cập nhật công việc
exports.updateTask = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const payload = validateTask(req.body, true);

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: payload },
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      throw createError(404, 'Không tìm thấy công việc cần cập nhật.');
    }

    res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công.',
      data: task
    });

  } catch (error) {
    next(error);
  }
};

// 5. Xóa công việc
exports.deleteTask = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      throw createError(404, 'Không tìm thấy công việc cần xóa.');
    }

    res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công.',
      data: task
    });

  } catch (error) {
    next(error);
  }
};
