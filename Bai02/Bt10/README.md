<div align="center">

# K H O I &nbsp; S T U D I O .

**SEOUL COLLECTION 2026**

*Everyday wear, effortless style.*

<a href="https://snack.expo.dev/@lengockhoi0601/shoppingapp">
  <img src="https://img.shields.io/badge/TR%E1%BA%A2I%20NGHI%E1%BB%86M%20NGAY-ShoppingApp-52664B?style=for-the-badge&logo=expo&logoColor=white" alt="Mở ShoppingApp trên Expo Snack">
</a>

<br>

<img src="https://img.shields.io/badge/PREMIUM%20EDITION-2.0-DED3C5?style=flat-square&labelColor=30372D" alt="Premium Edition 2.0">
<img src="https://img.shields.io/badge/React%20Native-52664B?style=flat-square&logo=react&logoColor=white" alt="React Native">
<img src="https://img.shields.io/badge/Redux%20Toolkit-52664B?style=flat-square&logo=redux&logoColor=white" alt="Redux Toolkit">
<img src="https://img.shields.io/badge/Expo%20Snack-F7F4EE?style=flat-square&logo=expo&logoColor=30372D" alt="Expo Snack">

<br><br>

<a href="https://snack.expo.dev/@lengockhoi0601/shoppingapp">
  <img src="images/15-overview.png" width="920" alt="Tổng thể giao diện KHOI STUDIO Premium 2.0 — ảnh minh chứng thực tế">
</a>

<sub>KHOI STUDIO. · Seoul Collection 2026 · Korean Aesthetic</sub>

<br>

**BÀI TẬP 10 · ỨNG DỤNG GIỎ HÀNG MINI VỚI REDUX**

**Designed & Developed by Lê Ngọc Khôi**  
MSSV: `CDCNTT18B16` · Bài 02 — Xây dựng giao diện ứng dụng với React Native

</div>

---

## 01 · Giới thiệu

**KHOI STUDIO. — ShoppingApp** là ứng dụng mua sắm thời trang mini do em xây dựng với React Native và Redux Toolkit. Lấy cảm hứng từ phong cách **Korean Aesthetic**, ứng dụng hướng đến trải nghiệm mua sắm đơn giản, nhẹ nhàng, tinh tế và mang dấu ấn cá nhân.

Ứng dụng mô phỏng đầy đủ quy trình từ khám phá sản phẩm, chọn kích cỡ, thêm vào giỏ hàng đến thanh toán. Trạng thái giỏ hàng được quản lý tập trung bằng Redux, đồng bộ giữa các màn hình.

| Thông tin | Nội dung |
| :--- | :--- |
| Sinh viên | **Lê Ngọc Khôi** |
| Mã số sinh viên | **CDCNTT18B16** |
| Bài thực hành | Bài 02 · Bài tập 10 |
| Tên bài nộp | ShoppingApp |
| Thương hiệu | KHOI STUDIO. — Premium Edition 2.0 |
| Chủ đề | Korean Aesthetic · Streetwear & Lifestyle |
| Nền tảng | React Native · Expo Snack Web |
| Quản lý trạng thái | Redux Toolkit · React Redux |
| Link ứng dụng | [Mở ShoppingApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/shoppingapp) |
| Thư mục nộp bài | `React-Native/Bai02/Bt10` |

> **Lưu ý:** Đây là ứng dụng phục vụ bài thực hành. Sản phẩm, giá và thông tin thanh toán là dữ liệu mẫu; không phát sinh giao dịch thực tế.

---

## 02 · Nhận diện thương hiệu

<div align="center">

<h3>KHOI STUDIO.</h3>

*Everyday wear, effortless style.*

<img src="https://img.shields.io/badge/KEM%20S%E1%BB%AEA-F7F4EE-F7F4EE?style=for-the-badge&labelColor=30372D" alt="Kem sữa #F7F4EE">
<img src="https://img.shields.io/badge/SAGE-52664B-52664B?style=for-the-badge&labelColor=52664B" alt="Xanh sage #52664B">
<img src="https://img.shields.io/badge/BE-DED3C5-DED3C5?style=for-the-badge&labelColor=30372D" alt="Be #DED3C5">
<img src="https://img.shields.io/badge/CHARCOAL-30372D-30372D?style=for-the-badge&labelColor=30372D" alt="Nâu đen #30372D">

</div>

| Gam màu | Mã HEX | Vai trò |
| --- | --- | --- |
| Kem sữa | `#F7F4EE` | Nền chung, tạo cảm giác nhẹ nhàng |
| Xanh sage | `#52664B` | Nút mua hàng, giá tiền, trạng thái chính |
| Be ấm | `#DED3C5` | Phần nền hình ảnh sản phẩm |
| Xanh sage nhạt | `#DCE6D2` | Ưu đãi, thông báo và vùng nhấn |
| Trắng | `#FFFFFF` | Thẻ sản phẩm, giỏ hàng |
| Nâu đen | `#30372D` | Tiêu đề và nội dung chính |

**Các điểm thiết kế:** hình ảnh sản phẩm lớn, khoảng trắng thoáng, góc bo mềm, giá tiền nổi bật, điều hướng bằng biểu tượng, giao diện tiếng Việt cùng nhận diện thương hiệu xuyên suốt.

Bảng màu và thương hiệu được tập trung trong [`constants/theme.js`](constants/theme.js):

```js
export const COLORS = {
  background: '#F7F4EE', surface: '#FFFFFF', primary: '#52664B',
  secondary: '#DED3C5', accent: '#DCE6D2', text: '#30372D',
  textLight: '#696D65', border: '#E5DED4', danger: '#A04444',
  success: '#52664B', white: '#FFFFFF', gold: '#A87739',
};

export const BRAND = {
  name: 'KHOI STUDIO.', slogan: 'Everyday wear, effortless style.',
  collection: 'SEOUL COLLECTION 2026', author: 'Lê Ngọc Khôi',
  studentId: 'CDCNTT18B16', version: '2.0 · Premium Edition',
};
```

---

## 03 · Tính năng

| Chức năng bắt buộc | Triển khai trong ứng dụng |
| --- | --- |
| Danh sách ít nhất 8 sản phẩm | Bộ sưu tập 8 sản phẩm thời trang KHOI STUDIO |
| Chi tiết sản phẩm | Hình ảnh, giá, màu sắc, mô tả và chọn kích cỡ |
| Thêm sản phẩm vào giỏ hàng | Thêm nhanh hoặc chọn size từ màn hình chi tiết |
| Tăng, giảm, xóa sản phẩm | Thay đổi số lượng bằng hai nút cộng/trừ; hộp thoại xác nhận xóa |
| Tự động tính tổng số lượng, tổng tiền | Redux selectors và hàm `calcTotals` |
| Số lượng trên biểu tượng giỏ hàng | Component CartBadge đồng bộ trạng thái Redux |
| Quản lý trạng thái khi chuyển màn hình | Provider bao toàn bộ ứng dụng và một Redux Store duy nhất |
| Thanh toán giả lập | Kiểm tra thông tin mẫu, tạo đơn, hiển thị thành công |

**Premium Edition 2.0** bổ sung:

- Yêu thích sản phẩm bằng Redux; tìm kiếm, lọc danh mục, sắp xếp giá.
- Chọn kích cỡ, lưu từng biến thể sản phẩm độc lập.
- Mã ưu đãi `KHOI10` giảm 10%, hiển thị số tiền tiết kiệm.
- Lịch sử đơn hàng và trang cá nhân mang nhận diện KHOI STUDIO.
- Lưu giỏ hàng, yêu thích, mã giảm giá và đơn hàng trên Web bằng `localStorage` khi môi trường trình duyệt hỗ trợ.

### Seoul Collection — danh mục sản phẩm

| Mã | Sản phẩm | Danh mục | Giá bán |
| :--- | :--- | :--- | ---: |
| KS001 | Seoul Basic Tee | Áo | 249.000 ₫ |
| KS002 | Cloud Hoodie | Áo | 459.000 ₫ |
| KS003 | Sunday Linen Shirt | Áo | 349.000 ₫ |
| KS004 | Soft Wide Pants | Quần | 399.000 ₫ |
| KS005 | Sage Cardigan | Áo | 489.000 ₫ |
| KS006 | Everyday Sneakers | Giày | 599.000 ₫ |
| KS007 | Daily Canvas Bag | Phụ kiện | 189.000 ₫ |
| KS008 | Studio Cap | Phụ kiện | 159.000 ₫ |

**Dữ liệu sản phẩm:** [`data/products.js`](data/products.js). Mỗi mặt hàng gồm mã ID, tên, danh mục, giá bán, giá niêm yết, ảnh, mô tả, màu sắc, các size, nhãn và đánh giá mẫu.

---

## 04 · Cấu trúc dự án

```text
React-Native/
└── Bai02/
    └── Bt10/
        ├── App.js                  # Redux Provider và điều hướng
        ├── package.json            # Dependencies
        ├── constants/
        │   └── theme.js            # Màu sắc, thương hiệu và định dạng giá
        ├── data/
        │   └── products.js         # Danh mục 8 sản phẩm
        ├── components/
        │   ├── ProductCard.js      # Thẻ sản phẩm + thêm nhanh
        │   ├── ProductDetail.js    # Chi tiết + chọn size
        │   ├── CartItem.js         # Tăng, giảm, xóa sản phẩm
        │   ├── CartBadge.js        # Số lượng trên biểu tượng giỏ
        │   ├── CartSummary.js      # Tổng số lượng, tiền, voucher
        │   └── UI.js               # Layout, nút, header, điều hướng
        ├── screens/
        │   ├── HomeScreen.js
        │   ├── DetailScreen.js
        │   ├── CartScreen.js
        │   ├── CheckoutScreen.js
        │   ├── FavoritesScreen.js
        │   ├── OrdersScreen.js
        │   └── ProfileScreen.js
        ├── redux/
        │   ├── cartSlice.js         # State, reducers, actions, selectors
        │   └── store.js             # Redux Store
        ├── utils/
        │   └── storage.js           # Lưu/khôi phục dữ liệu trên Web
        ├── images/                  # Ảnh minh chứng thực tế
        └── Readme.md
```

---

## 05 · Kiến trúc Redux

Ứng dụng sử dụng một Store duy nhất chứa `cart.items`, `cart.favorites`, `cart.promoCode` và `cart.orders`. Các màn hình không cần truyền giỏ hàng qua navigation; data được đọc trực tiếp từ Store bằng `useSelector`.

```mermaid
flowchart TD
    P["App.js · Redux Provider"] --> S["Redux Store"]
    P --> N["AppNavigator · React State"]
    N --> H["Home / Detail / Cart / Checkout"]
    N --> F["Favorites / Orders / Profile"]
    H --> A["dispatch(action)"]
    F --> A
    A --> R["cartSlice · reducer"]
    R --> S
    S --> X["useSelector · selectors"]
    X --> C["CartBadge / CartItem / CartSummary"]
    X --> H
    X --> F
    S --> L["storage.js · localStorage trên Web"]
    classDef sage fill:#DCE6D2,stroke:#52664B,color:#30372D
    classDef cream fill:#F7F4EE,stroke:#DED3C5,color:#30372D
    class P,S,R sage
    class N,H,F,A,X,C,L cream
```

### 5.1. Khởi tạo Redux Store

File: [`redux/store.js`](redux/store.js)

```js
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import { loadCartState, saveCartState } from '../utils/storage';

const savedCart = loadCartState();

export const store = configureStore({
  reducer: { cart: cartReducer },
  ...(savedCart ? { preloadedState: { cart: savedCart } } : {}),
});

store.subscribe(() => saveCartState(store.getState().cart));
export default store;
```

Store sử dụng reducer `cart`, khôi phục trạng thái đã lưu nếu có và ghi dữ liệu sau mỗi lần cập nhật.

### 5.2. Cung cấp Store cho toàn bộ ứng dụng

File: [`App.js`](App.js) — trích đoạn

```jsx
export default function App() {
  return <Provider store={store}>
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.background}/>
        <AppNavigator/>
      </SafeAreaView>
    </SafeAreaProvider>
  </Provider>;
}
```

Provider được đặt bên ngoài AppNavigator, vì vậy dữ liệu Redux vẫn tồn tại khi chuyển màn hình.

### 5.3. State và xử lý thêm sản phẩm

File: [`redux/cartSlice.js`](redux/cartSlice.js) — trích đoạn

```js
export const initialState = {
  items: [], favorites: [], promoCode: '', orders: []
};

// Các reducer trong createSlice
addToCart(state, action) {
  const { product, size } = action.payload;
  if (!product || !product.sizes.includes(size)) return;

  const cartId = product.id + '-' + size;
  const existing = state.items.find(item => item.cartId === cartId);

  if (existing) existing.quantity += 1;
  else state.items.push({ ...product, cartId, size, quantity: 1 });
},
increaseQuantity(state, action) {
  const item = state.items.find(i => i.cartId === action.payload);
  if (item) item.quantity += 1;
},
decreaseQuantity(state, action) {
  const item = state.items.find(i => i.cartId === action.payload);
  if (item && item.quantity > 1) item.quantity -= 1;
},
removeFromCart(state, action) {
  state.items = state.items.filter(i => i.cartId !== action.payload);
  if (!state.items.length) state.promoCode = '';
},
```

Định danh `cartId = product.id + '-' + size` giúp một sản phẩm khác size được lưu thành dòng riêng. Hai sản phẩm cùng ID và size được cộng dồn số lượng.

### 5.4. Tự động tính toán tổng tiền

File: [`redux/cartSlice.js`](redux/cartSlice.js) — trích đoạn

```js
export const PROMO_CODE = 'KHOI10';
export const PROMO_RATE = 0.1;

export const calcTotals = (cart) => {
  const quantity = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const markdown = cart.items.reduce((sum, item) => sum + Math.max(0, item.oldPrice - item.price) * item.quantity, 0);
  const discount = cart.promoCode === PROMO_CODE ? Math.round(subtotal * PROMO_RATE) : 0;

  return {
    quantity, subtotal, discount, shipping: 0,
    total: subtotal - discount,
    savings: markdown + discount
  };
};

export const selectTotalQuantity = state => calcTotals(state.cart).quantity;
export const selectTotalPrice = state => calcTotals(state.cart).subtotal;
export const selectDiscount = state => calcTotals(state.cart).discount;
export const selectFinalPrice = state => calcTotals(state.cart).total;
export const selectSavings = state => calcTotals(state.cart).savings;
```

- Tổng số lượng: cộng số lượng của tất cả dòng sản phẩm.
- Tạm tính: tổng giá bán × số lượng.
- Giảm giá: 10% tạm tính khi áp dụng đúng mã KHOI10.
- Tổng thanh toán: tạm tính − giảm giá; phí vận chuyển giả lập bằng 0.
- Tổng tiết kiệm: chênh lệch giá niêm yết và giá bán cộng phần giảm từ voucher.

---

## 06 · Năm component bắt buộc

Các đoạn code dưới đây là trích đoạn chức năng chính từ mã nguồn; mã nguồn hoàn chỉnh được lưu trong các file liên kết.

### 6.1. ProductCard — Danh sách sản phẩm

File: [`components/ProductCard.js`](components/ProductCard.js)

Hiển thị ảnh, tên, giá gốc, giá bán, đánh giá, nhãn sản phẩm và thao tác thêm nhanh. Khi nhấn dấu cộng, Redux tăng số lượng của sản phẩm theo size đầu tiên; size mặc định được hiển thị rõ trên thẻ.

```jsx
const dispatch=useDispatch();
const favorite=useSelector(selectFavorites).includes(product.id);
```

```jsx
<TouchableOpacity
  accessibilityLabel={'Thêm nhanh '+product.name+' size '+product.sizes[0]}
  onPress={()=>dispatch(addToCart({product,size:product.sizes[0]}))}
  style={styles.add}
>
  <Ionicons name="add" size={22} color={COLORS.white}/>
</TouchableOpacity>
```

<div align="center">
  <img src="images/01-products.png" width="850" alt="Danh sách sản phẩm KHOI STUDIO">
  <br><sub>Hình 01 · Danh sách ít nhất 8 sản phẩm, giá tiền và nút thêm nhanh</sub>
</div>

### 6.2. ProductDetail — Xem chi tiết và chọn size

File: [`components/ProductDetail.js`](components/ProductDetail.js)

Màn hình chi tiết hiển thị thông tin sản phẩm, màu sắc, giá, mô tả và các kích cỡ. Người dùng chọn size rồi nhấn thêm vào giỏ, thông báo thành công xuất hiện và CartBadge cập nhật.

```jsx
const [size,setSize]=useState(product.sizes[0]);
const [added,setAdded]=useState(false);
```

```jsx
{product.sizes.map(value=>
  <TouchableOpacity
    key={value}
    accessibilityState={{selected:size===value}}
    onPress={()=>{setSize(value);setAdded(false);}}
    style={[styles.size,size===value && {
      backgroundColor:COLORS.primary,borderColor:COLORS.primary
    }]}
  >
    <Text style={{fontWeight:'700',color:size===value?COLORS.white:COLORS.text}}>
      {value}
    </Text>
  </TouchableOpacity>
)}
```

```jsx
<Button
  label={'Thêm vào giỏ · '+formatPrice(product.price)}
  icon="bag-add-outline"
  onPress={()=>{dispatch(addToCart({product,size}));setAdded(true);}}
/>
```

<table>
  <tr>
    <th width="50%">Hình 02 · Chi tiết và chọn size</th>
    <th width="50%">Hình 03 · Sau khi thêm vào giỏ</th>
  </tr>
  <tr>
    <td align="center"><img src="images/02-product-detail.png" width="420" alt="Chi tiết sản phẩm và chọn kích cỡ"></td>
    <td align="center"><img src="images/03-add-to-cart.png" width="420" alt="Thông báo thêm vào giỏ hàng"></td>
  </tr>
</table>

### 6.3. CartItem — Tăng, giảm và xóa sản phẩm

File: [`components/CartItem.js`](components/CartItem.js)

Mỗi dòng giỏ hàng hiển thị ảnh, tên, giá, size, số lượng và thành tiền. Nút giảm bị vô hiệu hóa ở số lượng 1, còn nút xóa mở hộp thoại xác nhận để tránh thao tác nhầm.

```jsx
<IconButton
  size={30} name="remove" label="Giảm số lượng"
  disabled={item.quantity<=1}
  onPress={()=>dispatch(decreaseQuantity(item.cartId))}
/>
<Text style={{fontWeight:'800',color:COLORS.text}}>{item.quantity}</Text>
<IconButton
  size={30} name="add" label="Tăng số lượng"
  onPress={()=>dispatch(increaseQuantity(item.cartId))}
/>
```

```jsx
<Button
  label="Xóa sản phẩm"
  icon="trash-outline"
  onPress={()=>{setConfirm(false);dispatch(removeFromCart(item.cartId));}}
/>
```

```jsx
<Text style={ui.price}>{formatPrice(item.price*item.quantity)}</Text>
```

<table>
  <tr>
    <th width="50%">Hình 05 · Tăng số lượng</th>
    <th width="50%">Hình 06 · Giảm số lượng</th>
  </tr>
  <tr>
    <td align="center"><img src="images/05-increase.png" width="420" alt="Giỏ hàng sau khi tăng số lượng"></td>
    <td align="center"><img src="images/06-decrease.png" width="420" alt="Giỏ hàng sau khi giảm số lượng"></td>
  </tr>
  <tr>
    <td align="center">5 sản phẩm · 1.365.000 ₫</td>
    <td align="center">4 sản phẩm · 1.116.000 ₫</td>
  </tr>
</table>

<div align="center">
  <img src="images/07-remove.png" width="650" alt="Giỏ hàng sau khi xóa sản phẩm">
  <br><sub>Hình 07 · Xóa Studio Cap, còn 3 sản phẩm với tổng tiền 957.000 ₫ trong kịch bản minh họa</sub>
</div>

### 6.4. CartBadge — Đồng bộ tổng số lượng giữa các màn hình

File: [`components/CartBadge.js`](components/CartBadge.js)

Component lấy tổng số lượng từ Redux qua selector và hiển thị huy hiệu ngay trên biểu tượng giỏ hàng. Khi giỏ trống, huy hiệu được ẩn. Khi chuyển màn hình, dữ liệu vẫn được giữ vì Store không bị khởi tạo lại.

```jsx
const total = useSelector(selectTotalQuantity);

<Ionicons name="bag-handle-outline" size={24} color={COLORS.text}/>
{total > 0 && (
  <View style={styles.badge}>
    <Text style={styles.number}>{total>99?'99+':total}</Text>
  </View>
)}
```

<div align="center">
  <img src="images/08-redux-state.png" width="850" alt="Quay lại trang chủ vẫn giữ số lượng giỏ hàng">
  <br><sub>Hình 08 · CartBadge giữ tổng số lượng sau khi quay lại trang chủ — minh chứng Redux quản lý trạng thái chung</sub>
</div>

### 6.5. CartSummary — Tổng số lượng, tổng tiền và ưu đãi

File: [`components/CartSummary.js`](components/CartSummary.js)

Component hiển thị tạm tính, phí vận chuyển, mã giảm giá, tổng tiền và tiền tiết kiệm. Mỗi giá trị được đọc từ Redux nên tự động thay đổi khi người dùng thêm, giảm hoặc xóa sản phẩm.

```jsx
const quantity=useSelector(selectTotalQuantity);
const subtotal=useSelector(selectTotalPrice);
const discount=useSelector(selectDiscount);
const total=useSelector(selectFinalPrice);
const savings=useSelector(selectSavings);
const promo=useSelector(selectPromoCode);
```

```jsx
{line('Tổng số lượng',quantity+' sản phẩm')}
{line('Tạm tính',formatPrice(subtotal))}
{line('Mã giảm giá','− '+formatPrice(discount),COLORS.primary)}
{line('Phí vận chuyển','Miễn phí',COLORS.primary)}
```

```jsx
<Text style={[ui.price,{fontSize:24}]}>{formatPrice(total)}</Text>
<Text style={{color:COLORS.primary,fontSize:12,fontWeight:'700'}}>
  Bạn tiết kiệm {formatPrice(savings)} so với giá niêm yết
</Text>
```

<table>
  <tr>
    <th width="50%">Hình 04 · Giỏ hàng và tổng tiền</th>
    <th width="50%">Hình 11 · Áp dụng mã KHOI10</th>
  </tr>
  <tr>
    <td align="center"><img src="images/04-cart.png" width="420" alt="Danh sách giỏ hàng và tổng giá trị"></td>
    <td align="center"><img src="images/11-discount.png" width="420" alt="Tóm tắt đơn hàng sau khi áp dụng mã giảm giá"></td>
  </tr>
</table>

---

## 07 · Thanh toán và lịch sử đơn hàng

Màn hình thanh toán cho phép nhập thông tin mẫu, chọn hình thức thanh toán COD hoặc chuyển khoản giả lập. Khi xác nhận, dữ liệu được kiểm tra và một mã đơn hàng được tạo.

File: [`screens/CheckoutScreen.js`](screens/CheckoutScreen.js) — trích đoạn xử lý xác nhận:

```js
const confirm=()=>{
  if(submitted.current||!quantity)return;
  if(!name.trim()||!phone.trim()||!address.trim()){
    setError('Vui lòng nhập đầy đủ thông tin mẫu.');return;
  }
  if(!/^0\d{9}$/.test(phone.trim())){
    setError('Số điện thoại mẫu phải có 10 chữ số và bắt đầu bằng 0.');return;
  }
  submitted.current=true;
  const id='KS-'+Date.now()+'-'+Math.random().toString(36).slice(2,5).toUpperCase();
  const date=new Date().toISOString();
  const method=METHODS.find(m=>m.id===payment).label;
  dispatch(placeOrder({id,date,payment:method}));
  setOrderId(id);
  setError('');
};
```

File: [`redux/cartSlice.js`](redux/cartSlice.js) — reducer ghi đơn hàng trước khi làm trống giỏ:

```js
placeOrder(state, action) {
  if (!state.items.length) return;
  const { id, date, payment } = action.payload;
  const totals = calcTotals(state);
  state.orders.unshift({
    id, date, payment, ...totals,
    items: state.items.map(({ id: productId, name, size, quantity, price, image }) =>
      ({ productId, name, size, quantity, price, image })),
  });
  state.items = [];
  state.promoCode = '';
},
```

Thông tin đơn hàng và tổng thanh toán được giữ trong lịch sử, ngay cả khi giỏ hàng đã được làm trống. Tên, địa chỉ và số điện thoại mẫu không được lưu vào dữ liệu lịch sử.

<table>
  <tr>
    <th width="50%">Hình 09 · Thanh toán giả lập</th>
    <th width="50%">Hình 10 · Đặt hàng thành công</th>
  </tr>
  <tr>
    <td align="center"><img src="images/09-checkout.png" width="420" alt="Màn hình nhập thông tin khách hàng mẫu"></td>
    <td align="center"><img src="images/10-success.png" width="420" alt="Thông báo thành công, mã đơn hàng và tổng thanh toán"></td>
  </tr>
</table>

<div align="center">
  <img src="images/12-order-history.png" width="680" alt="Lịch sử đơn hàng giả lập KHOI STUDIO">
  <br><sub>Hình 12 · Lịch sử đơn hàng hiển thị mã đơn, danh sách sản phẩm, số lượng và tổng tiền</sub>
</div>

---

## 08 · Premium — Trải nghiệm cá nhân hóa

### Yêu thích sản phẩm

Nút trái tim được đồng bộ giữa ProductCard, ProductDetail và FavoritesScreen qua Redux. Nhấn lần nữa để xóa một sản phẩm khỏi danh sách yêu thích.

```js
toggleFavorite(state, action) {
  const id = action.payload;
  if (state.favorites.includes(id))
    state.favorites = state.favorites.filter(i => i !== id);
  else state.favorites.push(id);
},
```

File [`screens/FavoritesScreen.js`](screens/FavoritesScreen.js):

```js
const favorites=useSelector(selectFavorites);
const selected=products.filter(p=>favorites.includes(p.id));
```

### Ưu đãi cá nhân KHOI10

Mã KHOI10 giảm 10% trên tạm tính, không áp dụng cộng dồn nhiều mã. Mã được xóa khi giỏ trống hoặc sau khi đặt hàng.

```js
applyPromo(state, action) {
  if (state.items.length &&
      String(action.payload).trim().toUpperCase() === PROMO_CODE) {
    state.promoCode = PROMO_CODE;
  }
},
removePromo(state) { state.promoCode = ''; },
```

### Trang thông tin KHOI STUDIO

Màn hình cá nhân hiển thị thương hiệu, tên sinh viên, MSSV, phiên bản Premium và thống kê số lượng yêu thích, giỏ hàng, đơn hàng từ Redux.

<table>
  <tr>
    <th width="50%">Hình 14 · Sản phẩm yêu thích</th>
    <th width="50%">Hình 13 · Trang cá nhân</th>
  </tr>
  <tr>
    <td align="center"><img src="images/14-favorites.png" width="420" alt="Danh sách sản phẩm đã yêu thích"></td>
    <td align="center"><img src="images/13-profile.png" width="420" alt="Trang cá nhân Lê Ngọc Khôi CDCNTT18B16"></td>
  </tr>
</table>

### Lưu dữ liệu trên Expo Snack Web

File: [`utils/storage.js`](utils/storage.js) — trích đoạn:

```js
const KEY = 'khoi-studio-shoppingapp-premium-v2';

function storage() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  return window.localStorage;
}
```

`saveCartState` ghi giỏ hàng, yêu thích, mã ưu đãi và đơn hàng. `loadCartState` kiểm tra dữ liệu trước khi khôi phục vào Store. Nếu trình duyệt hoặc iframe chặn localStorage, ứng dụng vẫn chạy với Redux trong bộ nhớ.

> Dữ liệu lưu lâu dài hiện dành cho Web khi localStorage khả dụng. Chức năng Redux giữ trạng thái lúc chuyển màn hình không phụ thuộc vào localStorage.

---

## 09 · Hướng dẫn trải nghiệm

<div align="center">
  <a href="https://snack.expo.dev/@lengockhoi0601/shoppingapp">
    <img src="https://img.shields.io/badge/OPEN%20SHOPPINGAPP-52664B?style=for-the-badge&logo=expo&logoColor=white" alt="Mở ShoppingApp">
  </a>
</div>

**Link trực tiếp:** [https://snack.expo.dev/@lengockhoi0601/shoppingapp](https://snack.expo.dev/@lengockhoi0601/shoppingapp)

1. Truy cập link Expo Snack.
2. Chọn tab **Web** trong khu vực xem trước.
3. Đợi dự án tải các dependencies.
4. Khám phá các sản phẩm, chọn size, thêm sản phẩm và kiểm thử giỏ hàng.
5. Dùng thông tin mẫu để thanh toán.

### Công nghệ & thư viện

| Thư viện | Vai trò |
| --- | --- |
| React Native | Component và giao diện đa nền tảng |
| Expo Snack | Viết và chạy ứng dụng trên trình duyệt |
| `@reduxjs/toolkit` | `createSlice`, `configureStore` |
| `react-redux` | `Provider`, `useDispatch`, `useSelector` |
| `redux` | Nền tảng quản lý trạng thái |
| `@expo/vector-icons` | Biểu tượng Ionicons |
| `react-native-safe-area-context` | Bố cục trong vùng an toàn |
| React State | Điều hướng nhiều màn hình; không phụ thuộc react-native-screens |

Khi mở hoặc chỉnh sửa dự án trên Snack, giữ nguyên Expo SDK và các dependency đã tương thích trong `package.json` của Snack. Nếu vừa cập nhật dependency mà gặp lỗi tải module, lưu lại rồi reload trang.

---

## 10 · Kịch bản kiểm thử

Dữ liệu mẫu dùng để đối chiếu chức năng:

| Sản phẩm | Số lượng | Giá | Thành tiền |
| --- | ---: | ---: | ---: |
| Seoul Basic Tee | 2 | 249.000 ₫ | 498.000 ₫ |
| Cloud Hoodie | 1 | 459.000 ₫ | 459.000 ₫ |
| Studio Cap | 1 | 159.000 ₫ | 159.000 ₫ |
| **Tổng ban đầu** | **4** | | **1.116.000 ₫** |

| Kiểm thử | Thao tác | Kết quả mong đợi | Ảnh |
| --- | --- | --- | --- |
| Danh sách | Chọn tất cả | 8 sản phẩm | 01 |
| Chi tiết | Chọn một sản phẩm và size | Hiển thị đúng thông tin | 02 |
| Thêm giỏ | Thêm sản phẩm | CartBadge tăng số lượng | 03 |
| Tổng giỏ | Xem giỏ hàng mẫu | 4 sản phẩm · 1.116.000 ₫ | 04 |
| Tăng số lượng | Tăng Seoul Basic Tee từ 2 lên 3 | 5 sản phẩm · 1.365.000 ₫ | 05 |
| Giảm số lượng | Giảm Seoul Basic Tee từ 3 xuống 2 | 4 sản phẩm · 1.116.000 ₫ | 06 |
| Xóa sản phẩm | Xóa Studio Cap | 3 sản phẩm · 957.000 ₫ | 07 |
| Redux qua màn hình | Về trang chủ rồi mở lại giỏ | Giữ 3 sản phẩm trong kịch bản | 08 |
| Mã giảm giá | Áp KHOI10 sau khi xóa Studio Cap | Giảm 95.700 ₫ · trả 861.300 ₫ | 11 |
| Thanh toán | Nhập thông tin mẫu hợp lệ | Có thể xác nhận đơn | 09 |
| Thành công | Xác nhận đặt hàng | Có mã đơn, giỏ được làm trống | 10 |
| Lịch sử | Mở đơn hàng | Hiện đơn vừa đặt | 12 |
| Cá nhân | Mở tab Cá nhân | Hiện tên, MSSV, phiên bản | 13 |
| Yêu thích | Nhấn tim rồi mở Yêu thích | Sản phẩm đã lưu được hiển thị | 14 |
| Giao diện | Mở trang chủ | Nhận diện KHOI STUDIO và bố cục nhất quán | 15 |

> Các giá trị trên là kịch bản kiểm thử mẫu, không phải khẳng định tất cả lần kiểm thử thực tế đã đạt. Thành tiền và tổng số lượng sẽ thay đổi tùy sản phẩm, size và số lượng được chọn.

---

## 11 · Đối chiếu đề bài

| Yêu cầu giảng viên | Thành phần trong mã nguồn | Minh chứng |
| --- | --- | --- |
| Hiển thị ≥ 8 sản phẩm | ProductCard, HomeScreen, products.js | Hình 01 |
| Chi tiết sản phẩm | ProductDetail, DetailScreen | Hình 02 |
| Thêm sản phẩm | ProductCard, ProductDetail, addToCart | Hình 03 |
| Tăng, giảm số lượng | CartItem, increaseQuantity, decreaseQuantity | Hình 05, 06 |
| Xóa sản phẩm | CartItem, removeFromCart | Hình 07 |
| Tổng số lượng và tổng tiền tự động | CartSummary, calcTotals | Hình 04–07 |
| Số lượng trên biểu tượng giỏ | CartBadge, selectTotalQuantity | Hình 03, 08 |
| Redux giữ trạng thái khi chuyển màn hình | store.js, cartSlice.js, Provider | Hình 08; mục 05 |
| Thanh toán giả lập và thành công | CheckoutScreen, placeOrder | Hình 09, 10 |
| 5 component bắt buộc | ProductCard, ProductDetail, CartItem, CartBadge, CartSummary | Mục 06 |
| Link Expo Snack — ShoppingApp | Link đầu README | Mục 09 |
| Trích đoạn code và hình ảnh thay đổi giao diện | Mục 05–08 | Hình 01–15 |

---

## 12 · Kết luận

Qua bài thực hành này, em đã vận dụng React Native để xây dựng giao diện nhiều màn hình và Redux Toolkit để quản lý trạng thái chung một cách tập trung. Việc tách component, màn hình, dữ liệu và logic giúp ứng dụng dễ đọc, dễ bảo trì và có thể mở rộng.

KHOI STUDIO Premium Edition 2.0 không chỉ mô phỏng đúng luồng mua sắm theo đề bài mà còn thể hiện định hướng thiết kế cá nhân thông qua bảng màu Korean Aesthetic, thương hiệu riêng và các chức năng trải nghiệm bổ sung.

Hình ảnh sản phẩm sử dụng nguồn Unsplash qua URL, giá và đánh giá là dữ liệu phục vụ học tập. Ứng dụng sử dụng thanh toán giả lập, không kết nối cổng thanh toán thật.

---

<div align="center">

### K H O I &nbsp; S T U D I O .

*Everyday wear, effortless style.*

**Lê Ngọc Khôi · CDCNTT18B16**

React Native · Redux Toolkit · Expo Snack

[Trải nghiệm ứng dụng](https://snack.expo.dev/@lengockhoi0601/shoppingapp)

<sub>© 2026 KHOI STUDIO. — Premium Edition 2.0 · Được xây dựng cho mục đích học tập.</sub>

</div>
