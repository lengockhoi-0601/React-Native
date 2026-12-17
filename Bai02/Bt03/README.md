
<div align="center">

# 🌊 KHÔI. NHA TRANG COFFEE

### ProductApp — Coastal Luxury Edition

*Bên bờ biển, tìm vị riêng.*

*Một ngụm cà phê, cả trời biển xanh.*

[![Expo Snack](https://img.shields.io/badge/Expo_Snack-ProductApp-073E4D?style=for-the-badge&logo=expo&logoColor=white)](https://snack.expo.dev/@lengockhoi0601/productapp)
![React Native](https://img.shields.io/badge/React_Native-167D8D?style=for-the-badge&logo=react&logoColor=white)

<img src="images/02-after-header.png" width="100%">

**LÊ NGỌC KHÔI · CDCNTT18B16**

Bài 2 — Xây dựng giao diện ứng dụng với React Native

Bài tập 3 — Thiết kế danh sách sản phẩm có thể tái sử dụng

</div>

---

## 🌴 01. Giới thiệu dự án

**ProductApp** là ứng dụng bán đồ uống mang thương hiệu cá nhân **KHÔI. NHA TRANG COFFEE**, lấy cảm hứng từ vẻ đẹp của vịnh Nha Trang, những hòn đảo, bãi cát vàng và nhịp sống thư thái ven biển.

Ứng dụng được thiết kế theo phong cách **Coastal Luxury**, kết hợp màu xanh đại dương, nền kem ngọc trai, hình ảnh đồ uống và bố cục hiện đại.

Mục tiêu của bài thực hành là xây dựng giao diện danh sách sản phẩm có khả năng tái sử dụng thông qua Component, Props và FlatList trong React Native.

| Thông tin | Nội dung |
|---|---|
| Sinh viên | Lê Ngọc Khôi |
| MSSV | CDCNTT18B16 |
| Tên ứng dụng | ProductApp |
| Thương hiệu | KHÔI. NHA TRANG COFFEE |
| Phong cách | Coastal Luxury |
| Công nghệ | React Native, Expo, JavaScript |
| Bài thực hành | Bài 02 — BT03 |

### 📱 Trải nghiệm ứng dụng

**[MỞ PRODUCTAPP TRÊN EXPO SNACK](https://snack.expo.dev/@lengockhoi0601/productapp)**

---

## 🎨 02. Bộ nhận diện thương hiệu

| Màu sắc | Mã màu | Cảm hứng |
|---|---|---|
| Deep Bay | `#073E4D` | Biển sâu |
| Ocean Teal | `#167D8D` | Nước biển Nha Trang |
| Sea Foam | `#DCEDEA` | Bọt sóng |
| Golden Sand | `#E6D5B8` | Bãi cát vàng |
| Pearl White | `#FAF6EE` | Kem ngọc trai |
| Coral Sunset | `#E8A77D` | Sắc nắng ven biển |

Màu sắc được quản lý tập trung qua đối tượng `C` trong file `data/products.js`, giúp giao diện đồng bộ và dễ dàng tùy chỉnh.

---

## ☕ 03. Taste of Nha Trang

### Bộ sưu tập đồ uống

| STT | Sản phẩm | Giá bán |
|:---:|---|---:|
| 01 | Hòn Tre Coconut | 59.000 ₫ |
| 02 | Hòn Mun Blue | 55.000 ₫ |
| 03 | Hòn Chồng Black | 39.000 ₫ |
| 04 | Trần Phú Sunset | 49.000 ₫ |
| 05 | Bãi Dài Matcha | 65.000 ₫ |
| 06 | Nha Trang Salt Coffee | 55.000 ₫ |
| 07 | Vịnh Ninh Vân | 59.000 ₫ |
| 08 | Coastal Midnight | 62.000 ₫ |

Mỗi sản phẩm đều có đầy đủ hình ảnh, tên, giá bán và mô tả.

---

## 📂 04. Cấu trúc thư mục

```text
React-Native/
└── Bai02/
    └── Bt03/
        ├── components/
        │   └── ProductCard.js
        ├── data/
        │   └── products.js
        ├── images/
        │   ├── 01-before-header.png
        │   ├── 02-after-header.png
        │   ├── 03-before-product-card.png
        │   ├── 04-after-product-card.png
        │   ├── 05-before-product-list.png
        │   ├── 06-after-product-list.png
        │   └── 07-welcome-screen.png
        ├── App.js
        ├── package.json
        └── Readme.md
```

| File | Chức năng |
|---|---|
| App.js | Quản lý giao diện, FlatList và các chức năng |
| ProductCard.js | Component sản phẩm có thể tái sử dụng |
| products.js | Dữ liệu sản phẩm và bảng màu |
| images/ | Hình ảnh minh chứng |

---

## ⚓ 05. Xây dựng Component có thể tái sử dụng

### 5.1. Khởi tạo dữ liệu sản phẩm

Dữ liệu được quản lý trong file `data/products.js`.

Ví dụ một sản phẩm (đường dẫn ảnh được rút gọn):

```javascript
{
  id: '1',
  name: 'Hòn Tre Coconut',
  category: 'Cà phê',
  collection: 'ISLAND COLLECTION',
  price: 59000,
  description: 'Espresso và kem dừa béo thơm.',
  signature: true,
  image: 'https://...'
}
```

Việc tách riêng dữ liệu giúp dễ dàng thêm, sửa và mở rộng danh sách sản phẩm.

### 5.2. Component ProductCard nhận dữ liệu qua Props

```jsx
export default function ProductCard({
  product,
  favorite,
  onFavorite,
  onAdd,
  onOpen,
  width,
}) {
  // Hiển thị giao diện từ dữ liệu props
}
```

Các thành phần trong ProductCard nhận dữ liệu thông qua đối tượng `product`.

```jsx
<Photo
  uri={product.image}
  style={{
    width: '100%',
    height: width * 0.9,
  }}
/>

<Text style={styles.name}>
  {product.name}
</Text>

<Text style={styles.description}>
  {product.description}
</Text>

<Text style={styles.price}>
  {money(product.price)}
</Text>
```

Nhờ sử dụng Props, chỉ cần xây dựng một ProductCard duy nhất để hiển thị nhiều sản phẩm khác nhau.

### 5.3. Kết xuất danh sách bằng FlatList

```jsx
const renderCard = ({ item }) => (
  <ProductCard
    product={item}
    width={cardWidth}
    favorite={favorites.includes(item.id)}
    onFavorite={toggleFavorite}
    onAdd={addProduct}
    onOpen={openProduct}
  />
);
```

```jsx
<FlatList
  key={columns}
  data={filtered}
  keyExtractor={(p) => p.id}
  numColumns={columns}
  renderItem={renderCard}
  ListHeaderComponent={homeHeader}
  columnWrapperStyle={s.grid}
/>
```

- `data`: Danh sách dữ liệu sản phẩm.
- `renderItem`: Kết xuất từng ProductCard.
- `keyExtractor`: Xác định ID duy nhất.
- `numColumns`: Điều chỉnh số cột hiển thị.

---

## 🌅 06. Quá trình cải tiến giao diện — BEFORE & AFTER

Phiên bản Basic được xây dựng với cùng dữ liệu sản phẩm để đối chiếu thiết kế cơ bản với giao diện Coastal Luxury hoàn chỉnh.

### 6.1. Thay đổi giao diện Header

| BEFORE — Basic | AFTER — Coastal Luxury |
|:---:|:---:|
| <img src="images/01-before-header.png" width="360"> | <img src="images/02-after-header.png" width="360"> |

#### Code trước cải tiến

```jsx
<View style={styles.header}>
  <Text style={styles.title}>
    Danh sách sản phẩm
  </Text>

  <Text style={styles.subtitle}>
    {products.length} sản phẩm
  </Text>
</View>
```

#### Code sau cải tiến

```jsx
<View style={s.header}>
  <Logo />

  <Pressable
    onPress={() => go('cart')}
    style={s.bag}
  >
    <Ionicons
      name="bag-handle-outline"
      size={25}
      color={C.bay}
    />

    {count > 0 && (
      <Text style={s.badge}>
        {count}
      </Text>
    )}
  </Pressable>
</View>
```

Bổ sung banner mang phong cách biển Nha Trang:

```jsx
<View style={s.hero}>
  <Photo
    uri={HERO}
    style={StyleSheet.absoluteFillObject}
  />

  <View style={s.tint} />

  <View style={s.heroContent}>
    <Text style={s.heroTitle}>
      Một ngụm cà phê,
      {'\n'}
      cả trời biển xanh.
    </Text>
  </View>
</View>
```

**Kết quả cải tiến:**

- Thay tiêu đề đơn giản bằng logo thương hiệu cá nhân.
- Bổ sung banner biển Nha Trang.
- Áp dụng bảng màu Coastal Luxury.
- Thêm biểu tượng giỏ hàng và số lượng sản phẩm.

---

### 6.2. Thay đổi giao diện ProductCard

| BEFORE — Basic | AFTER — Coastal Luxury |
|:---:|:---:|
| <img src="images/03-before-product-card.png" width="360"> | <img src="images/04-after-product-card.png" width="260"> |

#### StyleSheet trước cải tiến

```javascript
card: {
  flexDirection: 'row',
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#CCCCCC',
  padding: 10,
  marginBottom: 10,
},

image: {
  width: 100,
  height: 100,
},

name: {
  fontSize: 16,
  color: '#000000',
  fontWeight: '400',
},
```

#### StyleSheet sau cải tiến

```javascript
card: {
  borderRadius: 19,
  overflow: 'hidden',
  backgroundColor: C.white,
  borderWidth: 1,
  borderColor: C.line,
  marginBottom: 12,
  elevation: 2,
  shadowColor: C.bay,
  shadowOpacity: 0.08,
  shadowRadius: 5,
},

name: {
  color: C.bay,
  fontSize: 15,
  fontWeight: '800',
  marginTop: 5,
},

price: {
  color: C.bay,
  fontSize: 15,
  fontWeight: '800',
},

add: {
  width: 33,
  height: 33,
  borderRadius: 17,
  backgroundColor: C.bay,
  alignItems: 'center',
  justifyContent: 'center',
},
```

#### So sánh các thành phần trong Component

| Thành phần | Before | After |
|---|---|---|
| Hình ảnh | 100 × 100 | Kích thước linh hoạt |
| Tên sản phẩm | Chữ đen | Chữ đậm xanh biển |
| Mô tả | Chữ xám cơ bản | Màu sắc và khoảng cách đồng bộ |
| Giá sản phẩm | Chữ đen | In đậm, xanh đại dương |
| ProductCard | Viền vuông | Bo góc, bóng nhẹ |
| Tương tác | Chỉ hiển thị | Yêu thích, giỏ hàng, xem chi tiết |

**Kết quả:** Component ProductCard trở nên hiện đại, nổi bật và đồng nhất với phong cách thương hiệu.

---

### 6.3. Thay đổi giao diện danh sách sản phẩm

| BEFORE — Danh sách một cột | AFTER — Danh sách dạng lưới |
|:---:|:---:|
| <img src="images/05-before-product-list.png" width="360"> | <img src="images/06-after-product-list.png" width="430"> |

#### Code trước cải tiến

```jsx
<FlatList
  data={products}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <ProductCard product={item} />
  )}
/>
```

#### Code sau cải tiến

```javascript
const { width } = useWindowDimensions();

const columns = width >= 750 ? 3 : 2;

const cardWidth = Math.floor(
  (Math.min(width, 1000) -
    36 -
    12 * (columns - 1)) / columns
);
```

```jsx
<FlatList
  key={columns}
  data={filtered}
  keyExtractor={(p) => p.id}
  numColumns={columns}
  renderItem={renderCard}
  columnWrapperStyle={s.grid}
/>
```

**Kết quả cải tiến:**

- Chuyển danh sách một cột thành dạng lưới.
- Hai cột trên điện thoại, ba cột trên màn hình Web đủ rộng.
- Tái sử dụng ProductCard cho cả 8 sản phẩm.
- Hỗ trợ tìm kiếm, lọc danh mục và sắp xếp sản phẩm.

---

## 🐚 07. Giao diện hoàn chỉnh

<div align="center">

### Welcome Screen

<img src="images/07-welcome-screen.png" width="360">

*Bên bờ biển, tìm vị riêng.*

### Taste of Nha Trang

<img src="images/06-after-product-list.png" width="780">

*8 hương vị lấy cảm hứng từ Nha Trang.*

</div>

---

## 🛍️ 08. Các chức năng

- Hiển thị đầy đủ 8 sản phẩm.
- Tìm kiếm đồ uống theo tên.
- Lọc theo danh mục.
- Sắp xếp giá sản phẩm.
- Yêu thích sản phẩm.
- Xem chi tiết đồ uống.
- Lựa chọn size, lượng đá và lượng đường.
- Thêm sản phẩm vào giỏ hàng.
- Tăng giảm số lượng và tính tổng tiền.
- Đặt hàng mô phỏng.
- Trang cá nhân.

---

## 🚀 09. Hướng dẫn chạy ứng dụng

1. Truy cập [Expo Snack — ProductApp](https://snack.expo.dev/@lengockhoi0601/productapp).
2. Chọn Web hoặc Android.
3. Nhấn Khám phá menu.
4. Trải nghiệm các chức năng của ứng dụng.

### Thư viện sử dụng

- React Native
- Expo
- @expo/vector-icons
- react-native-safe-area-context

---

## ✅ 10. Kết quả thực hiện

| Yêu cầu bài tập | Kết quả |
|---|---|
| Ứng dụng bán đồ uống | Hoàn thành |
| Ít nhất 6 sản phẩm | 8 sản phẩm |
| Tên, ảnh, giá và mô tả | Đầy đủ |
| Component ProductCard | Hoàn thành |
| Truyền dữ liệu qua Props | Hoàn thành |
| Sử dụng FlatList | Hoàn thành |
| Ảnh so sánh Before – After | Hoàn thành |
| Link ứng dụng Expo ProductApp | Đã cung cấp |

Ứng dụng là dự án mô phỏng phục vụ mục đích học tập. Hình ảnh đồ uống được sử dụng để minh họa; chức năng đặt hàng không phát sinh thanh toán thật.

---

<div align="center">

## 🌊 KHÔI. NHA TRANG COFFEE

*Where the ocean meets your coffee.*

**Designed & Developed by Lê Ngọc Khôi**

**CDCNTT18B16**

React Native · Expo · ProductApp

[TRẢI NGHIỆM ỨNG DỤNG](https://snack.expo.dev/@lengockhoi0601/productapp)

</div>
