const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_ACCESS_CODE = process.env.ADMIN_ACCESS_CODE || 'admin123';

// Bộ nhớ tạm lưu thống kê và nhật ký truy cập trong phiên chạy của server
const monitorState = {
  totalRequests: 0,
  statusCounts: {
    200: 0,
    403: 0,
    404: 0
  },
  routeCounts: {},
  logs: []
};

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTime(date = new Date()) {
  return date.toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour12: false
  });
}

// =========================================================================
// MIDDLEWARE 1: Phục vụ tệp tĩnh (CSS) trước khi đếm request trang
// =========================================================================
app.use(express.static(path.join(__dirname, 'public')));

// =========================================================================
// MIDDLEWARE 2: Đếm số lượng yêu cầu gửi đến máy chủ
// =========================================================================
app.use((req, res, next) => {
  if (req.path === '/favicon.ico') return next();

  monitorState.totalRequests += 1;
  const routeKey = req.path;
  monitorState.routeCounts[routeKey] = (monitorState.routeCounts[routeKey] || 0) + 1;
  next();
});

// =========================================================================
// MIDDLEWARE 3: Ghi nhật ký gồm thời gian, phương thức HTTP và đường dẫn
// =========================================================================
app.use((req, res, next) => {
  if (req.path === '/favicon.ico') return next();

  const startTime = Date.now();
  const timestamp = formatTime(new Date());

  res.on('finish', () => {
    const durationMs = Date.now() - startTime;
    const statusCode = res.statusCode;

    if (monitorState.statusCounts[statusCode] !== undefined) {
      monitorState.statusCounts[statusCode] += 1;
    }

    const logLine = `[${timestamp}] ${req.method} ${req.originalUrl} -> HTTP ${statusCode} (${durationMs}ms) | Total Requests: ${monitorState.totalRequests}`;
    // Xuất log ra stdout để quan sát trên Terminal (localhost) và Server Logs (Vercel)
    console.log(logLine);

    monitorState.logs.unshift({
      timestamp,
      method: req.method,
      url: req.originalUrl,
      status: statusCode,
      durationMs
    });

    if (monitorState.logs.length > 50) {
      monitorState.logs.pop();
    }
  });

  next();
});

// =========================================================================
// MIDDLEWARE 4: Kiểm soát truy cập trang quản trị (/admin) bằng mã giả lập
// =========================================================================
function checkAdminAuth(req, res, next) {
  const providedCode = req.query.code || req.query.token || req.headers['x-access-token'];

  if (providedCode === ADMIN_ACCESS_CODE) {
    return next();
  }

  const reason = providedCode
    ? `Mã truy cập "${escapeHtml(providedCode)}" không chính xác.`
    : 'Thiếu mã truy cập quản trị.';

  return res.status(403).send(
    renderLayout({
      title: '403 - Truy cập bị từ chối',
      activePath: '/admin',
      content: `
        <section class="card danger">
          <span class="badge err">HTTP 403 FORBIDDEN</span>
          <div class="error-code warn-color">403</div>
          <h1>Truy cập trang quản trị bị từ chối</h1>
          <p>${reason}</p>
          <p>Vui lòng nhập mã truy cập giả lập (mặc định: <code>${ADMIN_ACCESS_CODE}</code>) hoặc truy cập qua <code>/admin?code=${ADMIN_ACCESS_CODE}</code>.</p>

          <form class="inline-form" action="/admin" method="get">
            <input type="password" name="code" placeholder="Nhập mã truy cập (vd: admin123)..." required />
            <button class="btn" type="submit">Xác thực vào /admin</button>
          </form>

          <a class="btn btn-dark" href="/">← Quay về Trang chủ</a>
        </section>
      `
    })
  );
}

function renderLayout({ title, activePath, content }) {
  const navItems = [
    { path: '/', label: 'Trang chủ' },
    { path: '/news', label: 'Tin tức' },
    { path: '/stats', label: 'Thống kê (/stats)' },
    { path: '/admin', label: 'Quản trị (/admin)' }
  ];

  const navHtml = navItems
    .map((item) => {
      const cls = item.path === activePath ? 'class="active"' : '';
      return `<li><a href="${item.path}" ${cls}>${item.label}</a></li>`;
    })
    .join('\n          ');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} | Hệ thống giám sát truy cập</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <header>
    <nav class="navbar">
      <a class="brand" href="/">ACCESS MONITOR <span>Express Middleware</span></a>
      <ul class="nav-links">
          ${navHtml}
      </ul>
    </nav>
  </header>

  <main>
    ${content}
  </main>

  <footer>
    &copy; 2026 Bo Mang Quốc Hoàng (CĐ-CNTT18B13) · Bài 03: Hệ thống giám sát truy cập
  </footer>
</body>
</html>`;
}

// 1. Trang chủ (/) - HTTP 200
app.get('/', (req, res) => {
  res.status(200).send(
    renderLayout({
      title: 'Trang chủ',
      activePath: '/',
      content: `
        <section class="card">
          <span class="badge ok">HTTP 200 OK · HỆ THỐNG ĐANG HOẠT ĐỘNG</span>
          <h1>Hệ thống Giám sát Truy cập (Access Monitor)</h1>
          <p>Ứng dụng minh họa cách xây dựng và kết hợp các <strong>Middleware</strong> trong Express.js để ghi nhật ký, đếm lưu lượng và kiểm soát quyền truy cập.</p>

          <div class="stat-grid">
            <div class="stat-box">
              <div class="stat-label">Tổng số yêu cầu đã nhận</div>
              <div class="stat-value blue">${monitorState.totalRequests}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Mã truy cập Admin giả lập</div>
              <div class="stat-value" style="font-size:22px; padding-top:6px;"><code>${ADMIN_ACCESS_CODE}</code></div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Số bản ghi Log hiện có</div>
              <div class="stat-value green">${monitorState.logs.length}</div>
            </div>
          </div>

          <h2>Kiểm thử nhanh các trạng thái HTTP</h2>
          <div class="quick-actions">
            <a class="btn" href="/news">Truy cập /news (200)</a>
            <a class="btn" href="/stats">Xem thống kê /stats (200)</a>
            <a class="btn btn-dark" href="/admin">Vào /admin không mã (403)</a>
            <a class="btn" href="/admin?code=${ADMIN_ACCESS_CODE}">Vào /admin có mã (200)</a>
            <a class="btn btn-dark" href="/khong-ton-tai">Thử đường dẫn sai (404)</a>
          </div>
        </section>
      `
    })
  );
});

// 2. Trang Tin tức (/news) - HTTP 200
app.get('/news', (req, res) => {
  const articles = [
    {
      title: 'Express Middleware hoạt động như thế nào?',
      date: '05/12/2026',
      summary: 'Middleware là các hàm trung gian nhận đối tượng req, res và next() để xử lý log, đếm request hoặc xác thực trước khi đi tới Route đích.'
    },
    {
      title: 'Phân biệt mã trạng thái HTTP 200, 403 và 404',
      date: '05/12/2026',
      summary: '200 OK báo thành công, 403 Forbidden từ chối truy cập do thiếu quyền hợp lệ, và 404 Not Found khi tài nguyên không tồn tại.'
    },
    {
      title: 'Theo dõi Server Logs trên Vercel Dashboard',
      date: '05/12/2026',
      summary: 'Mọi câu lệnh console.log() từ Middleware ghi nhật ký sẽ được hiển thị theo thời gian thực tại mục Logs trên Vercel.'
    }
  ];

  const newsHtml = articles
    .map(
      (a) => `
      <article class="news-item">
        <div class="news-meta">Ngày đăng: ${a.date} · Chuyên mục Hệ thống</div>
        <h3>${a.title}</h3>
        <p>${a.summary}</p>
      </article>
    `
    )
    .join('');

  res.status(200).send(
    renderLayout({
      title: 'Tin tức',
      activePath: '/news',
      content: `
        <section class="card">
          <span class="badge ok">HTTP 200 OK · TRANG TIN TỨC</span>
          <h1>Bản tin Công nghệ &amp; Hệ thống</h1>
          <p>Trang tin tức công khai phục vụ người dùng đọc bài và tạo dữ liệu nhật ký truy cập cho máy chủ.</p>
          <div class="news-grid">${newsHtml}</div>
        </section>
      `
    })
  );
});

// 3. Trang Thống kê (/stats) - HTTP 200
app.get('/stats', (req, res) => {
  const routeRows = Object.entries(monitorState.routeCounts)
    .map(
      ([route, count]) => `
      <tr>
        <td><code>${escapeHtml(route)}</code></td>
        <td><strong>${count}</strong> lượt</td>
      </tr>
    `
    )
    .join('');

  const logRows = monitorState.logs
    .slice(0, 15)
    .map((log) => {
      const statusCls =
        log.status === 200 ? 'status-200' : log.status === 403 ? 'status-403' : 'status-404';
      return `
      <tr>
        <td>${escapeHtml(log.timestamp)}</td>
        <td><span class="method-pill">${escapeHtml(log.method)}</span></td>
        <td><code>${escapeHtml(log.url)}</code></td>
        <td><span class="status-pill ${statusCls}">HTTP ${log.status}</span></td>
        <td>${log.durationMs} ms</td>
      </tr>
    `;
    })
    .join('');

  res.status(200).send(
    renderLayout({
      title: 'Thống kê truy cập',
      activePath: '/stats',
      content: `
        <section class="card">
          <span class="badge ok">HTTP 200 OK · BÁO CÁO LƯU LƯỢNG</span>
          <h1>Thống kê yêu cầu gửi đến máy chủ</h1>
          <div class="stat-grid">
            <div class="stat-box">
              <div class="stat-label">Tổng số yêu cầu</div>
              <div class="stat-value blue">${monitorState.totalRequests}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Thành công (HTTP 200)</div>
              <div class="stat-value green">${monitorState.statusCounts[200]}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Từ chối (HTTP 403)</div>
              <div class="stat-value amber">${monitorState.statusCounts[403]}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Không tìm thấy (HTTP 404)</div>
              <div class="stat-value red">${monitorState.statusCounts[404]}</div>
            </div>
          </div>

          <h2>Thống kê theo từng đường dẫn</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Đường dẫn</th><th>Số lượt truy cập</th></tr>
              </thead>
              <tbody>${routeRows || '<tr><td colspan="2">Chưa có dữ liệu</td></tr>'}</tbody>
            </table>
          </div>

          <h2>Nhật ký truy cập gần nhất (Thời gian · Phương thức · Đường dẫn)</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>Phương thức</th>
                  <th>Đường dẫn</th>
                  <th>Trạng thái</th>
                  <th>Thời gian xử lý</th>
                </tr>
              </thead>
              <tbody>${logRows || '<tr><td colspan="5">Chưa có log nào</td></tr>'}</tbody>
            </table>
          </div>
        </section>
      `
    })
  );
});

// 4. Trang Quản trị (/admin) - Bảo vệ bởi checkAdminAuth (200 nếu hợp lệ, 403 nếu sai/thiếu mã)
app.get('/admin', checkAdminAuth, (req, res) => {
  const recentLogs = monitorState.logs
    .slice(0, 10)
    .map(
      (log) =>
        `<li><code>[${escapeHtml(log.timestamp)}]</code> <strong>${escapeHtml(log.method)}</strong> <code>${escapeHtml(log.url)}</code> → HTTP ${log.status}</li>`
    )
    .join('');

  res.status(200).send(
    renderLayout({
      title: 'Trang quản trị',
      activePath: '/admin',
      content: `
        <section class="card success">
          <span class="badge ok">HTTP 200 OK · XÁC THỰC ADMIN THÀNH CÔNG</span>
          <h1>Bảng điều khiển Quản trị Hệ thống</h1>
          <p>Bạn đã vượt qua Middleware kiểm soát truy cập bằng mã hợp lệ (<code>${ADMIN_ACCESS_CODE}</code>).</p>

          <div class="stat-grid">
            <div class="stat-box">
              <div class="stat-label">Tổng lượt truy cập hệ thống</div>
              <div class="stat-value blue">${monitorState.totalRequests}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Số lần bị chặn (403)</div>
              <div class="stat-value amber">${monitorState.statusCounts[403]}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Số lỗi trang (404)</div>
              <div class="stat-value red">${monitorState.statusCounts[404]}</div>
            </div>
          </div>

          <h2>Dữ liệu Server Logs mới nhất</h2>
          <ul style="padding-left:20px; line-height:1.9; color:#334155;">
            ${recentLogs || '<li>Đang ghi nhận log truy cập đầu tiên...</li>'}
          </ul>
          <br />
          <a class="btn" href="/stats">Xem bảng thống kê chi tiết</a>
        </section>
      `
    })
  );
});

// 5. Xử lý đường dẫn không tồn tại - HTTP 404
app.use((req, res) => {
  res.status(404).send(
    renderLayout({
      title: '404 - Không tìm thấy trang',
      activePath: '',
      content: `
        <section class="card danger">
          <span class="badge err">HTTP 404 NOT FOUND</span>
          <div class="error-code">404</div>
          <h1>Không tìm thấy đường dẫn yêu cầu</h1>
          <p>Đường dẫn <code>${escapeHtml(req.originalUrl)}</code> không tồn tại trên hệ thống giám sát.</p>
          <br />
          <a class="btn" href="/">Quay về Trang chủ</a>
        </section>
      `
    })
  );
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Hệ thống giám sát truy cập đang chạy tại http://localhost:${PORT}`);
    console.log(`Mã truy cập quản trị giả lập (/admin?code=...): ${ADMIN_ACCESS_CODE}`);
  });
}

module.exports = app;
