const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Phục vụ tệp tĩnh (CSS) từ thư mục public và đọc dữ liệu form POST
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

const NAV_ITEMS = [
  { path: '/', label: 'Trang chủ' },
  { path: '/about', label: 'Giới thiệu' },
  { path: '/skills', label: 'Kỹ năng' },
  { path: '/hobbies', label: 'Sở thích' },
  { path: '/contact', label: 'Liên hệ' }
];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage({ title, activePath, content }) {
  const navHtml = NAV_ITEMS.map((item) => {
    const isActive = item.path === activePath ? 'class="active"' : '';
    return `<li><a href="${item.path}" ${isActive}>${item.label}</a></li>`;
  }).join('\n          ');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Bo Mang Quốc Hoàng</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <header>
    <nav class="navbar">
      <a class="brand" href="/">Hoàng Dev ·</a>
      <ul class="nav-links">
          ${navHtml}
      </ul>
    </nav>
  </header>

  <main>
    ${content}
  </main>

  <footer>
    &copy; 2026 Bo Mang Quốc Hoàng (CĐ-CNTT18B13) · Xây dựng bằng Node.js &amp; Express Framework
  </footer>
</body>
</html>`;
}

// 1. Route Trang chủ (/)
app.get('/', (req, res) => {
  res.send(
    renderPage({
      title: 'Trang chủ',
      activePath: '/',
      content: `
        <section class="card">
          <span class="badge">XIN CHÀO! TÔI LÀ SINH VIÊN CNTT</span>
          <h1>Bo Mang Quốc Hoàng</h1>
          <p>Chào mừng bạn đến với website giới thiệu cá nhân được xây dựng bằng <strong>Node.js</strong> và <strong>Express Framework</strong>.</p>
          <p>Tôi hiện là sinh viên lớp <strong>CĐ-CNTT18B</strong> (Mã sinh viên: <strong>CĐ-CNTT18B13</strong>), đang theo học và thực hành lập trình ứng dụng Web phía máy chủ (Backend).</p>

          <div class="grid">
            <div class="box">
              <h3>Giới thiệu</h3>
              <p>Tìm hiểu thông tin cá nhân, quá trình học tập và định hướng phát triển nghề nghiệp.</p>
              <a class="btn" href="/about">Xem thêm</a>
            </div>
            <div class="box">
              <h3>Kỹ năng</h3>
              <p>Tổng hợp các ngôn ngữ lập trình, framework và công cụ làm việc thực tế.</p>
              <a class="btn" href="/skills">Xem kỹ năng</a>
            </div>
            <div class="box">
              <h3>Sở thích</h3>
              <p>Những hoạt động yêu thích giúp cân bằng giữa học tập, sáng tạo và giải trí.</p>
              <a class="btn" href="/hobbies">Khám phá</a>
            </div>
          </div>
        </section>
      `
    })
  );
});

// 2. Route Giới thiệu (/about)
app.get('/about', (req, res) => {
  res.send(
    renderPage({
      title: 'Giới thiệu',
      activePath: '/about',
      content: `
        <section class="card">
          <span class="badge">THÔNG TIN CÁ NHÂN</span>
          <h1>Giới thiệu bản thân</h1>
          <p>Tôi yêu thích lập trình web và xây dựng các hệ thống API gọn nhẹ, hiệu quả với nền tảng JavaScript/Node.js.</p>
          <ul class="info-list">
            <li><strong>Họ và tên:</strong> Bo Mang Quốc Hoàng</li>
            <li><strong>Mã sinh viên:</strong> CĐ-CNTT18B13</li>
            <li><strong>Chuyên ngành:</strong> Công nghệ Thông tin</li>
            <li><strong>Định hướng:</strong> Lập trình viên Web Backend (Node.js, Express, MongoDB)</li>
            <li><strong>Mục tiêu:</strong> Làm chủ kiến trúc MVC, RESTful API và triển khai ứng dụng thực tế lên môi trường Cloud.</li>
          </ul>
        </section>
      `
    })
  );
});

// 3. Route Kỹ năng (/skills)
app.get('/skills', (req, res) => {
  const skills = [
    { name: 'HTML5 & CSS3 (Giao diện Web)', level: 85 },
    { name: 'JavaScript (ES6+)', level: 80 },
    { name: 'Node.js & File System / HTTP', level: 78 },
    { name: 'Express.js Framework (Routing, Middleware, MVC)', level: 82 },
    { name: 'Cơ sở dữ liệu MongoDB (CRUD, Aggregation)', level: 75 },
    { name: 'Git & GitHub (Quản lý mã nguồn)', level: 80 }
  ];

  const skillsHtml = skills
    .map(
      (s) => `
      <div class="skill-item">
        <div class="skill-header">
          <span>${s.name}</span>
          <span>${s.level}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${s.level}%"></div>
        </div>
      </div>
    `
    )
    .join('');

  res.send(
    renderPage({
      title: 'Kỹ năng',
      activePath: '/skills',
      content: `
        <section class="card">
          <span class="badge">CHUYÊN MÔN &amp; CÔNG NGHỆ</span>
          <h1>Kỹ năng lập trình</h1>
          <p>Các công nghệ và kỹ năng tôi đã tích lũy trong quá trình học tập và thực hành:</p>
          ${skillsHtml}
        </section>
      `
    })
  );
});

// 4. Route Sở thích (/hobbies)
app.get('/hobbies', (req, res) => {
  res.send(
    renderPage({
      title: 'Sở thích',
      activePath: '/hobbies',
      content: `
        <section class="card">
          <span class="badge">CUỘC SỐNG &amp; ĐAM MÊ</span>
          <h1>Sở thích cá nhân</h1>
          <p>Ngoài thời gian học tập và viết code, tôi thường dành thời gian cho các hoạt động sau:</p>
          <div class="grid">
            <div class="box">
              <h3>Lập trình &amp; Công nghệ mới</h3>
              <p>Tìm hiểu các thư viện Node.js, tối ưu hiệu năng Web Server và tự động hóa tác vụ.</p>
            </div>
            <div class="box">
              <h3>Đọc tài liệu kỹ thuật</h3>
              <p>Cập nhật kiến thức về kiến trúc phần mềm, cơ sở dữ liệu NoSQL và triển khai Cloud.</p>
            </div>
            <div class="box">
              <h3>Nghe nhạc &amp; Giải trí</h3>
              <p>Nghe nhạc thư giãn khi code để giữ tinh thần thoải mái và tập trung cao độ.</p>
            </div>
            <div class="box">
              <h3>Thể thao</h3>
              <p>Chạy bộ và chơi cầu lông để rèn luyện sức khỏe sau giờ học tập căng thẳng.</p>
            </div>
          </div>
        </section>
      `
    })
  );
});

// 5. Route Liên hệ (/contact)
app.get('/contact', (req, res) => {
  res.send(
    renderPage({
      title: 'Liên hệ',
      activePath: '/contact',
      content: `
        <section class="card">
          <span class="badge">KẾT NỐI VỚI TÔI</span>
          <h1>Thông tin liên hệ</h1>
          <ul class="info-list">
            <li><strong>Sinh viên:</strong> Bo Mang Quốc Hoàng</li>
            <li><strong>Email:</strong> bomangquochoang@example.com</li>
            <li><strong>GitHub:</strong> github.com/BoMangQuocHoang</li>
            <li><strong>Địa chỉ:</strong> Việt Nam</li>
          </ul>

          <h2>Gửi tin nhắn nhanh</h2>
          <form class="contact-form" action="/contact" method="post">
            <label for="senderName">Họ và tên của bạn:</label>
            <input type="text" id="senderName" name="senderName" placeholder="Nhập họ tên..." required />

            <label for="message">Lời nhắn:</label>
            <textarea id="message" name="message" rows="3" placeholder="Nhập nội dung liên hệ..." required></textarea>

            <button class="btn" type="submit">Gửi liên hệ</button>
          </form>
        </section>
      `
    })
  );
});

app.post('/contact', (req, res) => {
  const senderName = escapeHtml(req.body.senderName || 'Bạn');
  res.send(
    renderPage({
      title: 'Liên hệ',
      activePath: '/contact',
      content: `
        <section class="card">
          <span class="badge">KẾT NỐI VỚI TÔI</span>
          <h1>Thông tin liên hệ</h1>
          <div class="alert-success">
            Cảm ơn <strong>${senderName}</strong>! Tin nhắn của bạn đã được ghi nhận thành công.
          </div>
          <a class="btn" href="/contact">Quay lại trang liên hệ</a>
        </section>
      `
    })
  );
});

// 6. Xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).send(
    renderPage({
      title: '404 - Không tìm thấy trang',
      activePath: '',
      content: `
        <section class="card error-card">
          <span class="badge">LỖI TRUY CẬP</span>
          <div class="error-code">404</div>
          <h1>Không tìm thấy trang</h1>
          <p>Đường dẫn <code>${escapeHtml(req.originalUrl)}</code> không tồn tại trên hệ thống.</p>
          <p>Vui lòng kiểm tra lại URL hoặc sử dụng thanh menu để chuyển trang.</p>
          <br />
          <a class="btn" href="/">Quay về Trang chủ</a>
        </section>
      `
    })
  );
});

app.listen(PORT, () => {
  console.log(`Website giới thiệu cá nhân đang chạy tại http://localhost:${PORT}`);
});
