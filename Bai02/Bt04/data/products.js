export const HERO =
  'https://skylightnhatrang.com/wp-content/uploads/2024/07/nha-trang-co-phai-la-diem-den-ly-tuong-10.jpg';

export const products = [
  {
    id: '1',
    name: 'Hòn Tre Coconut',
    category: 'Cà phê',
    collection: 'ISLAND COLLECTION',
    price: 59000,
    description: 'Espresso và kem dừa béo thơm.',
    signature: true,
    image: 'https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/coconut_milk_coffee.jpg',
  },
  {
    id: '2',
    name: 'Hòn Mun Blue',
    category: 'Khác',
    collection: 'OCEAN COLLECTION',
    price: 55000,
    description: 'Soda hoa đậu biếc và chanh tươi.',
    signature: true,
    image: 'https://cook.ai.vn/images/tra-hoa-dau-biec-chanh-mat-ong.png',
  },
  {
    id: '3',
    name: 'Hòn Chồng Black',
    category: 'Cà phê',
    collection: 'HERITAGE COLLECTION',
    price: 39000,
    description: 'Cà phê phin đậm vị nguyên bản.',
    image: 'https://cdn.chus.vn/images/thumbnails/850/566/product_mood_image/262/10069_14_M1.jpg',
  },
  {
    id: '4',
    name: 'Trần Phú Sunset',
    category: 'Trà',
    collection: 'SUNSET COLLECTION',
    price: 49000,
    description: 'Trà đào cam sả thơm dịu.',
    image: 'https://cdn-www.vinid.net/2020/04/61d97550-tr%C3%A0-%C4%91%C3%A0o-cam-s%E1%BA%A3.jpg',
  },
  {
  id: '5',
  name: 'Bãi Dài Matcha',
  category: 'Matcha',
  collection: 'ISLAND COLLECTION',
  price: 65000,
  description: 'Matcha xanh mướt hòa quyện cùng sữa tươi, dịu nhẹ như gió biển.',
  image: 'https://nakamamatcha.com.au/cdn/shop/files/DSC08514.jpg?v=1776598326&width=600',
},
  {
  id: '6',
  name: 'Nha Trang Salt Coffee',
  category: 'Cà phê',
  collection: 'SIGNATURE COLLECTION',
  price: 55000,
  description: 'Cà phê cùng lớp kem muối mịn.',
  signature: true,
  image: 'https://cdn.tuoitre.vn/471584752817336320/2024/6/30/6de7adc6-6018-4dfe-b6d9-27c142573bc1-17197552735831839850025.jpeg',
},
  {
    id: '7',
    name: 'Vịnh Ninh Vân',
    category: 'Trà',
    collection: 'TROPICAL COLLECTION',
    price: 59000,
    description: 'Trà xoài chanh dây nhiệt đới.',
    image: 'https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/mango_passion_fruit_juice.jpg',
  },
  {
  id: '8',
  name: 'Coastal Midnight',
  category: 'Khác',
  collection: 'NIGHT COLLECTION',
  price: 62000,
  description: 'Chocolate đậm vị và sữa tươi.',
  image: 'https://hiangkie.com.hk/cdn/shop/files/iced_chocolate_latte_with_no_background_large_ice_and_large_glass.jpg?width=600',
},
];

export const C = {
  bay: '#073E4D',
  ocean: '#167D8D',
  foam: '#DCEDEA',
  sand: '#E6D5B8',
  pearl: '#FAF6EE',
  white: '#FFFFFF',
  muted: '#577479',
  line: '#D5E2DE',
  coral: '#E8A77D',
};

export const money = (n) =>
  new Intl.NumberFormat('vi-VN').format(n) + ' ₫';