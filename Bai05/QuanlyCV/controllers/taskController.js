const mongoose = require('mongoose');
const { Task, PRIORITIES, STATUSES } = require('../models/taskModel');

function createHttpError(status, message, errors = null) {
  const err = new Error(message);
  err.status = status;
  if (errors) err.errors = errors;
  return err;
}

function validateTaskPayload(body, { isUpdate = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createHttpError(400, 'Dữ liệu gửi lên phải là JSON object hợp lệ.');
  }

  const allowedKeys = ['title', 'description', 'dueDate', 'priority', 'status'];
  const payload = {};

  if (isUpdate) {
    const hasKnownField = allowedKeys.some((key) => body[key] !== undefined);
    if (!hasKnownField) {
      throw createHttpError(400, 'Vui lòng cung cấp ít nhất một trường hợp lệ để cập nhật (title, description, dueDate, priority, status).');
    }
  }

  if (!isUpdate || body.title !== undefined) {
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (!title) {
      throw createHttpError(400, 'Tiêu đề công việc (title) không được để trống.');
    }
    payload.title = title;
  }

  if (body.description !== undefined) {
    if (typeof body.description !== 'string') {
      throw createHttpError(400, 'Mô tả công việc (description) phải là chuỗi ký tự.');
    }
    payload.description = body.description.trim();
  }

  if (!isUpdate || body.dueDate !== undefined) {
    if (!body.dueDate) {
      throw createHttpError(400, 'Thời hạn (dueDate) là bắt buộc.');
    }
    const parsedDate = new Date(body.dueDate);
    if (Number.isNaN(parsedDate.getTime())) {
      throw createHttpError(400, 'Thời hạn (dueDate) không đúng định dạng ngày hợp lệ (vd: 2026-12-20).');
    }
    payload.dueDate = parsedDate;
  }

  if (body.priority !== undefined) {
    if (!PRIORITIES.includes(body.priority)) {
      throw createHttpError(400, `Mức độ ưu tiên (priority) không hợp lệ. Chỉ chấp nhận: ${PRIORITIES.join(', ')}.`);
    }
    payload.priority = body.priority;
  }

  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      throw createHttpError(400, `Trạng thái (status) không hợp lệ. Chỉ chấp nhận: ${STATUSES.join(', ')}.`);
    }
    payload.status = body.status;
  }

  return payload;
}

// 1. GET /api/tasks (Hỗ trợ lọc ?status=... và ?priority=...)
exports.getAllTasks = async (req, res, next) => {
  try {
    const { status, priority } = req.query;
    const filter = {};

    if (status !== undefined && status !== '') {
      if (!STATUSES.includes(status)) {
        return next(createHttpError(400, `Tham số lọc status="${status}" không hợp lệ. Chỉ chấp nhận: ${STATUSES.join(', ')}.`));
      }
      filter.status = status;
    }

    if (priority !== undefined && priority !== '') {
      if (!PRIORITIES.includes(priority)) {
        return next(createHttpError(400, `Tham số lọc priority="${priority}" không hợp lệ. Chỉ chấp nhận: ${PRIORITIES.join(', ')}.`));
      }
      filter.priority = priority;
    }

    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: tasks.length,
      filters: filter,
      data: tasks
    });
  } catch (err) {
    return next(err);
  }
};

// 2. GET /api/tasks/:id
exports.getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, `ID công việc "${id}" không đúng định dạng MongoDB ObjectId.`));
    }

    const task = await Task.findById(id);
    if (!task) {
      return next(createHttpError(404, `Không tìm thấy công việc có ID "${id}".`));
    }

    return res.status(200).json({
      success: true,
      data: task
    });
  } catch (err) {
    return next(err);
  }
};

// 3. POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const payload = validateTaskPayload(req.body, { isUpdate: false });
    const newTask = await Task.create(payload);

    return res.status(201).json({
      success: true,
      message: 'Thêm công việc mới thành công.',
      data: newTask
    });
  } catch (err) {
    return next(err);
  }
};

// 4. PUT /api/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, `ID công việc "${id}" không đúng định dạng MongoDB ObjectId.`));
    }

    const payload = validateTaskPayload(req.body, { isUpdate: true });
    const updatedTask = await Task.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    });

    if (!updatedTask) {
      return next(createHttpError(404, `Không tìm thấy công việc có ID "${id}" để cập nhật.`));
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công.',
      data: updatedTask
    });
  } catch (err) {
    return next(err);
  }
};

// 5. DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, `ID công việc "${id}" không đúng định dạng MongoDB ObjectId.`));
    }

    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return next(createHttpError(404, `Không tìm thấy công việc có ID "${id}" để xóa.`));
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công.',
      data: deletedTask
    });
  } catch (err) {
    return next(err);
  }
};
