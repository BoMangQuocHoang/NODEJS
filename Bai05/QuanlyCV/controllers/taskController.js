
const mongoose = require('mongoose');

const {
  Task,
  PRIORITIES,
  STATUSES
} = require('../models/taskModel');

// ==========================================
// TẠO LỖI HTTP
// ==========================================
function createError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

// ==========================================
// KIỂM TRA ID MONGODB
// ==========================================
function validateId(id) {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, 'ID công việc không hợp lệ.');
  }
}

// ==========================================
// KIỂM TRA DỮ LIỆU CÔNG VIỆC
// ==========================================
function validateTask(body, isUpdate = false) {
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body)
  ) {
    throw createError(400, 'Dữ liệu gửi lên không hợp lệ.');
  }

  const allowedFields = [
    'title',
    'description',
    'dueDate',
    'priority',
    'status'
  ];

  // Không cho phép gửi các trường ngoài quy định
  const unknownFields = Object.keys(body).filter(
    field => !allowedFields.includes(field)
  );

  if (unknownFields.length > 0) {
    throw createError(
      400,
      `Trường dữ liệu không được hỗ trợ: ${unknownFields.join(', ')}.`
    );
  }

  // Khi cập nhật, phải có ít nhất một trường
  if (isUpdate && Object.keys(body).length === 0) {
    throw createError(
      400,
      'Vui lòng cung cấp ít nhất một trường cần cập nhật.'
    );
  }

  // Khi tạo mới, bắt buộc có tiêu đề và ngày hết hạn
  if (!isUpdate) {
    if (body.title === undefined) {
      throw createError(400, 'Tiêu đề công việc là bắt buộc.');
    }

    if (body.dueDate === undefined) {
      throw createError(400, 'Ngày hết hạn là bắt buộc.');
    }
  }

  // Kiểm tra tiêu đề
  if (body.title !== undefined) {
    if (typeof body.title !== 'string') {
      throw createError(400, 'Tiêu đề phải là chuỗi ký tự.');
    }

    const title = body.title.trim();

    if (title.length < 2) {
      throw createError(
        400,
        'Tiêu đề phải có ít nhất 2 ký tự.'
      );
    }

    if (title.length > 150) {
      throw createError(
        400,
        'Tiêu đề không được vượt quá 150 ký tự.'
      );
    }

    body.title = title;
  }

  // Kiểm tra mô tả
  if (body.description !== undefined) {
    if (typeof body.description !== 'string') {
      throw createError(400, 'Mô tả phải là chuỗi ký tự.');
    }

    body.description = body.description.trim();

    if (body.description.length > 1000) {
      throw createError(
        400,
        'Mô tả không được vượt quá 1000 ký tự.'
      );
    }
  }

  // Kiểm tra ngày hết hạn
  if (body.dueDate !== undefined) {
    if (
      typeof body.dueDate !== 'string' ||
      body.dueDate.trim() === ''
    ) {
      throw createError(
        400,
        'Ngày hết hạn phải được cung cấp hợp lệ.'
      );
    }

    const dueDate = new Date(body.dueDate);

    if (Number.isNaN(dueDate.getTime())) {
      throw createError(
        400,
        'Ngày hết hạn không đúng định dạng.'
      );
    }

    body.dueDate = dueDate;
  }

  // Kiểm tra mức độ ưu tiên
  if (body.priority !== undefined) {
    if (!PRIORITIES.includes(body.priority)) {
      throw createError(
        400,
        `Mức độ ưu tiên chỉ chấp nhận: ${PRIORITIES.join(', ')}.`
      );
    }
  }

  // Kiểm tra trạng thái
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      throw createError(
        400,
        `Trạng thái chỉ chấp nhận: ${STATUSES.join(', ')}.`
      );
    }
  }

  return body;
}

// ==========================================
// GET /api/tasks
// LẤY DANH SÁCH VÀ LỌC CÔNG VIỆC
// ==========================================
exports.getAllTasks = async (req, res, next) => {
  try {
    const { status, priority } = req.query;

    const filter = {};

    if (status !== undefined) {
      if (!STATUSES.includes(status)) {
        throw createError(
          400,
          `Trạng thái chỉ chấp nhận: ${STATUSES.join(', ')}.`
        );
      }

      filter.status = status;
    }

    if (priority !== undefined) {
      if (!PRIORITIES.includes(priority)) {
        throw createError(
          400,
          `Mức độ ưu tiên chỉ chấp nhận: ${PRIORITIES.join(', ')}.`
        );
      }

      filter.priority = priority;
    }

    const tasks = await Task.find(filter)
      .sort({
        dueDate: 1,
        createdAt: -1
      })
      .lean();

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET /api/tasks/:id
// LẤY CHI TIẾT MỘT CÔNG VIỆC
// ==========================================
exports.getTaskById = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const task = await Task.findById(req.params.id).lean();

    if (!task) {
      throw createError(404, 'Không tìm thấy công việc.');
    }

    return res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// POST /api/tasks
// TẠO CÔNG VIỆC MỚI
// ==========================================
exports.createTask = async (req, res, next) => {
  try {
    const taskData = validateTask(req.body);

    const task = await Task.create(taskData);

    return res.status(201).json({
      success: true,
      message: 'Tạo công việc thành công.',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// PUT /api/tasks/:id
// CẬP NHẬT CÔNG VIỆC
// ==========================================
exports.updateTask = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const updateData = validateTask(req.body, true);

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        $set: updateData
      },
      {
        new: true,
        runValidators: true,
        context: 'query'
      }
    );

    if (!task) {
      throw createError(404, 'Không tìm thấy công việc cần cập nhật.');
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công.',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DELETE /api/tasks/:id
// XÓA CÔNG VIỆC
// ==========================================
exports.deleteTask = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      throw createError(404, 'Không tìm thấy công việc cần xóa.');
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công.',
      data: task
    });
  } catch (error) {
    next(error);
  }
};
