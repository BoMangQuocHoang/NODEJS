const express = require('express');
const path = require('path');
const products = require('./data/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatPrice(price) {
  return Number(price).toLocaleString('vi-VN') + ' ₫';
}

function categoryClass(category) {
  if (category === 'Xe số') return 'xe-so';
  if (category === 'Xe côn tay') return 'xe-con-tay';
  return '';
}

function renderLayout({ title, activeTab = 'products', content }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} | Honda Motorbike Catalog</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <header>
    <nav class="navbar">
      <a class="brand" href="/products">HONDA MOTO <span>Tra cứu xe gắn máy</span></a>
      <ul class="nav-links">
        <li><a href="/products" class="${activeTab === 'products' ? 'active' : ''}">Tất cả xe (${products.length})</a></li>
        <li><a href="/filter?maxPrice=25000000" class="${activeTab === 'under25' ? 'active' : ''}">Dưới 25 triệu</a></li>
        <li><a href="/filter?maxPrice=45000000" class="${activeTab === 'under45' ? 'active' : ''}">Dưới 45 triệu</a></li>
        <li><a href="/search?name=SH" class="${activeTab === 'sh' ? 'active' : ''}">Dòng SH</a></li>
      </ul>
    </nav>
  </header>

  <main>
    ${content}
  </main>

  <footer>
    &copy; 2026 Bo Mang Quốc Hoàng (CĐ-CNTT18B13) · Website tra cứu xe gắn máy Honda · Express Framework
  </footer>
</body>
</html>`;
}

function renderToolbar({ heading, count, searchName = '', maxPrice = '' }) {
  return `
    <section class="toolbar-card">
      <div class="toolbar-header">
        <h1>${escapeHtml(heading)}</h1>
        <span class="count-badge">Tìm thấy ${count} mẫu xe</span>
      </div>

      <div class="forms-row">
        <form class="search-form" action="/search" method="get">
          <input type="text" name="name" value="${escapeHtml(searchName)}" placeholder="Tìm theo tên xe (vd: Wave, Vision, Air Blade, SH)..." />
          <button class="btn" type="submit">Tìm kiếm</button>
        </form>

        <form class="search-form" action="/filter" method="get">
          <input type="number" name="maxPrice" min="0" step="1000000" value="${escapeHtml(maxPrice)}" placeholder="Lọc theo giá tối đa (VNĐ, vd: 35000000)..." />
          <button class="btn btn-secondary" type="submit">Lọc giá</button>
        </form>
      </div>

      <div class="quick-filters">
        <span>Gợi ý nhanh:</span>
        <a class="chip" href="/products">Tất cả</a>
        <a class="chip" href="/search?name=Wave">Tìm "Wave"</a>
        <a class="chip" href="/search?name=Air%20Blade">Tìm "Air Blade"</a>
        <a class="chip" href="/filter?maxPrice=25000000">Giá ≤ 25 triệu</a>
        <a class="chip" href="/filter?maxPrice=45000000">Giá ≤ 45 triệu</a>
        <a class="chip" href="/filter?maxPrice=60000000">Giá ≤ 60 triệu</a>
      </div>
    </section>
  `;
}

function renderProductList(list) {
  if (list.length === 0) {
    return `
      <section class="empty-card">
        <div class="empty-code">Không tìm thấy</div>
        <h2>Không có mẫu xe Honda nào phù hợp</h2>
        <p>Vui lòng thử từ khóa khác (như Wave, Vision, LEAD, Air Blade, SH, Winner) hoặc tăng mức giá tối đa.</p>
        <a class="btn" href="/products">Xem toàn bộ danh sách xe</a>
      </section>
    `;
  }

  const cards = list
    .map(
      (p) => `
      <article class="product-card">
        <div>
          <div class="card-top">
            <span class="product-id">${escapeHtml(p.id)}</span>
            <span class="category-badge ${categoryClass(p.category)}">${escapeHtml(p.category)}</span>
          </div>
          <div class="product-thumb">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          </div>
          <h2>${escapeHtml(p.name)}</h2>
          <p class="product-desc">${escapeHtml(p.description)}</p>
        </div>
        <div>
          <div class="price">${formatPrice(p.price)}</div>
          <a class="btn" href="/products/${encodeURIComponent(p.id)}" style="width:100%;">Xem chi tiết</a>
        </div>
      </article>
    `
    )
    .join('');

  return `<section class="product-grid">${cards}</section>`;
}

// Trang gốc chuyển hướng về danh sách sản phẩm /products
app.get('/', (req, res) => {
  res.redirect('/products');
});

// 1. Hiển thị danh sách toàn bộ sản phẩm xe gắn máy Honda tại /products
app.get('/products', (req, res) => {
  const toolbar = renderToolbar({
    heading: 'Danh mục xe gắn máy Honda',
    count: products.length
  });
  const grid = renderProductList(products);

  res.send(
    renderLayout({
      title: 'Danh sách xe gắn máy Honda',
      activeTab: 'products',
      content: toolbar + grid
    })
  );
});

// 2. Xem chi tiết sản phẩm tại /products/:id
app.get('/products/:id', (req, res) => {
  const targetId = req.params.id.trim().toLowerCase();
  const product = products.find((p) => p.id.toLowerCase() === targetId);

  if (!product) {
    return res.status(404).send(
      renderLayout({
        title: 'Không tìm thấy sản phẩm',
        activeTab: '',
        content: `
          <section class="empty-card">
            <div class="empty-code">404</div>
            <h2>Không tìm thấy sản phẩm có mã "${escapeHtml(req.params.id)}"</h2>
            <p>Mã xe không tồn tại trong hệ thống tra cứu xe gắn máy Honda.</p>
            <a class="btn" href="/products">Quay lại danh sách sản phẩm</a>
          </section>
        `
      })
    );
  }

  res.send(
    renderLayout({
      title: product.name,
      activeTab: 'products',
      content: `
        <section class="detail-card">
          <div class="card-top">
            <span class="product-id">Mã sản phẩm: ${escapeHtml(product.id)}</span>
            <span class="category-badge ${categoryClass(product.category)}">${escapeHtml(product.category)}</span>
          </div>
          <div class="detail-hero">
            <div class="detail-image-box">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
            </div>
            <div>
              <h1>${escapeHtml(product.name)}</h1>
              <div class="detail-price">Giá đề xuất: ${formatPrice(product.price)}</div>
              <p>${escapeHtml(product.description)}</p>
            </div>
          </div>

          <table class="spec-table">
            <tr><th>Mã sản phẩm</th><td>${escapeHtml(product.id)}</td></tr>
            <tr><th>Tên dòng xe</th><td>${escapeHtml(product.name)}</td></tr>
            <tr><th>Danh mục</th><td>${escapeHtml(product.category)}</td></tr>
            <tr><th>Giá bán đề xuất</th><td><strong>${formatPrice(product.price)}</strong></td></tr>
            <tr><th>Động cơ</th><td>${escapeHtml(product.engine)}</td></tr>
            <tr><th>Mức tiêu thụ nhiên liệu</th><td>${escapeHtml(product.fuel)}</td></tr>
            <tr><th>Tùy chọn màu sắc</th><td>${escapeHtml(product.colors)}</td></tr>
          </table>

          <a class="btn" href="/products">← Quay lại danh sách xe</a>
        </section>
      `
    })
  );
});

// 3. Tìm kiếm sản phẩm theo tên tại /search?name=...
app.get('/search', (req, res) => {
  const rawName = (req.query.name || '').trim();

  if (!rawName) {
    return res.status(400).send(
      renderLayout({
        title: 'Thiếu từ khóa tìm kiếm',
        activeTab: '',
        content: `
          ${renderToolbar({ heading: 'Tìm kiếm theo tên xe', count: 0 })}
          <section class="empty-card">
            <div class="empty-code">!</div>
            <h2>Vui lòng nhập từ khóa tên xe cần tìm</h2>
            <p>Ví dụ truy cập: <code>/search?name=Wave</code> hoặc <code>/search?name=Vision</code>.</p>
            <a class="btn" href="/products">Xem toàn bộ sản phẩm</a>
          </section>
        `
      })
    );
  }

  const keyword = rawName.toLowerCase();
  const matched = products.filter((p) => p.name.toLowerCase().includes(keyword));
  const status = matched.length === 0 ? 404 : 200;

  res.status(status).send(
    renderLayout({
      title: `Tìm kiếm: ${rawName}`,
      activeTab: keyword === 'sh' ? 'sh' : '',
      content:
        renderToolbar({
          heading: `Kết quả tìm kiếm cho "${rawName}"`,
          count: matched.length,
          searchName: rawName
        }) + renderProductList(matched)
    })
  );
});

// 4. Lọc sản phẩm theo giá tối đa tại /filter?maxPrice=...
app.get('/filter', (req, res) => {
  const rawPrice = req.query.maxPrice;
  const maxPrice = Number(rawPrice);

  if (rawPrice === undefined || String(rawPrice).trim() === '' || Number.isNaN(maxPrice) || maxPrice < 0) {
    return res.status(400).send(
      renderLayout({
        title: 'Giá lọc không hợp lệ',
        activeTab: '',
        content: `
          ${renderToolbar({ heading: 'Lọc xe theo mức giá tối đa', count: 0 })}
          <section class="empty-card">
            <div class="empty-code">400</div>
            <h2>Giá trị maxPrice không hợp lệ</h2>
            <p>Vui lòng truyền số tiền hợp lệ lớn hơn hoặc bằng 0. Ví dụ: <code>/filter?maxPrice=35000000</code>.</p>
            <a class="btn" href="/products">Xem toàn bộ sản phẩm</a>
          </section>
        `
      })
    );
  }

  const filtered = products
    .filter((p) => p.price <= maxPrice)
    .sort((a, b) => a.price - b.price);

  const status = filtered.length === 0 ? 404 : 200;
  let activeTab = '';
  if (maxPrice === 25000000) activeTab = 'under25';
  if (maxPrice === 45000000) activeTab = 'under45';

  res.status(status).send(
    renderLayout({
      title: `Xe Honda giá ≤ ${formatPrice(maxPrice)}`,
      activeTab,
      content:
        renderToolbar({
          heading: `Xe gắn máy Honda có giá ≤ ${formatPrice(maxPrice)}`,
          count: filtered.length,
          maxPrice: String(maxPrice)
        }) + renderProductList(filtered)
    })
  );
});

// 5. Xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).send(
    renderLayout({
      title: '404 - Không tìm thấy trang',
      activeTab: '',
      content: `
        <section class="empty-card">
          <div class="empty-code">404</div>
          <h2>Không tìm thấy trang yêu cầu</h2>
          <p>Đường dẫn <code>${escapeHtml(req.originalUrl)}</code> không tồn tại.</p>
          <a class="btn" href="/products">Về trang tra cứu sản phẩm</a>
        </section>
      `
    })
  );
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Website tra cứu xe gắn máy Honda đang chạy tại http://localhost:${PORT}/products`);
  });
}

module.exports = app;
