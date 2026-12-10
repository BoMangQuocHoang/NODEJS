// Dữ liệu mẫu ban đầu gồm 12 quyển sách theo yêu cầu (mã, tên, tác giả, thể loại, năm xuất bản, số lượng)
const books = [
  {
    id: 'S001',
    title: 'Lập trình Node.js & Express Thực Chiến',
    author: 'Nguyễn Minh Tuấn',
    category: 'Công nghệ thông tin',
    year: 2024,
    quantity: 15,
    description: 'Hướng dẫn xây dựng ứng dụng Web Backend với Node.js, Express Framework, Middleware và kiến trúc MVC.'
  },
  {
    id: 'S002',
    title: 'Cơ sở dữ liệu NoSQL MongoDB',
    author: 'Trần Hoàng Nam',
    category: 'Công nghệ thông tin',
    year: 2023,
    quantity: 10,
    description: 'Tổng quan về thiết kế dữ liệu hướng tài liệu, truy vấn CRUD và Aggregation Pipeline trong MongoDB.'
  },
  {
    id: 'S003',
    title: 'Clean Code - Mã nguồn sạch',
    author: 'Robert C. Martin',
    category: 'Kỹ thuật phần mềm',
    year: 2021,
    quantity: 7,
    description: 'Những nguyên tắc vàng giúp lập trình viên viết mã nguồn dễ đọc, dễ bảo trì và ít lỗi.'
  },
  {
    id: 'S004',
    title: 'JavaScript Hiện Đại (ES6+)',
    author: 'Lê Thị Thu Hà',
    category: 'Công nghệ thông tin',
    year: 2024,
    quantity: 12,
    description: 'Cập nhật cú pháp mới, lập trình bất đồng bộ Promise, Async/Await và xử lý dữ liệu mảng chuyên sâu.'
  },
  {
    id: 'S005',
    title: 'Cấu trúc dữ liệu và Giải thuật',
    author: 'Phạm Văn Đức',
    category: 'Khoa học máy tính',
    year: 2022,
    quantity: 9,
    description: 'Trình bày các cấu trúc danh sách, cây, đồ thị cùng các thuật toán sắp xếp và tìm kiếm kinh điển.'
  },
  {
    id: 'S006',
    title: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    category: 'Kỹ năng sống',
    year: 2020,
    quantity: 20,
    description: 'Nghệ thuật thu phục lòng người, giao tiếp hiệu quả và xây dựng các mối quan hệ bền vững.'
  },
  {
    id: 'S007',
    title: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    category: 'Văn học',
    year: 2019,
    quantity: 14,
    description: 'Hành trình theo đuổi ước mơ và khám phá ý nghĩa đích thực của cuộc sống.'
  },
  {
    id: 'S008',
    title: 'Tuổi Trẻ Đáng Giá Bao Nhiêu',
    author: 'Rosie Nguyễn',
    category: 'Kỹ năng sống',
    year: 2021,
    quantity: 6,
    description: 'Chia sẻ kinh nghiệm tự học, đọc sách, đi và trải nghiệm để phát triển bản thân.'
  },
  {
    id: 'S009',
    title: 'Thiết kế Giao diện Web Chuẩn UI/UX',
    author: 'Võ Thành Long',
    category: 'Thiết kế Web',
    year: 2023,
    quantity: 8,
    description: 'Nguyên lý bố cục, màu sắc, typography và trải nghiệm người dùng cho website hiện đại.'
  },
  {
    id: 'S010',
    title: 'Số Đỏ',
    author: 'Vũ Trọng Phụng',
    category: 'Văn học',
    year: 2018,
    quantity: 0,
    description: 'Tác phẩm văn học hiện thực phê phán kinh điển của văn học Việt Nam.'
  },
  {
    id: 'S011',
    title: 'Kiến trúc Hệ thống Phân tán',
    author: 'Martin Kleppmann',
    category: 'Khoa học máy tính',
    year: 2022,
    quantity: 4,
    description: 'Phân tích chuyên sâu về độ tin cậy, khả năng mở rộng và nhất quán dữ liệu trong hệ thống lớn.'
  },
  {
    id: 'S012',
    title: 'Git & GitHub Toàn Tập',
    author: 'Đặng Quốc Bảo',
    category: 'Công nghệ thông tin',
    year: 2024,
    quantity: 18,
    description: 'Hướng dẫn quản lý phiên bản mã nguồn, phân nhánh, gộp nhánh và làm việc nhóm với GitHub.'
  }
];

const CURRENT_YEAR = new Date().getFullYear();

function getAll({ q = '', category = '' } = {}) {
  const keyword = String(q).trim().toLowerCase();
  const cat = String(category).trim().toLowerCase();

  return books.filter((b) => {
    const matchKeyword =
      !keyword ||
      b.title.toLowerCase().includes(keyword) ||
      b.id.toLowerCase().includes(keyword) ||
      b.author.toLowerCase().includes(keyword);

    const matchCategory = !cat || b.category.toLowerCase() === cat;
    return matchKeyword && matchCategory;
  });
}

function getCategories() {
  return [...new Set(books.map((b) => b.category))];
}

function getStats() {
  const totalTitles = books.length;
  const totalCopies = books.reduce((sum, b) => sum + b.quantity, 0);
  const outOfStock = books.filter((b) => b.quantity === 0).length;
  return { totalTitles, totalCopies, outOfStock };
}

function getById(id) {
  const cleanId = String(id || '').trim().toLowerCase();
  return books.find((b) => b.id.toLowerCase() === cleanId) || null;
}

function validateBookData(data, { isEdit = false, currentId = '' } = {}) {
  const id = String(data.id || '').trim().toUpperCase();
  const title = String(data.title || '').trim();
  const author = String(data.author || '').trim();
  const category = String(data.category || '').trim();
  const description = String(data.description || '').trim();

  if (!isEdit) {
    if (!id) {
      throw createValidationError('Vui lòng nhập mã sách (ví dụ: S013).');
    }
    if (!/^[A-Z0-9_-]{2,20}$/.test(id)) {
      throw createValidationError('Mã sách chỉ gồm chữ cái, số, dấu gạch ngang/gạch dưới (2–20 ký tự).');
    }
    if (getById(id)) {
      throw createValidationError(`Mã sách "${id}" đã tồn tại trong thư viện.`);
    }
  }

  if (!title) {
    throw createValidationError('Vui lòng nhập tên sách.');
  }
  if (!author) {
    throw createValidationError('Vui lòng nhập tên tác giả.');
  }
  if (!category) {
    throw createValidationError('Vui lòng nhập thể loại sách.');
  }

  const yearRaw = String(data.year ?? '').trim();
  const year = Number(yearRaw);
  if (!yearRaw || !Number.isInteger(year) || year < 1900 || year > CURRENT_YEAR + 1) {
    throw createValidationError(`Năm xuất bản phải là số nguyên từ 1900 đến ${CURRENT_YEAR + 1}.`);
  }

  const qtyRaw = String(data.quantity ?? '').trim();
  const quantity = Number(qtyRaw);
  if (qtyRaw === '' || !Number.isInteger(quantity) || quantity < 0) {
    throw createValidationError('Số lượng sách phải là số nguyên lớn hơn hoặc bằng 0.');
  }

  return {
    id: isEdit ? currentId : id,
    title,
    author,
    category,
    year,
    quantity,
    description: description || 'Chưa có mô tả chi tiết cho quyển sách này.'
  };
}

function createValidationError(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}

function create(data) {
  const validBook = validateBookData(data, { isEdit: false });
  books.unshift(validBook);
  return validBook;
}

function update(id, data) {
  const index = books.findIndex((b) => b.id.toLowerCase() === String(id).trim().toLowerCase());
  if (index === -1) {
    const err = new Error(`Không tìm thấy quyển sách có mã "${id}".`);
    err.status = 404;
    throw err;
  }

  const validBook = validateBookData(data, { isEdit: true, currentId: books[index].id });
  books[index] = validBook;
  return validBook;
}

function remove(id) {
  const index = books.findIndex((b) => b.id.toLowerCase() === String(id).trim().toLowerCase());
  if (index === -1) {
    const err = new Error(`Không tìm thấy quyển sách có mã "${id}" để xóa.`);
    err.status = 404;
    throw err;
  }

  const [deleted] = books.splice(index, 1);
  return deleted;
}

module.exports = {
  getAll,
  getCategories,
  getStats,
  getById,
  create,
  update,
  remove
};
