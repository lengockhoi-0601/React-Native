
const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;

export const categories = [
  {
    id: 'all',
    name: 'Tất cả',
    icon: 'compass-outline',
  },
  {
    id: 'mountain',
    name: 'Núi',
    icon: 'triangle-outline',
  },
  {
    id: 'beach',
    name: 'Biển',
    icon: 'water-outline',
  },
  {
    id: 'forest',
    name: 'Thiên nhiên',
    icon: 'leaf-outline',
  },
  {
    id: 'city',
    name: 'Văn hóa',
    icon: 'business-outline',
  },
];

export const destinations = [
  {
    id: '1',
    name: 'Hà Giang',
    location: 'Cao nguyên đá Đồng Văn',
    region: 'Miền Bắc',
    category: 'mountain',
    rating: 4.9,
    duration: '3 - 4 ngày',
    difficulty: 'Thử thách',
    season: 'Tháng 9 - 11',
    budget: '3 - 5 triệu',
    featured: true,

    image: photo('photo-1464822759023-fed622ff2c3b'),

    tagline: 'Chinh phục những cung đường hùng vĩ',

    description:
      'Hà Giang mang đến vẻ đẹp của núi đá, những cung đường quanh co và bản làng bình yên. Đây là điểm đến dành cho những người yêu thiên nhiên và thích khám phá.',

    activities: [
      'Khám phá đèo Mã Pí Lèng',
      'Tham quan Đồng Văn',
      'Ngắm sông Nho Quế',
      'Trải nghiệm văn hóa bản địa',
    ],

    highlights: ['Núi rừng', 'Road trip', 'Check-in'],
  },

  {
    id: '2',
    name: 'Nha Trang',
    location: 'Khánh Hòa',
    region: 'Miền Trung',
    category: 'beach',
    rating: 4.9,
    duration: '2 - 3 ngày',
    difficulty: 'Dễ dàng',
    season: 'Tháng 3 - 8',
    budget: '2 - 4 triệu',
    featured: true,

    image: photo('photo-1507525428034-b723cf961d3e'),

    tagline: 'Chạm vào sắc xanh của đại dương',

    description:
      'Nha Trang nổi bật với bãi biển xanh, những hòn đảo xinh đẹp và các hoạt động nghỉ dưỡng hấp dẫn. Một lựa chọn tuyệt vời cho hành trình khám phá biển Việt Nam.',

    activities: [
      'Tắm biển',
      'Khám phá các đảo',
      'Lặn ngắm san hô',
      'Thưởng thức hải sản',
    ],

    highlights: ['Biển xanh', 'Nghỉ dưỡng', 'Ẩm thực'],
  },

  {
    id: '3',
    name: 'Sa Pa',
    location: 'Lào Cai',
    region: 'Miền Bắc',
    category: 'mountain',
    rating: 4.8,
    duration: '3 - 4 ngày',
    difficulty: 'Trung bình',
    season: 'Tháng 9 - 11',
    budget: '3 - 5 triệu',
    featured: true,

    image: photo('photo-1472396961693-142e6e269027'),

    tagline: 'Lạc bước giữa biển mây',

    description:
      'Sa Pa là nơi hội tụ của núi non, ruộng bậc thang và nét văn hóa độc đáo của các dân tộc vùng cao.',

    activities: [
      'Chinh phục Fansipan',
      'Khám phá bản làng',
      'Săn mây',
      'Ngắm ruộng bậc thang',
    ],

    highlights: ['Trekking', 'Săn mây', 'Văn hóa'],
  },

  {
    id: '4',
    name: 'Đà Lạt',
    location: 'Lâm Đồng',
    region: 'Tây Nguyên',
    category: 'forest',
    rating: 4.8,
    duration: '2 - 3 ngày',
    difficulty: 'Dễ dàng',
    season: 'Tháng 11 - 4',
    budget: '2 - 4 triệu',
    featured: true,

    image: photo('photo-1441974231531-c6227db76b6e'),

    tagline: 'Tìm bình yên giữa rừng thông',

    description:
      'Đà Lạt mang đến không khí mát mẻ, rừng thông xanh và những góc nhỏ lãng mạn dành cho người yêu thiên nhiên.',

    activities: [
      'Tham quan hồ Tuyền Lâm',
      'Cắm trại',
      'Khám phá quán cà phê',
      'Tham quan vườn hoa',
    ],

    highlights: ['Rừng thông', 'Camping', 'Cà phê'],
  },

  {
    id: '5',
    name: 'Vịnh Hạ Long',
    location: 'Quảng Ninh',
    region: 'Miền Bắc',
    category: 'beach',
    rating: 4.9,
    duration: '2 - 3 ngày',
    difficulty: 'Dễ dàng',
    season: 'Tháng 4 - 10',
    budget: '3 - 6 triệu',
    featured: false,

    image: photo('photo-1510414842594-a61c69b5ae57'),

    tagline: 'Khám phá kỳ quan giữa biển trời',

    description:
      'Vịnh Hạ Long nổi tiếng với những đảo đá vôi kỳ thú và phong cảnh thiên nhiên độc đáo.',

    activities: [
      'Du thuyền',
      'Chèo kayak',
      'Khám phá hang động',
    ],

    highlights: ['Di sản', 'Du thuyền', 'Kayak'],
  },

  {
    id: '6',
    name: 'Hội An',
    location: 'Phố cổ Hội An',
    region: 'Miền Trung',
    category: 'city',
    rating: 4.8,
    duration: '1 - 2 ngày',
    difficulty: 'Dễ dàng',
    season: 'Tháng 2 - 8',
    budget: '1 - 3 triệu',
    featured: false,

    image: photo('photo-1555921015-5532091f6026'),

    tagline: 'Chạm vào vẻ đẹp của thời gian',

    description:
      'Hội An lưu giữ vẻ đẹp kiến trúc cổ kính, những con phố nhỏ và không gian văn hóa đặc sắc.',

    activities: [
      'Dạo phố cổ',
      'Ngắm đèn lồng',
      'Thưởng thức cao lầu',
    ],

    highlights: ['Phố cổ', 'Văn hóa', 'Ẩm thực'],
  },

  {
    id: '7',
    name: 'Phú Quốc',
    location: 'Đảo ngọc Phú Quốc',
    region: 'Miền Nam',
    category: 'beach',
    rating: 4.9,
    duration: '3 - 4 ngày',
    difficulty: 'Dễ dàng',
    season: 'Tháng 11 - 4',
    budget: '4 - 7 triệu',
    featured: false,

    image: photo('photo-1473116763249-2faaef81ccda'),

    tagline: 'Hành trình đến đảo ngọc',

    description:
      'Phú Quốc là điểm đến nghỉ dưỡng với biển xanh, cát trắng và những trải nghiệm khám phá đảo thú vị.',

    activities: [
      'Ngắm hoàng hôn',
      'Khám phá đảo',
      'Tắm biển',
    ],

    highlights: ['Đảo ngọc', 'Resort', 'Hoàng hôn'],
  },

  {
    id: '8',
    name: 'Tràng An',
    location: 'Ninh Bình',
    region: 'Miền Bắc',
    category: 'forest',
    rating: 4.8,
    duration: '1 - 2 ngày',
    difficulty: 'Dễ dàng',
    season: 'Tháng 1 - 4',
    budget: '1 - 3 triệu',
    featured: false,

    image: photo('photo-1470770841072-f978cf4d019e'),

    tagline: 'Non nước hữu tình',

    description:
      'Tràng An gây ấn tượng với hệ thống núi đá vôi, dòng nước trong xanh và cảnh quan thiên nhiên thanh bình.',

    activities: [
      'Đi thuyền',
      'Khám phá hang động',
      'Tham quan di sản',
    ],

    highlights: ['Di sản', 'Thiên nhiên', 'Sông núi'],
  },

  {
    id: '9',
    name: 'Đà Nẵng',
    location: 'Thành phố Đà Nẵng',
    region: 'Miền Trung',
    category: 'city',
    rating: 4.8,
    duration: '3 - 4 ngày',
    difficulty: 'Dễ dàng',
    season: 'Tháng 3 - 8',
    budget: '3 - 5 triệu',
    featured: false,

    image: photo('photo-1519608487953-e999c86e7455'),

    tagline: 'Thành phố của những trải nghiệm',

    description:
      'Đà Nẵng kết hợp vẻ đẹp hiện đại của thành phố với biển, núi và các công trình kiến trúc nổi bật.',

    activities: [
      'Tham quan Cầu Vàng',
      'Tắm biển Mỹ Khê',
      'Khám phá Sơn Trà',
    ],

    highlights: ['Thành phố', 'Biển', 'Kiến trúc'],
  },

  {
    id: '10',
    name: 'Phong Nha',
    location: 'Phong Nha - Kẻ Bàng',
    region: 'Miền Trung',
    category: 'forest',
    rating: 4.9,
    duration: '2 - 3 ngày',
    difficulty: 'Thử thách',
    season: 'Tháng 3 - 8',
    budget: '3 - 6 triệu',
    featured: false,

    image: photo('photo-1473448912268-2022ce9509d8'),

    tagline: 'Bước vào thế giới kỳ bí',

    description:
      'Phong Nha nổi bật với hệ thống hang động, rừng nguyên sinh và những trải nghiệm khám phá thiên nhiên.',

    activities: [
      'Tham quan hang động',
      'Trekking',
      'Khám phá sông suối',
    ],

    highlights: ['Hang động', 'Trekking', 'Phiêu lưu'],
  },

  {
    id: '11',
    name: 'Mũi Né',
    location: 'Phan Thiết',
    region: 'Miền Trung',
    category: 'beach',
    rating: 4.7,
    duration: '2 - 3 ngày',
    difficulty: 'Trung bình',
    season: 'Tháng 11 - 4',
    budget: '2 - 4 triệu',
    featured: false,

    image: photo('photo-1509316785289-025f5b846b35'),

    tagline: 'Phiêu lưu giữa những đồi cát',

    description:
      'Mũi Né mang đến sự kết hợp độc đáo giữa biển xanh, đồi cát và những làng chài ven biển.',

    activities: [
      'Tham quan đồi cát',
      'Ngắm bình minh',
      'Khám phá làng chài',
    ],

    highlights: ['Đồi cát', 'Biển', 'Bình minh'],
  },

  {
    id: '12',
    name: 'Huế',
    location: 'Cố đô Huế',
    region: 'Miền Trung',
    category: 'city',
    rating: 4.8,
    duration: '2 - 3 ngày',
    difficulty: 'Dễ dàng',
    season: 'Tháng 1 - 4',
    budget: '2 - 4 triệu',
    featured: false,

    image: photo('photo-1548013146-72479768bada'),

    tagline: 'Lắng nghe câu chuyện của cố đô',

    description:
      'Huế mang vẻ đẹp trầm mặc với kiến trúc cung đình, các di tích lịch sử và nền ẩm thực đặc sắc.',

    activities: [
      'Tham quan Đại Nội',
      'Khám phá lăng tẩm',
      'Dạo bên sông Hương',
    ],

    highlights: ['Lịch sử', 'Di sản', 'Ẩm thực'],
  },
];

// Giữ tương thích với HomeScreen cũ
export const featuredDestination = destinations[0];

// Danh sách banner tự động
export const featuredDestinations = destinations.filter(
  (item) => item.featured
);

export const regions = [
  'Tất cả',
  'Miền Bắc',
  'Miền Trung',
  'Tây Nguyên',
  'Miền Nam',
];

export const difficulties = [
  'Tất cả',
  'Dễ dàng',
  'Trung bình',
  'Thử thách',
];

export const sortOptions = [
  { id: 'default', name: 'Mặc định' },
  { id: 'rating', name: 'Đánh giá cao nhất' },
  { id: 'name', name: 'Tên A - Z' },
  { id: 'easy', name: 'Dễ khám phá' },
];

export const achievements = [
  {
    id: 'first_favorite',
    name: 'Khởi đầu hành trình',
    description: 'Lưu địa điểm yêu thích đầu tiên',
    icon: 'heart',
    color: '#E87936',
    type: 'favorite',
    target: 1,
  },
  {
    id: 'collector',
    name: 'Nhà sưu tầm',
    description: 'Lưu 5 địa điểm yêu thích',
    icon: 'bookmark',
    color: '#D9B46F',
    type: 'favorite',
    target: 5,
  },
  {
    id: 'first_visit',
    name: 'Bước chân đầu tiên',
    description: 'Đánh dấu 1 địa điểm đã đến',
    icon: 'footsteps',
    color: '#39845C',
    type: 'visited',
    target: 1,
  },
  {
    id: 'adventurer',
    name: 'Nhà thám hiểm',
    description: 'Đánh dấu 5 địa điểm đã đến',
    icon: 'compass',
    color: '#487EAD',
    type: 'visited',
    target: 5,
  },
  {
    id: 'planner',
    name: 'Người lập kế hoạch',
    description: 'Tạo chuyến đi đầu tiên',
    icon: 'calendar',
    color: '#936BC7',
    type: 'trip',
    target: 1,
  },
  {
    id: 'legend',
    name: 'Huyền thoại khám phá',
    description: 'Đánh dấu tất cả địa điểm đã đến',
    icon: 'trophy',
    color: '#D9B46F',
    type: 'visited',
    target: destinations.length,
  },
];
