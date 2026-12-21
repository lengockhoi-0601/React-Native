const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;

export const BANNER_IMAGE = photo(
  'photo-1534778356534-d3d45b6df1da'
);

export const BANNERS = [
  {
    id: 'b1',
    image: BANNER_IMAGE,
    title: 'Phong cách',
    accent: 'vượt thời gian.',
    description:
      'Dấu ấn riêng của người đàn ông hiện đại.',
  },
  {
    id: 'b2',
    image: photo('photo-1588349297539-6915a426001e'),
    title: 'Từng đường cắt.',
    accent: 'Một dấu ấn.',
    description:
      'Chăm chút từng chi tiết để hoàn thiện phong cách.',
  },
  {
    id: 'b3',
    image: photo('photo-1532710093739-9470acff878f'),
    title: 'Nghệ thuật',
    accent: 'chăm sóc quý ông.',
    description:
      'Dành thời gian để trở thành phiên bản tốt hơn của chính mình.',
  },
];

export const CATEGORIES = [
  'Tất cả',
  'Cắt tóc',
  'Cạo râu',
  'Uốn & nhuộm',
  'Combo',
];

export const SERVICES = [
  {
    id: '01',
    name: 'The Signature Cut',
    subtitle: 'Cắt tóc & định hình phong cách',
    category: 'Cắt tóc',
    duration: 30,
    price: 100000,
    image: photo('photo-1588349297539-6915a426001e'),
    featured: true,
    description:
      'Kết hợp kỹ thuật cắt tóc cổ điển với tư vấn phong cách cá nhân, The Signature Cut mang đến diện mạo lịch lãm, chỉn chu và phù hợp với đường nét gương mặt của mỗi quý khách.',
    includes: [
      'Tư vấn kiểu tóc theo gương mặt',
      'Cắt tóc và chỉnh đường viền',
      'Gội đầu và tạo kiểu hoàn thiện',
    ],
  },
  {
    id: '02',
    name: 'The Royal Shave',
    subtitle: 'Nghi thức chăm sóc râu cổ điển',
    category: 'Cạo râu',
    duration: 20,
    price: 70000,
    image: photo('photo-1532710093739-9470acff878f'),
    description:
      'Lấy cảm hứng từ các tiệm barber truyền thống, Royal Shave mang đến trải nghiệm chăm sóc râu tỉ mỉ, nhẹ nhàng và thư giãn.',
    includes: [
      'Tư vấn kiểu râu phù hợp',
      'Chăm sóc và tạo đường viền râu',
      'Dưỡng ẩm sau khi cạo',
    ],
  },
  {
    id: '03',
    name: 'The Classic Perm',
    subtitle: 'Uốn tóc & tạo kết cấu tự nhiên',
    category: 'Uốn & nhuộm',
    duration: 90,
    price: 350000,
    image: photo('photo-1672857995200-358b2f40ff5b'),
    description:
      'Classic Perm tạo độ phồng và kết cấu tự nhiên cho mái tóc, cân bằng nét đẹp cổ điển với phong cách hiện đại.',
    includes: [
      'Phân tích chất tóc',
      'Tư vấn kiểu uốn',
      'Uốn và tạo kiểu hoàn thiện',
      'Hướng dẫn chăm sóc tại nhà',
    ],
  },
  {
    id: '04',
    name: 'The Heritage Color',
    subtitle: 'Sắc màu tinh tế, phong cách riêng',
    category: 'Uốn & nhuộm',
    duration: 60,
    price: 300000,
    image: photo('photo-1685773936438-0913e6906564'),
    description:
      'Heritage Color hướng đến những sắc màu hài hòa với diện mạo, màu da và bản sắc riêng của mỗi quý khách.',
    includes: [
      'Tư vấn bảng màu cá nhân',
      'Nhuộm tóc theo tông lựa chọn',
      'Gội và chăm sóc tóc',
    ],
  },
  {
    id: '05',
    name: 'The Gentleman Ritual',
    subtitle: 'Trọn bộ chăm sóc quý ông',
    category: 'Combo',
    duration: 60,
    price: 199000,
    image: photo('photo-1599011176306-4a96f1516d4d'),
    description:
      'Một khoảng thời gian dành riêng cho bản thân với sự kết hợp giữa cắt tóc, chăm sóc râu và gội đầu thư giãn.',
    includes: [
      'The Signature Cut',
      'Chăm sóc và tạo kiểu râu',
      'Gội đầu thư giãn',
      'Tạo kiểu hoàn thiện',
    ],
  },
  {
    id: '06',
    name: 'The Royal Experience',
    subtitle: 'Trải nghiệm chăm sóc toàn diện',
    category: 'Combo',
    duration: 120,
    price: 499000,
    image: photo('photo-1703792686658-24e62d626ed2'),
    description:
      'Gói dịch vụ toàn diện dành cho những quý ông trân trọng sự chỉn chu. Mỗi bước chăm sóc đều được thiết kế để hoàn thiện diện mạo và mang đến sự thư giãn.',
    includes: [
      'Tư vấn phong cách cá nhân',
      'Cắt tóc và tạo kiểu',
      'Chăm sóc tóc chuyên sâu',
      'Chăm sóc và tạo kiểu râu',
      'Gội đầu thư giãn',
    ],
  },
];