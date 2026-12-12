const mongoose = require('mongoose');

const PRIORITIES = ['low', 'medium', 'high'];
const STATUSES = ['pending', 'in-progress', 'completed'];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tiêu đề công việc (title) là bắt buộc.'],
      trim: true,
      minlength: [2, 'Tiêu đề phải có ít nhất 2 ký tự.'],
      maxlength: [150, 'Tiêu đề không được vượt quá 150 ký tự.']
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Mô tả không được vượt quá 1000 ký tự.']
    },
    dueDate: {
      type: Date,
      required: [true, 'Thời hạn hoàn thành (dueDate) là bắt buộc.']
    },
    priority: {
      type: String,
      enum: {
        values: PRIORITIES,
        message: 'Mức độ ưu tiên (priority) chỉ chấp nhận: low, medium, high.'
      },
      default: 'medium'
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: 'Trạng thái (status) chỉ chấp nhận: pending, in-progress, completed.'
      },
      default: 'pending'
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Task = mongoose.models.Task || mongoose.model('Task', taskSchema);

module.exports = {
  Task,
  PRIORITIES,
  STATUSES
};
