
export const products = [
  {
    id: '01',
    sku: 'KS-JD001',
    name: 'Air Jordan 1 Retro',
    brand: 'NIKE',
    category: 'ICONIC',
    price: 4590000,
    oldPrice: 5290000,
    color: '#E8C5B9',
    badge: 'BEST SELLER',
    image: 'https://images.stockx.com/images/Air-Jordan-1-Retro-High-OG-Chicago-Reimagined-Product.jpg',
    description:
      'Biểu tượng sneaker đường phố với cảm hứng bóng rổ cổ điển. Thiết kế cá tính, nổi bật và không bao giờ lỗi thời.',
    sizes: [38, 39, 40, 41, 42, 43, 44],
  },
  {
    id: '02',
    sku: 'KS-AD002',
    name: 'Adidas Samba OG',
    brand: 'ADIDAS',
    category: 'CLASSIC',
    price: 2690000,
    oldPrice: 3190000,
    color: '#DED9C8',
    badge: 'TRENDING',
    image: 'https://images.stockx.com/images/adidas-Samba-OG-Cloud-White-Core-Black-Product.jpg',
    description:
      'Phong cách thể thao cổ điển kết hợp thời trang hiện đại. Một lựa chọn linh hoạt cho mọi trang phục hằng ngày.',
    sizes: [36, 37, 38, 39, 40, 41, 42],
  },
  {
    id: '03',
    sku: 'KS-NB003',
    name: 'New Balance 550',
    brand: 'NEW BALANCE',
    category: 'HERITAGE',
    price: 3290000,
    oldPrice: 3890000,
    color: '#D6DEC7',
    badge: 'NEW DROP',
    image: 'https://images.stockx.com/images/New-Balance-550-White-Green-Product.jpg',
    description:
      'Mang hơi thở bóng rổ thập niên 80 với kiểu dáng retro, chất liệu cổ điển và phong cách đường phố tinh tế.',
    sizes: [38, 39, 40, 41, 42, 43],
  },
  {
    id: '04',
    sku: 'KS-NK004',
    name: 'Nike Dunk Low',
    brand: 'NIKE',
    category: 'STREET',
    price: 2990000,
    oldPrice: 3490000,
    color: '#D5D5D5',
    badge: 'POPULAR',
    image: 'https://images.stockx.com/images/Nike-Dunk-Low-Retro-White-Black-2021-Product.jpg',
    description:
      'Phối màu đen trắng kinh điển, dễ kết hợp trang phục. Đại diện cho tinh thần streetwear trẻ trung.',
    sizes: [37, 38, 39, 40, 41, 42, 43],
  },
  {
    id: '05',
    sku: 'KS-CV005',
    name: 'Converse Chuck 70',
    brand: 'CONVERSE',
    category: 'TIMELESS',
    price: 1890000,
    oldPrice: 2290000,
    color: '#E8DCC3',
    badge: 'CLASSIC',
    image: 'https://images.stockx.com/images/Converse-Chuck-Taylor-All-Star-70-Hi-Parchment-Product.jpg',
    description:
      'Thiết kế vượt thời gian với chất liệu canvas và đế cao su cổ điển, phù hợp phong cách vintage.',
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
  },
  {
    id: '06',
    sku: 'KS-AS006',
    name: 'ASICS GEL-KAYANO 14',
    brand: 'ASICS',
    category: 'FUTURE',
    price: 4290000,
    oldPrice: 4890000,
    color: '#D4DCE5',
    badge: 'LIMITED',
    image: 'https://images.stockx.com/images/ASICS-Gel-Kayano-14-Cream-Black-Metallic-Plum-Product.jpg',
    description:
      'Cảm hứng công nghệ Y2K kết hợp phong cách tương lai. Thiết kế thể thao năng động và hiện đại.',
    sizes: [38, 39, 40, 41, 42, 43, 44],
  },
];

export const brands = [
  'ALL',
  'NIKE',
  'ADIDAS',
  'NEW BALANCE',
  'CONVERSE',
  'ASICS',
];

export const formatPrice = (price) =>
  price.toLocaleString('vi-VN') + ' ₫';
