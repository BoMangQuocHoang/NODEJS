
'use strict';

// ======================================================
// 1. LẤY CÁC PHẦN TỬ HTML
// ======================================================

const $ = (selector) => document.querySelector(selector);
const byId = (id) => document.getElementById(id);

const taskContainer = byId('taskContainer');
const taskForm = byId('taskForm');
const apiLogList = byId('apiLogList');
const toastContainer = byId('toastContainer');

const filterStatus = byId('filterStatus');
const filterPriority = byId('filterPriority');
const searchInput = byId('searchInput');
const resetFilterBtn = byId('resetFilterBtn');
const testBadApiBtn = byId('testBadApiBtn');

const viewListBtn = byId('viewListBtn');
const viewKanbanBtn = byId('viewKanbanBtn');
const themeToggleBtn = byId('themeToggleBtn');
const languageToggleBtn = byId('languageToggleBtn');

const taskIdInput = byId('taskId');
const titleInput = byId('title');
const descInput = byId('description');
const dueDateInput = byId('dueDate');
const priorityInput = byId('priority');
const statusInput = byId('status');

const formModeBadge = byId('formModeBadge');
const formTitle = byId('formTitle');
const submitBtn = byId('submitBtn');
const cancelEditBtn = byId('cancelEditBtn');

const detailModal = byId('detailModal');
const modalTitle = byId('modalTitle');
const modalMeta = byId('modalMeta');
const modalJson = byId('modalJson');
const closeModalBtn = byId('closeModalBtn');

const requiredElements = [
  taskContainer,
  taskForm,
  apiLogList,
  toastContainer,
  filterStatus,
  filterPriority,
  searchInput,
  taskIdInput,
  titleInput,
  descInput,
  dueDateInput,
  priorityInput,
  statusInput
];

if (requiredElements.some((element) => !element)) {
  console.error(
    'TaskFlow: Không tìm thấy một số phần tử HTML cần thiết. Hãy kiểm tra index.html.'
  );
}

// ======================================================
// 2. TRẠNG THÁI ỨNG DỤNG
// ======================================================

let currentTasks = [];
let viewMode = 'list';
let currentLanguage = localStorage.getItem('tf_language') || 'vi';
let isLoading = false;

const apiLogs = [];

// ======================================================
// 3. BẢN DỊCH VIỆT NAM / ENGLISH
// ======================================================

const TRANSLATIONS = {
  vi: {
    connection: 'MongoDB Connected',
    themeDark: 'Chế độ Tối',
    themeLight: 'Chế độ Sáng',
    apiLink: 'JSON API (/api)',
    total: 'Tổng công việc',
    pending: 'Chờ xử lý',
    inProgress: 'Đang làm',
    completed: 'Hoàn thành',
    progress: 'Tỷ lệ hoàn thành mục tiêu',
    progressDetail: '{completed} / {total} công việc đã hoàn thành',

    addBadge: 'THÊM CÔNG VIỆC MỚI',
    editBadge: 'CẬP NHẬT CÔNG VIỆC',
    addTitle: 'Tạo công việc mới',
    editTitle: 'Chỉnh sửa công việc',
    formDescription: 'Lưu trực tiếp vào MongoDB qua RESTful JSON API.',

    titleLabel: 'Tiêu đề công việc *',
    titlePlaceholder: 'Ví dụ: Hoàn thành báo cáo Node.js...',
    descriptionLabel: 'Mô tả chi tiết',
    descriptionPlaceholder: 'Ghi chú thêm nội dung công việc...',
    dueDateLabel: 'Thời hạn hoàn thành *',
    priorityLabel: 'Mức độ ưu tiên',
    statusLabel: 'Trạng thái',

    priorityHigh: 'Cao (high)',
    priorityMedium: 'Trung bình (medium)',
    priorityLow: 'Thấp (low)',

    statusPending: 'Chờ xử lý',
    statusInProgress: 'Đang làm',
    statusCompleted: 'Hoàn thành',

    save: '+ Lưu vào MongoDB',
    update: 'Cập nhật MongoDB',
    cancel: 'Hủy sửa',

    apiConsole: 'Live API Console',
    testError: 'Thử lỗi HTTP 400',

    listEyebrow: 'DỮ LIỆU TRỰC TIẾP TỪ MONGODB',
    listTitle: 'Không gian Quản lý Công việc',
    listView: 'Danh sách',
    kanbanView: 'Bảng Kanban',
    taskCount: '{count} công việc',

    searchPlaceholder: 'Tìm nhanh theo tiêu đề hoặc mô tả...',
    allStatuses: 'Tất cả trạng thái',
    allPriorities: 'Tất cả ưu tiên',
    filterHigh: 'Ưu tiên cao (high)',
    filterMedium: 'Trung bình (medium)',
    filterLow: 'Thấp (low)',
    reset: 'Làm mới',

    emptyTitle: 'Không có công việc nào phù hợp.',
    emptyDescription: 'Hãy thêm công việc mới ở bảng bên trái hoặc bấm "Làm mới".',
    noDescription: 'Không có mô tả chi tiết.',
    due: 'Hạn:',
    priority: 'Ưu tiên',
    noDate: 'Chưa có ngày',

    overdue: 'Quá hạn {days} ngày',
    dueToday: 'Hạn hôm nay',
    remainingDays: 'Còn {days} ngày',

    markCompleted: 'Hoàn thành',
    reopen: 'Làm lại',
    start: '→ Bắt đầu',
    finish: '✓ Hoàn thành',
    reopenKanban: '↺ Mở lại',
    detail: 'JSON',
    edit: 'Sửa',
    delete: 'Xóa',

    colPending: 'Chờ xử lý',
    colInProgress: 'Đang thực hiện',
    colCompleted: 'Đã hoàn thành',
    emptyColumn: 'Trống',

    detailEyebrow: 'CHI TIẾT CÔNG VIỆC · GET /api/tasks/:id',
    detailTitle: 'Chi tiết công việc',
    close: 'Đóng cửa sổ',

    confirmDelete: 'Bạn có chắc muốn xóa công việc "{title}" khỏi MongoDB?',
    saved: 'Đã lưu vào MongoDB!',
    deleted: 'Đã xóa khỏi MongoDB!',
    updated: 'Đã cập nhật công việc!',
    statusChanged: 'Đã chuyển trạng thái thành: {status}',
    deleteCancelled: 'Đã hủy thao tác xóa.',
    noTask: 'Không tìm thấy công việc.',
    loadError: 'Không thể tải dữ liệu.',
    networkError: 'Không thể kết nối đến máy chủ. Hãy kiểm tra kết nối.',
    invalidResponse: 'Máy chủ trả về dữ liệu không hợp lệ.',
    unknownError: 'Đã xảy ra lỗi không xác định.',
    testResult: 'Kiểm tra dữ liệu HTTP {status}: {message}',
    httpError: 'HTTP {status}: {message}',
    requiredTitle: 'Vui lòng nhập tiêu đề công việc.',
    requiredDate: 'Vui lòng chọn thời hạn hoàn thành.',
    invalidDate: 'Ngày hoàn thành không hợp lệ.',
    loading: 'Đang tải dữ liệu...',
    footer: '© 2026 Bo Mang Quốc Hoàng (CĐ-CNTT18B13) · TaskFlow Pro · Express RESTful API & MongoDB',
    apiError: 'Lỗi API'
  },

  en: {
    connection: 'MongoDB Connected',
    themeDark: 'Dark Mode',
    themeLight: 'Light Mode',
    apiLink: 'JSON API (/api)',
    total: 'Total Tasks',
    pending: 'Pending',
    inProgress: 'In Progress',
    completed: 'Completed',
    progress: 'Goal Completion Rate',
    progressDetail: '{completed} / {total} tasks completed',

    addBadge: 'ADD NEW TASK',
    editBadge: 'UPDATE TASK',
    addTitle: 'Create New Task',
    editTitle: 'Edit Task',
    formDescription: 'Save directly to MongoDB through the RESTful JSON API.',

    titleLabel: 'Task Title *',
    titlePlaceholder: 'Example: Complete Node.js report...',
    descriptionLabel: 'Description',
    descriptionPlaceholder: 'Add more details about this task...',
    dueDateLabel: 'Due Date *',
    priorityLabel: 'Priority',
    statusLabel: 'Status',

    priorityHigh: 'High',
    priorityMedium: 'Medium',
    priorityLow: 'Low',

    statusPending: 'Pending',
    statusInProgress: 'In Progress',
    statusCompleted: 'Completed',

    save: '+ Save to MongoDB',
    update: 'Update MongoDB',
    cancel: 'Cancel Edit',

    apiConsole: 'Live API Console',
    testError: 'Test HTTP 400 Error',

    listEyebrow: 'LIVE DATA FROM MONGODB',
    listTitle: 'Task Management Workspace',
    listView: 'List View',
    kanbanView: 'Kanban Board',
    taskCount: '{count} tasks',

    searchPlaceholder: 'Search by title or description...',
    allStatuses: 'All Statuses',
    allPriorities: 'All Priorities',
    filterHigh: 'High Priority',
    filterMedium: 'Medium Priority',
    filterLow: 'Low Priority',
    reset: 'Reset',

    emptyTitle: 'No matching tasks found.',
    emptyDescription: 'Add a new task on the left or click "Reset".',
    noDescription: 'No description available.',
    due: 'Due:',
    priority: 'Priority',
    noDate: 'No date',

    overdue: 'Overdue by {days} days',
    dueToday: 'Due today',
    remainingDays: '{days} days left',

    markCompleted: 'Complete',
    reopen: 'Reopen',
    start: '→ Start',
    finish: '✓ Complete',
    reopenKanban: '↺ Reopen',
    detail: 'JSON',
    edit: 'Edit',
    delete: 'Delete',

    colPending: 'Pending',
    colInProgress: 'In Progress',
    colCompleted: 'Completed',
    emptyColumn: 'Empty',

    detailEyebrow: 'TASK DETAILS · GET /api/tasks/:id',
    detailTitle: 'Task Details',
    close: 'Close',

    confirmDelete: 'Are you sure you want to delete "{title}" from MongoDB?',
    saved: 'Task saved to MongoDB!',
    deleted: 'Task deleted from MongoDB!',
    updated: 'Task updated successfully!',
    statusChanged: 'Status changed to: {status}',
    deleteCancelled: 'Delete operation cancelled.',
    noTask: 'Task not found.',
    loadError: 'Unable to load data.',
    networkError: 'Unable to connect to the server. Please check your connection.',
    invalidResponse: 'The server returned an invalid response.',
    unknownError: 'An unknown error occurred.',
    testResult: 'HTTP {status} validation test: {message}',
    httpError: 'HTTP {status}: {message}',
    requiredTitle: 'Please enter a task title.',
    requiredDate: 'Please select a due date.',
    invalidDate: 'Invalid due date.',
    loading: 'Loading data...',
    footer: '© 2026 Bo Mang Quốc Hoàng (CĐ-CNTT18B13) · TaskFlow Pro · Express RESTful API & MongoDB',
    apiError: 'API Error'
  }
};

function t(key, variables = {}) {
  let text = TRANSLATIONS[currentLanguage][key] || TRANSLATIONS.vi[key] || key;

  Object.keys(variables).forEach((name) => {
    text = text.replaceAll(`{${name}}`, String(variables[name]));
  });

  return text;
}

// ======================================================
// 4. CÁC HÀM HỖ TRỢ
// ======================================================

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(dateValue) {
  if (!dateValue) return t('noDate');

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return t('noDate');
  }

  return date.toLocaleDateString(
    currentLanguage === 'vi' ? 'vi-VN' : 'en-US'
  );
}

// Chuyển ngày về YYYY-MM-DD theo múi giờ địa phương
function toLocalDateInput(value) {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function getDueBadge(dateValue, status) {
  if (status === 'completed' || !dateValue) {
    return '';
  }

  const due = new Date(dateValue);
  const now = new Date();

  if (Number.isNaN(due.getTime())) {
    return '';
  }

  due.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);

  const diffDays = Math.round(
    (due.getTime() - now.getTime()) / 86400000
  );

  if (diffDays < 0) {
    return `
      <span class="due-badge due-overdue">
        ${escapeHtml(t('overdue', { days: Math.abs(diffDays) }))}
      </span>
    `;
  }

  if (diffDays === 0) {
    return `
      <span class="due-badge due-soon">
        ${escapeHtml(t('dueToday'))}
      </span>
    `;
  }

  if (diffDays <= 2) {
    return `
      <span class="due-badge due-soon">
        ${escapeHtml(t('remainingDays', { days: diffDays }))}
      </span>
    `;
  }

  return `
    <span class="due-badge due-ok">
      ${escapeHtml(t('remainingDays', { days: diffDays }))}
    </span>
  `;
}

function getPriorityLabel(priority) {
  const labels = {
    high: t('priorityHigh'),
    medium: t('priorityMedium'),
    low: t('priorityLow')
  };

  return labels[priority] || priority;
}

function getStatusLabel(status) {
  const labels = {
    pending: t('statusPending'),
    'in-progress': t('statusInProgress'),
    completed: t('statusCompleted')
  };

  return labels[status] || status;
}

function getErrorMessage(json) {
  return json && typeof json.message === 'string'
    ? json.message
    : t('unknownError');
}

// ======================================================
// 5. THÔNG BÁO TOAST
// ======================================================

function showToast(message, type = 'success') {
  if (!toastContainer) return;

  const toast = document.createElement('div');

  toast.className = `toast ${type === 'error' ? 'error' : ''}`;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3800);
}

// ======================================================
// 6. LIVE API CONSOLE
// ======================================================

function logApi(method, url, status, ms) {
  apiLogs.unshift({
    method,
    url,
    status,
    ms
  });

  if (apiLogs.length > 6) {
    apiLogs.pop();
  }

  apiLogList.innerHTML = apiLogs.map((entry) => {
    const cls = entry.status >= 400 ? 'log-err' : 'log-ok';

    return `
      <div class="api-log-row">
        <span>
          ${escapeHtml(entry.method)}
          ${escapeHtml(entry.url)}
        </span>

        <span class="${cls}">
          HTTP ${entry.status} (${entry.ms}ms)
        </span>
      </div>
    `;
  }).join('');
}

// ======================================================
// 7. GỌI RESTFUL API
// ======================================================

async function apiFetch(url, options = {}) {
  const start = performance.now();

  try {
    const response = await fetch(url, options);

    const ms = Math.round(performance.now() - start);

    let json;

    try {
      json = await response.json();
    } catch {
      json = {
        success: false,
        message: t('invalidResponse')
      };
    }

    logApi(
      options.method || 'GET',
      url,
      response.status,
      ms
    );

    return {
      res: response,
      json
    };

  } catch (error) {
    const ms = Math.round(performance.now() - start);

    logApi(
      options.method || 'GET',
      url,
      0,
      ms
    );

    return {
      res: {
        ok: false,
        status: 0
      },
      json: {
        success: false,
        message: t('networkError')
      }
    };
  }
}

// ======================================================
// 8. THỐNG KÊ CÔNG VIỆC
// ======================================================

async function fetchStatsOverview() {
  const { res, json } = await apiFetch('/api/tasks');

  if (!res.ok || !json.success || !Array.isArray(json.data)) {
    return;
  }

  const all = json.data;

  const total = all.length;

  const pending = all.filter(
    (task) => task.status === 'pending'
  ).length;

  const inProgress = all.filter(
    (task) => task.status === 'in-progress'
  ).length;

  const completed = all.filter(
    (task) => task.status === 'completed'
  ).length;

  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  byId('statTotal').textContent = total;
  byId('statPending').textContent = pending;
  byId('statInProgress').textContent = inProgress;
  byId('statCompleted').textContent = completed;

  byId('progressPct').textContent = `${percentage}%`;
  byId('progressFill').style.width = `${percentage}%`;

  byId('progressDetail').textContent = t('progressDetail', {
    completed,
    total
  });
}

// ======================================================
// 9. TẢI DANH SÁCH CÔNG VIỆC
// ======================================================

async function loadTasks() {
  if (isLoading) return;

  isLoading = true;

  const params = new URLSearchParams();

  if (filterStatus.value) {
    params.set('status', filterStatus.value);
  }

  if (filterPriority.value) {
    params.set('priority', filterPriority.value);
  }

  const query = params.toString();

  const url = query
    ? `/api/tasks?${query}`
    : '/api/tasks';

  taskContainer.innerHTML = `
    <div class="empty-box">
      ${escapeHtml(t('loading'))}
    </div>
  `;

  try {
    const { res, json } = await apiFetch(url);

    if (!res.ok || !json.success) {
      taskContainer.innerHTML = `
        <div class="empty-box">
          ${escapeHtml(getErrorMessage(json))}
        </div>
      `;

      showToast(
        t('httpError', {
          status: res.status,
          message: getErrorMessage(json)
        }),
        'error'
      );

      return;
    }

    if (!Array.isArray(json.data)) {
      throw new Error(t('invalidResponse'));
    }

    currentTasks = json.data;

    renderView();

    await fetchStatsOverview();

  } catch (error) {
    taskContainer.innerHTML = `
      <div class="empty-box">
        ${escapeHtml(error.message || t('loadError'))}
      </div>
    `;

    showToast(error.message || t('loadError'), 'error');

  } finally {
    isLoading = false;
  }
}

// ======================================================
// 10. TÌM KIẾM CÔNG VIỆC
// ======================================================

function getFilteredVisibleTasks() {
  const keyword = searchInput.value.trim().toLowerCase();

  return currentTasks.filter((task) => {
    const title = String(task.title || '').toLowerCase();
    const description = String(task.description || '').toLowerCase();

    return (
      !keyword ||
      title.includes(keyword) ||
      description.includes(keyword)
    );
  });
}

// ======================================================
// 11. HIỂN THỊ DANH SÁCH / KANBAN
// ======================================================

function renderView() {
  const visible = getFilteredVisibleTasks();

  byId('showingCount').textContent = t('taskCount', {
    count: visible.length
  });

  if (visible.length === 0) {
    taskContainer.innerHTML = `
      <div class="empty-box">
        <p>
          <strong>${escapeHtml(t('emptyTitle'))}</strong>
        </p>

        <p style="font-size:13px; margin-top:4px;">
          ${escapeHtml(t('emptyDescription'))}
        </p>
      </div>
    `;

    return;
  }

  if (viewMode === 'kanban') {
    renderKanban(visible);
  } else {
    renderList(visible);
  }
}

// ======================================================
// 12. HIỂN THỊ DẠNG DANH SÁCH
// ======================================================

function renderList(visible) {
  const cardsHtml = visible.map((task) => {
    const id = escapeHtml(task._id);
    const title = escapeHtml(task.title);
    const description = escapeHtml(
      task.description || t('noDescription')
    );

    const priority = escapeHtml(task.priority);
    const status = escapeHtml(task.status);

    const actionButton = task.status !== 'completed'
      ? `
        <button
          type="button"
          class="btn-sm btn-done"
          data-action="complete"
          data-id="${id}"
        >
          ${escapeHtml(t('markCompleted'))}
        </button>
      `
      : `
        <button
          type="button"
          class="btn-sm btn-detail"
          data-action="reopen"
          data-id="${id}"
        >
          ${escapeHtml(t('reopen'))}
        </button>
      `;

    return `
      <article class="task-item prio-border-${priority} ${task.status === 'completed' ? 'completed' : ''}">

        <div class="task-top">

          <div class="task-title">
            ${title}
          </div>

          <div class="badges">

            ${getDueBadge(task.dueDate, task.status)}

            <span class="pill prio-${priority}">
              ${escapeHtml(getPriorityLabel(task.priority))}
            </span>

            <span class="pill stat-${status}">
              ${escapeHtml(getStatusLabel(task.status))}
            </span>

          </div>

        </div>

        <p class="task-desc">
          ${description}
        </p>

        <div class="task-bottom">

          <div class="task-meta">

            <span>
              ${escapeHtml(t('due'))}
              <strong>${escapeHtml(formatDate(task.dueDate))}</strong>
            </span>

            <span>
              ID:
              <code>${id}</code>
            </span>

          </div>

          <div class="task-actions">

            ${actionButton}

            <button
              type="button"
              class="btn-sm btn-detail"
              data-action="detail"
              data-id="${id}"
            >
              ${escapeHtml(t('detail'))}
            </button>

            <button
              type="button"
              class="btn-sm btn-edit"
              data-action="edit"
              data-id="${id}"
            >
              ${escapeHtml(t('edit'))}
            </button>

            <button
              type="button"
              class="btn-sm btn-del"
              data-action="delete"
              data-id="${id}"
            >
              ${escapeHtml(t('delete'))}
            </button>

          </div>

        </div>

      </article>
    `;
  }).join('');

  taskContainer.innerHTML = `
    <div class="task-list">
      ${cardsHtml}
    </div>
  `;
}

// ======================================================
// 13. HIỂN THỊ BẢNG KANBAN
// ======================================================

function renderKanban(visible) {
  const columns = [
    {
      key: 'pending',
      title: t('colPending'),
      next: 'in-progress',
      nextLabel: t('start')
    },
    {
      key: 'in-progress',
      title: t('colInProgress'),
      next: 'completed',
      nextLabel: t('finish')
    },
    {
      key: 'completed',
      title: t('colCompleted'),
      next: 'pending',
      nextLabel: t('reopenKanban')
    }
  ];

  const columnsHtml = columns.map((column) => {
    const columnTasks = visible.filter(
      (task) => task.status === column.key
    );

    const cards = columnTasks.map((task) => {
      const id = escapeHtml(task._id);
      const title = escapeHtml(task.title);
      const priority = escapeHtml(task.priority);

      return `
        <div class="kanban-card">

          <div class="kanban-card-title">
            ${title}
          </div>

          <div class="badges" style="margin-bottom:6px;">

            <span class="pill prio-${priority}">
              ${escapeHtml(getPriorityLabel(task.priority))}
            </span>

            ${getDueBadge(task.dueDate, task.status)}

          </div>

          <div style="font-size:12px; color:var(--light);">
            ${escapeHtml(t('due'))}
            ${escapeHtml(formatDate(task.dueDate))}
          </div>

          <div class="kanban-card-actions">

            <button
              type="button"
              class="btn-sm btn-done"
              data-action="change-status"
              data-id="${id}"
              data-status="${column.next}"
            >
              ${escapeHtml(column.nextLabel)}
            </button>

            <button
              type="button"
              class="btn-sm btn-edit"
              data-action="edit"
              data-id="${id}"
            >
              ${escapeHtml(t('edit'))}
            </button>

            <button
              type="button"
              class="btn-sm btn-del"
              data-action="delete"
              data-id="${id}"
            >
              ${escapeHtml(t('delete'))}
            </button>

          </div>

        </div>
      `;
    }).join('');

    return `
      <div class="kanban-col">

        <div class="kanban-col-head">
          <span>${escapeHtml(column.title)}</span>

          <span class="kpi-tag">
            ${columnTasks.length}
          </span>
        </div>

        ${
          cards ||
          `<div style="font-size:12px; color:var(--light); text-align:center; padding:20px 0;">
            ${escapeHtml(t('emptyColumn'))}
          </div>`
        }

      </div>
    `;
  }).join('');

  taskContainer.innerHTML = `
    <div class="kanban-grid">
      ${columnsHtml}
    </div>
  `;
}

// ======================================================
// 14. FORM THÊM / SỬA
// ======================================================

function resetFormMode() {
  taskForm.reset();

  taskIdInput.value = '';

  formModeBadge.textContent = t('addBadge');
  formTitle.textContent = t('addTitle');

  submitBtn.textContent = t('save');

  cancelEditBtn.style.display = 'none';

  setDefaultDueDate();
}

function startEdit(id) {
  const task = currentTasks.find(
    (item) => item._id === id
  );

  if (!task) {
    showToast(t('noTask'), 'error');
    return;
  }

  taskIdInput.value = task._id;
  titleInput.value = task.title || '';
  descInput.value = task.description || '';

  dueDateInput.value = toLocalDateInput(task.dueDate);

  priorityInput.value = task.priority || 'medium';
  statusInput.value = task.status || 'pending';

  formModeBadge.textContent = t('editBadge');
  formTitle.textContent = t('editTitle');

  submitBtn.textContent = t('update');

  cancelEditBtn.style.display = 'inline-flex';

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ======================================================
// 15. LƯU CÔNG VIỆC
// ======================================================

taskForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const id = taskIdInput.value.trim();

  const title = titleInput.value.trim();
  const dueDate = dueDateInput.value;

  if (!title) {
    showToast(t('requiredTitle'), 'error');
    titleInput.focus();
    return;
  }

  if (!dueDate) {
    showToast(t('requiredDate'), 'error');
    dueDateInput.focus();
    return;
  }

  const payload = {
    title,
    description: descInput.value.trim(),
    dueDate,
    priority: priorityInput.value,
    status: statusInput.value
  };

  const method = id ? 'PUT' : 'POST';

  const url = id
    ? `/api/tasks/${encodeURIComponent(id)}`
    : '/api/tasks';

  submitBtn.disabled = true;

  try {
    const { res, json } = await apiFetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok || !json.success) {
      showToast(
        t('httpError', {
          status: res.status,
          message: getErrorMessage(json)
        }),
        'error'
      );

      return;
    }

    showToast(
      json.message || (id ? t('updated') : t('saved')),
      'success'
    );

    resetFormMode();

    await loadTasks();

  } finally {
    submitBtn.disabled = false;
  }
});

// ======================================================
// 16. THAY ĐỔI TRẠNG THÁI
// ======================================================

async function changeStatus(id, nextStatus) {
  const url = `/api/tasks/${encodeURIComponent(id)}`;

  const { res, json } = await apiFetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      status: nextStatus
    })
  });

  if (!res.ok || !json.success) {
    showToast(
      t('httpError', {
        status: res.status,
        message: getErrorMessage(json)
      }),
      'error'
    );

    return;
  }

  showToast(
    t('statusChanged', {
      status: getStatusLabel(nextStatus)
    }),
    'success'
  );

  await loadTasks();
}

// ======================================================
// 17. XÓA CÔNG VIỆC
// ======================================================

async function deleteTask(id) {
  const task = currentTasks.find(
    (item) => item._id === id
  );

  if (!task) {
    showToast(t('noTask'), 'error');
    return;
  }

  const confirmed = window.confirm(
    t('confirmDelete', {
      title: task.title
    })
  );

  if (!confirmed) return;

  const url = `/api/tasks/${encodeURIComponent(id)}`;

  const { res, json } = await apiFetch(url, {
    method: 'DELETE'
  });

  if (!res.ok || !json.success) {
    showToast(
      t('httpError', {
        status: res.status,
        message: getErrorMessage(json)
      }),
      'error'
    );

    return;
  }

  showToast(json.message || t('deleted'), 'success');

  if (taskIdInput.value === id) {
    resetFormMode();
  }

  await loadTasks();
}

// ======================================================
// 18. XEM CHI TIẾT CÔNG VIỆC
// ======================================================

async function viewDetail(id) {
  const url = `/api/tasks/${encodeURIComponent(id)}`;

  const { res, json } = await apiFetch(url);

  if (!res.ok || !json.success) {
    showToast(
      t('httpError', {
        status: res.status,
        message: getErrorMessage(json)
      }),
      'error'
    );

    return;
  }

  modalTitle.textContent = json.data.title;

  modalMeta.textContent =
    `HTTP ${res.status} · ID: ${json.data._id}`;

  modalJson.textContent = JSON.stringify(
    json,
    null,
    2
  );

  detailModal.classList.add('open');
}

// ======================================================
// 19. SỰ KIỆN TRÊN DANH SÁCH VÀ KANBAN
// ======================================================

// Sử dụng event delegation thay cho onclick nội tuyến.
taskContainer.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');

  if (!button || !taskContainer.contains(button)) {
    return;
  }

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (!id) return;

  button.disabled = true;

  try {
    switch (action) {
      case 'complete':
        await changeStatus(id, 'completed');
        break;

      case 'reopen':
        await changeStatus(id, 'in-progress');
        break;

      case 'change-status':
        await changeStatus(id, button.dataset.status);
        break;

      case 'edit':
        startEdit(id);
        break;

      case 'delete':
        await deleteTask(id);
        break;

      case 'detail':
        await viewDetail(id);
        break;

      default:
        break;
    }
  } catch (error) {
    showToast(error.message || t('unknownError'), 'error');
  } finally {
    button.disabled = false;
  }
});

// ======================================================
// 20. KIỂM TRA LỖI HTTP 400
// ======================================================

testBadApiBtn.addEventListener('click', async () => {
  const { res, json } = await apiFetch('/api/tasks', {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json'
    },

    body: JSON.stringify({
      title: '',
      dueDate: 'invalid',
      priority: 'urgent'
    })
  });

  showToast(
    t('testResult', {
      status: res.status,
      message: getErrorMessage(json)
    }),
    'error'
  );
});

// ======================================================
// 21. CHUYỂN ĐỔI DANH SÁCH / KANBAN
// ======================================================

viewListBtn.addEventListener('click', () => {
  viewMode = 'list';

  viewListBtn.classList.add('active');
  viewKanbanBtn.classList.remove('active');

  renderView();
});

viewKanbanBtn.addEventListener('click', () => {
  viewMode = 'kanban';

  viewKanbanBtn.classList.add('active');
  viewListBtn.classList.remove('active');

  renderView();
});

// ======================================================
// 22. GIAO DIỆN SÁNG / TỐI
// ======================================================

function applyTheme() {
  const theme = localStorage.getItem('tf_theme') || 'dark';

  document.body.classList.toggle(
    'dark',
    theme === 'dark'
  );

  themeToggleBtn.textContent = theme === 'dark'
    ? t('themeLight')
    : t('themeDark');
}

themeToggleBtn.addEventListener('click', () => {
  const isDark = document.body.classList.contains('dark');

  const nextTheme = isDark ? 'light' : 'dark';

  localStorage.setItem('tf_theme', nextTheme);

  applyTheme();
});

// ======================================================
// 23. ÁP DỤNG NGÔN NGỮ CHO GIAO DIỆN
// ======================================================

function applyLanguage() {
  document.documentElement.lang = currentLanguage;

  // Header
  byId('connectionStatus').textContent = t('connection');
  byId('apiLink').textContent = t('apiLink');

  languageToggleBtn.textContent =
    currentLanguage === 'vi' ? 'EN' : 'VI';

  languageToggleBtn.title =
    currentLanguage === 'vi'
      ? 'Switch to English'
      : 'Chuyển sang tiếng Việt';

  // Thống kê
  byId('labelTotal').textContent = t('total');
  byId('labelPending').textContent = t('pending');
  byId('labelInProgress').textContent = t('inProgress');
  byId('labelCompleted').textContent = t('completed');
  byId('labelProgress').textContent = t('progress');

  // Form
  formModeBadge.textContent = taskIdInput.value
    ? t('editBadge')
    : t('addBadge');

  formTitle.textContent = taskIdInput.value
    ? t('editTitle')
    : t('addTitle');

  byId('formDescription').textContent = t('formDescription');

  byId('titleLabel').textContent = t('titleLabel');
  titleInput.placeholder = t('titlePlaceholder');

  byId('descriptionLabel').textContent = t('descriptionLabel');
  descInput.placeholder = t('descriptionPlaceholder');

  byId('dueDateLabel').textContent = t('dueDateLabel');
  byId('priorityLabel').textContent = t('priorityLabel');
  byId('statusLabel').textContent = t('statusLabel');

  // Option ưu tiên
  priorityInput.options[0].textContent = t('priorityHigh');
  priorityInput.options[1].textContent = t('priorityMedium');
  priorityInput.options[2].textContent = t('priorityLow');

  // Option trạng thái trong form
  statusInput.options[0].textContent = t('statusPending');
  statusInput.options[1].textContent = t('statusInProgress');
  statusInput.options[2].textContent = t('statusCompleted');

  submitBtn.textContent = taskIdInput.value
    ? t('update')
    : t('save');

  cancelEditBtn.textContent = t('cancel');

  // API Console
  byId('apiConsoleTitle').textContent = t('apiConsole');
  testBadApiBtn.textContent = t('testError');

  // Danh sách công việc
  byId('listEyebrow').textContent = t('listEyebrow');
  byId('listTitle').textContent = t('listTitle');

  viewListBtn.textContent = t('listView');
  viewKanbanBtn.textContent = t('kanbanView');

  searchInput.placeholder = t('searchPlaceholder');

  filterStatus.options[0].textContent = t('allStatuses');
  filterStatus.options[1].textContent = t('statusPending');
  filterStatus.options[2].textContent = t('statusInProgress');
  filterStatus.options[3].textContent = t('statusCompleted');

  filterPriority.options[0].textContent = t('allPriorities');
  filterPriority.options[1].textContent = t('filterHigh');
  filterPriority.options[2].textContent = t('filterMedium');
  filterPriority.options[3].textContent = t('filterLow');

  resetFilterBtn.textContent = t('reset');

  // Modal
  byId('modalEyebrow').textContent = t('detailEyebrow');

  if (!detailModal.classList.contains('open')) {
    modalTitle.textContent = t('detailTitle');
  }

  closeModalBtn.textContent = t('close');

  // Footer
  document.querySelector('footer').textContent = t('footer');

  // Cập nhật các thành phần động
  applyTheme();
  renderView();

  if (currentTasks.length === 0) {
    byId('showingCount').textContent = t('taskCount', {
      count: 0
    });
  }
}

languageToggleBtn.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'vi' ? 'en' : 'vi';

  localStorage.setItem('tf_language', currentLanguage);

  applyLanguage();
});

// ======================================================
// 24. MODAL
// ======================================================

closeModalBtn.addEventListener('click', () => {
  detailModal.classList.remove('open');
});

detailModal.addEventListener('click', (event) => {
  if (event.target === detailModal) {
    detailModal.classList.remove('open');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    detailModal.classList.remove('open');
  }
});

// ======================================================
// 25. CÁC SỰ KIỆN BỘ LỌC
// ======================================================

cancelEditBtn.addEventListener('click', resetFormMode);

filterStatus.addEventListener('change', loadTasks);
filterPriority.addEventListener('change', loadTasks);

searchInput.addEventListener('input', renderView);

resetFilterBtn.addEventListener('click', () => {
  filterStatus.value = '';
  filterPriority.value = '';
  searchInput.value = '';

  loadTasks();
});

// ======================================================
// 26. NGÀY MẶC ĐỊNH
// ======================================================

function setDefaultDueDate() {
  const defaultDate = new Date();

  defaultDate.setDate(defaultDate.getDate() + 3);

  dueDateInput.value = toLocalDateInput(defaultDate);
}

// ======================================================
// 27. KHỞI TẠO ỨNG DỤNG
// ======================================================

function initializeApp() {
  setDefaultDueDate();

  applyLanguage();

  applyTheme();

  loadTasks();
}

initializeApp();
