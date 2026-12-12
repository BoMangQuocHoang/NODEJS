const taskContainer = document.getElementById('taskContainer');
const taskForm = document.getElementById('taskForm');
const apiLogList = document.getElementById('apiLogList');
const toastContainer = document.getElementById('toastContainer');

const filterStatus = document.getElementById('filterStatus');
const filterPriority = document.getElementById('filterPriority');
const searchInput = document.getElementById('searchInput');
const resetFilterBtn = document.getElementById('resetFilterBtn');
const testBadApiBtn = document.getElementById('testBadApiBtn');

const viewListBtn = document.getElementById('viewListBtn');
const viewKanbanBtn = document.getElementById('viewKanbanBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');

const taskIdInput = document.getElementById('taskId');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const dueDateInput = document.getElementById('dueDate');
const priorityInput = document.getElementById('priority');
const statusInput = document.getElementById('status');

const formModeBadge = document.getElementById('formModeBadge');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

const detailModal = document.getElementById('detailModal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalJson = document.getElementById('modalJson');
const closeModalBtn = document.getElementById('closeModalBtn');

let currentTasks = [];
let viewMode = 'list';
const apiLogs = [];

const PRIORITY_LABELS = {
  high: 'Ưu tiên cao',
  medium: 'Trung bình',
  low: 'Thấp'
};

const STATUS_LABELS = {
  pending: 'Chờ xử lý',
  'in-progress': 'Đang làm',
  completed: 'Hoàn thành'
};

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'error' : ''}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3800);
}

function logApi(method, url, status, ms) {
  apiLogs.unshift({ method, url, status, ms });
  if (apiLogs.length > 6) apiLogs.pop();

  apiLogList.innerHTML = apiLogs
    .map((entry) => {
      const cls = entry.status >= 400 ? 'log-err' : 'log-ok';
      return `
      <div class="api-log-row">
        <span>${escapeHtml(entry.method)} ${escapeHtml(entry.url)}</span>
        <span class="${cls}">HTTP ${entry.status} (${entry.ms}ms)</span>
      </div>`;
    })
    .join('');
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDateVN(isoDate) {
  if (!isoDate) return '';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('vi-VN');
}

function getDueBadge(isoDate, status) {
  if (status === 'completed' || !isoDate) return '';
  const due = new Date(isoDate);
  const now = new Date();
  due.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);
  const diffDays = Math.round((due - now) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return `<span class="due-badge due-overdue">Quá hạn ${Math.abs(diffDays)} ngày</span>`;
  }
  if (diffDays <= 2) {
    return `<span class="due-badge due-soon">${diffDays === 0 ? 'Hạn hôm nay' : `Còn ${diffDays} ngày`}</span>`;
  }
  return `<span class="due-badge due-ok">Còn ${diffDays} ngày</span>`;
}

async function apiFetch(url, options = {}) {
  const start = performance.now();
  const res = await fetch(url, options);
  const ms = Math.round(performance.now() - start);
  const json = await res.json();
  logApi(options.method || 'GET', url, res.status, ms);
  return { res, json };
}

async function fetchStatsOverview() {
  const res = await fetch('/api/tasks');
  const json = await res.json();
  if (!json.success) return;

  const all = json.data;
  const total = all.length;
  const pending = all.filter((t) => t.status === 'pending').length;
  const inProgress = all.filter((t) => t.status === 'in-progress').length;
  const completed = all.filter((t) => t.status === 'completed').length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statPending').textContent = pending;
  document.getElementById('statInProgress').textContent = inProgress;
  document.getElementById('statCompleted').textContent = completed;
  document.getElementById('progressPct').textContent = `${pct}%`;
  document.getElementById('progressFill').style.width = `${pct}%`;
  document.getElementById('progressDetail').textContent = `${completed} / ${total} công việc đã hoàn thành`;
}

async function loadTasks() {
  const params = new URLSearchParams();
  if (filterStatus.value) params.set('status', filterStatus.value);
  if (filterPriority.value) params.set('priority', filterPriority.value);

  const query = params.toString();
  const url = query ? `/api/tasks?${query}` : '/api/tasks';

  const { res, json } = await apiFetch(url);
  if (!res.ok || !json.success) {
    taskContainer.innerHTML = `<div class="empty-box">${escapeHtml(json.message || 'Lỗi tải dữ liệu')}</div>`;
    return;
  }

  currentTasks = json.data;
  renderView();
  await fetchStatsOverview();
}

function getFilteredVisibleTasks() {
  const q = searchInput.value.trim().toLowerCase();
  return currentTasks.filter(
    (t) =>
      !q ||
      t.title.toLowerCase().includes(q) ||
      (t.description && t.description.toLowerCase().includes(q))
  );
}

function renderView() {
  const visible = getFilteredVisibleTasks();
  document.getElementById('showingCount').textContent = `${visible.length} công việc`;

  if (visible.length === 0) {
    taskContainer.innerHTML = `
      <div class="empty-box">
        <p><strong>Không có công việc nào phù hợp.</strong></p>
        <p style="font-size:13px; margin-top:4px;">Hãy thêm công việc mới ở bảng bên trái hoặc bấm "Làm mới".</p>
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

function renderList(visible) {
  const cardsHtml = visible
    .map(
      (t) => `
      <article class="task-item prio-border-${escapeHtml(t.priority)} ${t.status === 'completed' ? 'completed' : ''}">
        <div class="task-top">
          <div class="task-title">${escapeHtml(t.title)}</div>
          <div class="badges">
            ${getDueBadge(t.dueDate, t.status)}
            <span class="pill prio-${escapeHtml(t.priority)}">${PRIORITY_LABELS[t.priority] || t.priority}</span>
            <span class="pill stat-${escapeHtml(t.status)}">${STATUS_LABELS[t.status] || t.status}</span>
          </div>
        </div>
        <p class="task-desc">${escapeHtml(t.description || 'Không có mô tả chi tiết.')}</p>
        <div class="task-bottom">
          <div class="task-meta">
            <span>Hạn: <strong>${formatDateVN(t.dueDate)}</strong></span>
            <span>ID: <code>${escapeHtml(t._id)}</code></span>
          </div>
          <div class="task-actions">
            ${
              t.status !== 'completed'
                ? `<button class="btn-sm btn-done" onclick="changeStatus('${t._id}', 'completed')">Hoàn thành</button>`
                : `<button class="btn-sm btn-detail" onclick="changeStatus('${t._id}', 'in-progress')">Làm lại</button>`
            }
            <button class="btn-sm btn-detail" onclick="viewDetail('${t._id}')">JSON</button>
            <button class="btn-sm btn-edit" onclick="startEdit('${t._id}')">Sửa</button>
            <button class="btn-sm btn-del" onclick="deleteTask('${t._id}', '${escapeHtml(t.title).replace(/'/g, "\\'")}')">Xóa</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  taskContainer.innerHTML = `<div class="task-list">${cardsHtml}</div>`;
}

function renderKanban(visible) {
  const columns = [
    { key: 'pending', title: 'Chờ xử lý', next: 'in-progress', nextLabel: '→ Bắt đầu' },
    { key: 'in-progress', title: 'Đang thực hiện', next: 'completed', nextLabel: '✓ Hoàn thành' },
    { key: 'completed', title: 'Đã hoàn thành', next: 'pending', nextLabel: '↺ Mở lại' }
  ];

  const colsHtml = columns
    .map((col) => {
      const colTasks = visible.filter((t) => t.status === col.key);
      const cards = colTasks
        .map(
          (t) => `
          <div class="kanban-card">
            <div class="kanban-card-title">${escapeHtml(t.title)}</div>
            <div class="badges" style="margin-bottom:6px;">
              <span class="pill prio-${escapeHtml(t.priority)}">${PRIORITY_LABELS[t.priority]}</span>
              ${getDueBadge(t.dueDate, t.status)}
            </div>
            <div style="font-size:12px; color:var(--light);">Hạn: ${formatDateVN(t.dueDate)}</div>
            <div class="kanban-card-actions">
              <button class="btn-sm btn-done" onclick="changeStatus('${t._id}', '${col.next}')">${col.nextLabel}</button>
              <button class="btn-sm btn-edit" onclick="startEdit('${t._id}')">Sửa</button>
              <button class="btn-sm btn-del" onclick="deleteTask('${t._id}', '${escapeHtml(t.title).replace(/'/g, "\\'")}')">Xóa</button>
            </div>
          </div>
        `
        )
        .join('');

      return `
        <div class="kanban-col">
          <div class="kanban-col-head">
            <span>${col.title}</span>
            <span class="kpi-tag">${colTasks.length}</span>
          </div>
          ${cards || '<div style="font-size:12px; color:var(--light); text-align:center; padding:20px 0;">Trống</div>'}
        </div>
      `;
    })
    .join('');

  taskContainer.innerHTML = `<div class="kanban-grid">${colsHtml}</div>`;
}

function resetFormMode() {
  taskForm.reset();
  taskIdInput.value = '';
  formModeBadge.textContent = 'THÊM CÔNG VIỆC MỚI';
  formTitle.textContent = 'Tạo công việc mới';
  submitBtn.textContent = '+ Lưu vào MongoDB';
  cancelEditBtn.style.display = 'none';
}

taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = taskIdInput.value.trim();

  const payload = {
    title: titleInput.value,
    description: descInput.value,
    dueDate: dueDateInput.value,
    priority: priorityInput.value,
    status: statusInput.value
  };

  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/tasks/${encodeURIComponent(id)}` : '/api/tasks';

  const { res, json } = await apiFetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok || !json.success) {
    showToast(`HTTP ${res.status}: ${json.message}`, 'error');
    return;
  }

  showToast(json.message || 'Đã lưu vào MongoDB!', 'success');
  resetFormMode();
  await loadTasks();
});

window.startEdit = (id) => {
  const task = currentTasks.find((t) => t._id === id);
  if (!task) return;

  taskIdInput.value = task._id;
  titleInput.value = task.title;
  descInput.value = task.description || '';
  dueDateInput.value = task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : '';
  priorityInput.value = task.priority;
  statusInput.value = task.status;

  formModeBadge.textContent = 'CẬP NHẬT CÔNG VIỆC';
  formTitle.textContent = 'Chỉnh sửa công việc';
  submitBtn.textContent = 'Cập nhật MongoDB';
  cancelEditBtn.style.display = 'inline-flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.changeStatus = async (id, nextStatus) => {
  const url = `/api/tasks/${encodeURIComponent(id)}`;
  const { res, json } = await apiFetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: nextStatus })
  });

  if (res.ok && json.success) {
    showToast(`Đã chuyển trạng thái -> ${STATUS_LABELS[nextStatus]}`, 'success');
    await loadTasks();
  }
};

window.deleteTask = async (id, title) => {
  if (!confirm(`Bạn có chắc muốn xóa công việc "${title}" khỏi MongoDB?`)) return;

  const url = `/api/tasks/${encodeURIComponent(id)}`;
  const { res, json } = await apiFetch(url, { method: 'DELETE' });

  if (res.ok && json.success) {
    showToast(json.message || 'Đã xóa khỏi MongoDB!', 'success');
    if (taskIdInput.value === id) resetFormMode();
    await loadTasks();
  }
};

window.viewDetail = async (id) => {
  const url = `/api/tasks/${encodeURIComponent(id)}`;
  const { res, json } = await apiFetch(url);

  if (res.ok && json.success) {
    modalTitle.textContent = json.data.title;
    modalMeta.textContent = `HTTP ${res.status} · ID: ${json.data._id}`;
    modalJson.textContent = JSON.stringify(json, null, 2);
    detailModal.classList.add('open');
  }
};

testBadApiBtn.addEventListener('click', async () => {
  const { res, json } = await apiFetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '', dueDate: 'invalid', priority: 'urgent' })
  });
  showToast(`Test Validation HTTP ${res.status}: ${json.message}`, 'error');
});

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

// Dark/Light theme persistence
if (localStorage.getItem('tf_theme') === 'dark') {
  document.body.classList.add('dark');
  themeToggleBtn.textContent = 'Chế độ Sáng';
}

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('tf_theme', isDark ? 'dark' : 'light');
  themeToggleBtn.textContent = isDark ? 'Chế độ Sáng' : 'Chế độ Tối';
});

closeModalBtn.addEventListener('click', () => detailModal.classList.remove('open'));
detailModal.addEventListener('click', (e) => {
  if (e.target === detailModal) detailModal.classList.remove('open');
});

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

const defaultDate = new Date();
defaultDate.setDate(defaultDate.getDate() + 3);
dueDateInput.value = defaultDate.toISOString().slice(0, 10);

loadTasks();
