// Danh sách 12 mẫu xe gắn máy Honda Việt Nam kèm hình ảnh sản phẩm
const products = [
  {
    id: 'HD01',
    name: 'Honda Wave Alpha 110cc',
    price: 18190000,
    category: 'Xe số',
    image: '/images/products/HD01.png',
    engine: '109.1 cc, 4 kỳ, 1 xi-lanh, làm mát bằng không khí',
    fuel: '1.72 lít / 100 km',
    colors: 'Đỏ bạc, Xanh bạc, Đen mờ, Trắng bạc',
    description: 'Mẫu xe số quốc dân bền bỉ, tiết kiệm nhiên liệu và dễ điều khiển cho nhu cầu di chuyển hằng ngày.'
  },
  {
    id: 'HD02',
    name: 'Honda Blade 110cc',
    price: 19250000,
    category: 'Xe số',
    image: '/images/products/HD02.png',
    engine: '109.1 cc, 4 kỳ, 1 xi-lanh, làm mát bằng không khí',
    fuel: '1.85 lít / 100 km',
    colors: 'Đen đỏ, Đen xanh, Đỏ đen',
    description: 'Thiết kế thể thao gọn nhẹ, tem xe cá tính cùng khả năng vận hành ổn định, êm ái.'
  },
  {
    id: 'HD03',
    name: 'Honda Wave RSX FI 110cc',
    price: 22440000,
    category: 'Xe số',
    image: '/images/products/HD03.png',
    engine: '109.2 cc, phun xăng điện tử PGM-FI',
    fuel: '1.56 lít / 100 km',
    colors: 'Đỏ đen, Xanh đen, Trắng đen, Đen',
    description: 'Trang bị hệ thống phun xăng điện tử PGM-FI tiết kiệm xăng vượt trội với kiểu dáng góc cạnh năng động.'
  },
  {
    id: 'HD04',
    name: 'Honda Future 125 FI',
    price: 31090000,
    category: 'Xe số',
    image: '/images/products/HD04.png',
    engine: '124.9 cc, phun xăng điện tử PGM-FI',
    fuel: '1.47 lít / 100 km',
    colors: 'Trắng đen, Xanh đen, Đỏ đen, Bạc đen',
    description: 'Dòng xe số cao cấp với đèn pha LED hiện đại, cốp chứa đồ rộng rãi và động cơ 125cc mạnh mẽ.'
  },
  {
    id: 'HD05',
    name: 'Honda Vision 110cc',
    price: 31690000,
    category: 'Xe tay ga',
    image: '/images/products/HD05.jpg',
    engine: '109.5 cc, eSP, làm mát bằng không khí',
    fuel: '1.85 lít / 100 km',
    colors: 'Đen nhám, Trắng đen, Xanh đen, Đỏ đen',
    description: 'Mẫu xe tay ga nhỏ gọn bán chạy hàng đầu, tích hợp khóa thông minh Smart Key và công nghệ Idling Stop.'
  },
  {
    id: 'HD06',
    name: 'Honda LEAD 125 FI',
    price: 40290000,
    category: 'Xe tay ga',
    image: '/images/products/HD06.png',
    engine: '124.8 cc, eSP+ 4 van, làm mát bằng chất lỏng',
    fuel: '2.10 lít / 100 km',
    colors: 'Trắng, Đỏ, Xanh đen, Bạc nhám',
    description: 'Nổi bật với cốp chứa đồ siêu lớn 37 lít, cổng sạc USB tiện lợi và động cơ eSP+ vận hành mượt mà.'
  },
  {
    id: 'HD07',
    name: 'Honda Air Blade 125',
    price: 42790000,
    category: 'Xe tay ga',
    image: '/images/products/HD07.png',
    engine: '124.8 cc, eSP+ 4 van, làm mát bằng chất lỏng',
    fuel: '2.14 lít / 100 km',
    colors: 'Đỏ đen, Xanh đen, Bạc xanh đen',
    description: 'Thiết kế nam tính sắc sảo, đồng hồ LCD toàn phần và hộc chứa đồ có đèn soi kèm cổng sạc.'
  },
  {
    id: 'HD08',
    name: 'Honda Vario 125',
    price: 41910000,
    category: 'Xe tay ga',
    image: '/images/products/HD08.png',
    engine: '124.8 cc, eSP 4 kỳ, làm mát bằng dung dịch',
    fuel: '2.16 lít / 100 km',
    colors: 'Đen, Xanh đen, Đỏ đen',
    description: 'Kiểu dáng thể thao góc cạnh linh hoạt trong đô thị, trang bị cổng sạc USB và đèn LED sắc nét.'
  },
  {
    id: 'HD09',
    name: 'Honda Vario 160',
    price: 52490000,
    category: 'Xe tay ga',
    image: '/images/products/HD09.png',
    engine: '156.9 cc, eSP+ 4 van, làm mát bằng dung dịch',
    fuel: '2.20 lít / 100 km',
    colors: 'Đỏ đen, Xanh đen bạc, Đen bạc',
    description: 'Kiểu dáng thể thao hầm hố, khung sườn eSAF thế hệ mới cứng cáp cùng sàn để chân rộng rãi.'
  },
  {
    id: 'HD10',
    name: 'Honda SH Mode 125cc',
    price: 58190000,
    category: 'Xe tay ga',
    image: '/images/products/HD10.png',
    engine: '124.8 cc, eSP+ 4 van, phanh ABS',
    fuel: '2.12 lít / 100 km',
    colors: 'Đỏ đen, Xanh, Xám đen, Trắng',
    description: 'Phong cách châu Âu thanh lịch, sang trọng với hệ thống chiếu sáng LED và khóa Smart Key.'
  },
  {
    id: 'HD11',
    name: 'Honda SH 160i',
    price: 93990000,
    category: 'Xe tay ga',
    image: '/images/products/HD11.png',
    engine: '156.9 cc, eSP+ 4 van, phanh ABS 2 kênh, HSTC',
    fuel: '2.37 lít / 100 km',
    colors: 'Đen mờ, Trắng đen, Đỏ đen, Xám thể thao',
    description: 'Dòng xe tay ga hạng sang kết nối Bluetooth My Honda+, kiểm soát lực kéo HSTC và phanh ABS an toàn.'
  },
  {
    id: 'HD12',
    name: 'Honda Winner X 150cc',
    price: 46160000,
    category: 'Xe côn tay',
    image: '/images/products/HD12.png',
    engine: '149.1 cc, DOHC 6 cấp, làm mát bằng dung dịch',
    fuel: '1.98 lít / 100 km',
    colors: 'Đỏ đen, Bạc đen xanh, Đen vàng',
    description: 'Mẫu xe côn tay thể thao trang bị bộ ly hợp hỗ trợ chống trượt 2 chiều và phanh ABS bánh trước.'
  }
];

module.exports = products;
