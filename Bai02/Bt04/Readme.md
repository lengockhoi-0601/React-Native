<div align="center">
  <img src="https://img.shields.io/badge/KHOI%20MOTORS-PERSONAL%20GARAGE-C91528?style=for-the-badge&logoColor=white&labelColor=151515" alt="KHOI MOTORS — Personal Garage">
</div>

<h1 align="center">KHOI. MOTORS</h1>
<h3 align="center">P E R F O R M A N C E &nbsp; E D I T I O N</h3>
<p align="center"><i>Đam mê. Không giới hạn.</i></p>

<p align="center">
  Một showroom thu nhỏ. Sáu mẫu xe mơ ước. Một bộ sưu tập mang dấu ấn riêng.
</p>

<p align="center">
  <a href="https://snack.expo.dev/@lengockhoi0601/multiscreenapp">
    <img src="https://img.shields.io/badge/EXPO%20SNACK-TR%E1%BA%A2I%20NGHI%E1%BB%86M%20%E1%BB%A8NG%20D%E1%BB%A4NG-C91528?style=for-the-badge&logo=expo&logoColor=white&labelColor=151515" alt="Trải nghiệm MultiScreenApp trên Expo Snack">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-151515?style=flat-square&logo=react&logoColor=white" alt="React Native">
  <img src="https://img.shields.io/badge/Expo-SDK%2054-151515?style=flat-square&logo=expo" alt="Expo SDK 54">
  <img src="https://img.shields.io/badge/Navigation-Stack%20%2B%20Tab-C91528?style=flat-square" alt="Stack và Tab Navigation">
</p>

<p align="center"><b>DESIGNED BY LÊ NGỌC KHÔI</b><br>CDCNTT18B16 · Bài 02 / BT04</p>

---

## 01 — Dấu ấn cá nhân

Em lựa chọn đề tài **bộ sưu tập xe hơi** để kết hợp sở thích cá nhân với kiến thức thiết kế giao diện React Native. Thay vì một danh sách dữ liệu đơn thuần, em xây dựng KHOI MOTORS như một catalogue showroom thể thao: hình ảnh xe là điểm nhấn, thông số được trình bày rõ ràng và mỗi mẫu xe có một hồ sơ riêng.

Màu đỏ thể hiện cá tính thể thao, màu đen tạo sự mạnh mẽ, còn nền trắng giúp tổng thể tinh gọn. Màn hình **My Garage** là không gian lưu giữ những chiếc xe yêu thích, đồng thời là nơi thể hiện thông tin sinh viên của em.

| 06 MẪU XE | 04 MÀN HÌNH | 03 TAB CHÍNH |
| :---: | :---: | :---: |
| Bộ sưu tập cá nhân | Home · List · Detail · Profile | Trang chủ · Bộ sưu tập · Cá nhân |

### Hồ sơ bài nộp

| Thông tin | Nội dung |
| :--- | :--- |
| Sinh viên | **Lê Ngọc Khôi** |
| MSSV | **CDCNTT18B16** |
| Bài học | Bài 02 — Xây dựng giao diện ứng dụng với React Native |
| Bài tập | BT04 — Xây dựng ứng dụng nhiều màn hình |
| Tên bài nộp | **MultiScreenApp** |
| Đề tài | KHOI MOTORS — Performance Edition |
| Môi trường | Expo Snack · SDK 54 |
| Link Expo | [snack.expo.dev/@lengockhoi0601/multiscreenapp](https://snack.expo.dev/@lengockhoi0601/multiscreenapp) |

### Bộ sưu tập của Khôi

| Mẫu xe | Quốc gia | Mẫu xe | Quốc gia |
| :--- | :---: | :--- | :---: |
| Porsche 911 GT3 RS | Đức | BMW M4 Competition | Đức |
| Ferrari SF90 Stradale | Ý | Mercedes-AMG GT 63 4MATIC+ | Đức |
| Lamborghini Revuelto | Ý | Nissan GT-R NISMO | Nhật Bản |

---

## 02 — Khám phá giao diện

### HOME / COLLECTION

| **Trang chủ — HomeScreen** | **Bộ sưu tập — ListScreen** |
| :---: | :---: |
| <img src="./images/01-home.png" alt="Trang chủ KHOI MOTORS với Porsche nổi bật" width="290"> | <img src="./images/02-list.png" alt="Danh sách xe trong KHOI MOTORS" width="290"> |
| Hình 01 · Xe nổi bật và lời chào cá nhân | Hình 02 · Danh sách mẫu xe, tìm kiếm và bộ lọc |

**HomeScreen** sử dụng chiếc Porsche 911 GT3 RS làm điểm nhấn. Các component `CarPhoto`, `FavoriteButton`, `Metrics` và `Button` được kết hợp để tạo thẻ xe nổi bật.

```jsx
const featured = CARS[0];

<CarPhoto car={featured} style={s.heroPhoto} />
<FavoriteButton car={featured} style={s.photoFavorite} />
<Metrics car={featured} dark />

<Button
  variant="red"
  label="Khám phá GT3 RS"
  onPress={() => goDetail(navigation, featured)}
/>
```

**ListScreen** tạo danh sách từ kết quả lọc dữ liệu. Mỗi xe được hiển thị thông qua cùng một component `CarCard`, giúp các thẻ giữ thống nhất về bố cục.

```jsx
{results.map((car) => (
  <CarCard
    key={car.id}
    car={car}
    navigation={navigation}
  />
))}
```

### VEHICLE DETAILS / BACK

| **Chi tiết — DetailScreen** | **Trở về — ListScreen** |
| :---: | :---: |
| <img src="./images/03-detail.png" alt="Chi tiết mẫu xe Porsche 911 GT3 RS" width="290"> | <img src="./images/04-back.png" alt="Trở về danh sách xe sau khi nhấn quay lại" width="290"> |
| Hình 03 · Hồ sơ xe được lựa chọn | Hình 04 · Kết quả sau khi nhấn quay lại |

Khi người dùng chọn một mục, mã xe được truyền qua tham số điều hướng. Màn hình chi tiết sử dụng mã đó để tìm đúng thông tin xe.

```jsx
const goDetail = (navigation, car) =>
  navigation.navigate('Detail', {
    carId: car.id,
  });
```

```jsx
// Trong DetailScreen
const car = CARS.find(
  (c) => c.id === route.params?.carId
);
```

Nút quay lại gọi `navigation.goBack()` và đưa người dùng về màn hình trước đó.

```jsx
<Touch
  onPress={() => navigation.goBack()}
  style={s.back}
  label="Quay lại"
>
  <Icon name="arrow-back" />
</Touch>
```

### MY GARAGE / FAVORITES

| **Cá nhân — ProfileScreen** | **Garage yêu thích** |
| :---: | :---: |
| <img src="./images/05-profile.png" alt="Trang cá nhân Lê Ngọc Khôi CDCNTT18B16" width="290"> | <img src="./images/09-favorite.png" alt="Các mẫu xe đã lưu trong My Garage" width="290"> |
| Hình 05 · Thẻ thành viên KHOI MOTORS | Hình 09 · Bộ sưu tập thay đổi khi lưu xe yêu thích |

Trang cá nhân hiển thị thông tin sinh viên, số lượng xe đã lưu và những mẫu xe mà người dùng đánh dấu yêu thích. Đây là màn hình mở rộng ngoài ba màn hình bắt buộc.

```jsx
<Text style={s.memberName}>Lê Ngọc Khôi</Text>
<Text style={s.memberCode}>CDCNTT18B16</Text>
```

```jsx
const saved = CARS.filter((c) =>
  favorites.includes(c.id)
);
```

---

## 03 — Từ component đến giao diện

> Các đoạn code trong tài liệu là trích đoạn minh họa từ `App.js`, được rút gọn cách xuống dòng để tập trung vào nội dung bài thực hành.

### Hình ảnh và bố cục: View · Text · Image · StyleSheet

`CarCard` chịu trách nhiệm bố trí thẻ xe. `View` tạo các nhóm nội dung, `Text` hiển thị tên xe và `CarPhoto` xử lý ảnh. Ảnh dùng chế độ `contain` để ưu tiên hiển thị đầy đủ thân xe, có thêm ảnh dự phòng khi tải thất bại.

```jsx
<CarPhoto
  car={car}
  style={{ aspectRatio: compact ? 1.4 : 1.67 }}
/>

<Text style={s.brandLabel}>
  {car.brand.toUpperCase()}
</Text>

<Text
  style={compact ? s.compactName : s.carName}
  numberOfLines={2}
>
  {car.name}
</Text>
```

Trong `CarPhoto`, thành phần `Image` sử dụng nguồn ảnh theo số lần thử tải:

```jsx
<Image
  key={car.id + '-' + attempt}
  source={{
    uri: attempt === 0 ? car.image : car.original,
  }}
  style={[
    StyleSheet.absoluteFillObject,
    { width: '100%', height: '100%' },
  ]}
  resizeMode={mode}
/>
```

Trích đoạn định dạng thẻ xe:

```jsx
carCard: {
  backgroundColor: C.white,
  borderWidth: 1,
  borderColor: C.line,
  borderRadius: 10,
  overflow: 'hidden',
},
carName: {
  fontSize: 26,
  fontWeight: '900',
  color: C.ink,
  letterSpacing: -0.8,
  marginVertical: 5,
},
```

Kết quả thể hiện ở **Hình 01–03**: ảnh, tiêu đề và thẻ nội dung có cách trình bày nhất quán giữa các màn hình nhưng vẫn thay đổi theo vai trò của component.

### Phản hồi khi nhấn: Pressable · FavoriteButton

Component `Touch` sử dụng `Pressable` để xử lý sự kiện nhấn và tạo hiệu ứng phản hồi trực quan. Khi nhấn, thành phần giảm độ trong suốt và thu nhỏ nhẹ.

```jsx
<Pressable
  disabled={disabled}
  onPress={onPress}
  style={({ pressed }) => [
    style,
    pressed && {
      opacity: 0.82,
      transform: [{ scale: 0.985 }],
    },
    disabled && { opacity: 0.45 },
  ]}
>
  {children}
</Pressable>
```

Khi thay đổi trạng thái yêu thích, `FavoriteButton` chuyển từ biểu tượng trái tim rỗng sang trái tim đặc màu đỏ:

```jsx
const saved = favorites.includes(car.id);

<Icon
  name={saved ? 'heart' : 'heart-outline'}
  color={saved ? C.red : dark ? C.white : C.ink}
  size={22}
/>
```

```javascript
function toggleFavorite(id) {
  if (!ready) return;

  setFavorites((old) =>
    old.includes(id)
      ? old.filter((x) => x !== id)
      : [...old, id]
  );
}
```

Context API chia sẻ trạng thái yêu thích giữa các màn hình; AsyncStorage lưu danh sách khi bộ nhớ thiết bị khả dụng. **Hình 05 và 09** minh họa trang cá nhân cập nhật theo dữ liệu yêu thích.

---

## 04 — Giao diện thay đổi theo tương tác

### Tìm kiếm và lọc mẫu xe

| **Tìm kiếm — TextInput** | **Lọc — Brand Filter** |
| :---: | :---: |
| <img src="./images/06-search.png" alt="Kết quả tìm kiếm Ferrari" width="290"> | <img src="./images/07-filter.png" alt="Kết quả lọc xe theo thương hiệu" width="290"> |
| Hình 06 · Danh sách thay đổi theo từ khóa | Hình 07 · Danh sách thay đổi theo thương hiệu |

So với danh sách đầy đủ ở Hình 02, việc nhập từ khóa hoặc chọn thương hiệu làm thay đổi tập dữ liệu hiển thị.

```jsx
const [query, setQuery] = useState('');
const [brand, setBrand] = useState('Tất cả');

<TextInput
  value={query}
  onChangeText={setQuery}
  placeholder="Tìm tên xe, hãng, quốc gia..."
  placeholderTextColor={C.muted}
  style={s.searchInput}
  autoCapitalize="none"
  autoCorrect={false}
  accessibilityLabel="Tìm kiếm xe"
/>
```

```jsx
<Touch
  key={b}
  onPress={() => setBrand(b)}
  selected={brand === b}
  style={[s.chip, brand === b && s.activeChip]}
>
  <Text style={[s.chipText, brand === b && s.white]}>
    {b}
  </Text>
</Touch>
```

Component được render lại thông qua state; hàm `selectCars` lọc tên xe, thương hiệu, quốc gia và trạng thái yêu thích. Khi không có kết quả, ứng dụng hiển thị trạng thái rỗng để người dùng có thể đặt lại bộ lọc.

### Sắp xếp và thông số kỹ thuật

| **Sắp xếp theo công suất** | **Thông số kỹ thuật chi tiết** |
| :---: | :---: |
| <img src="./images/08-sort.png" alt="Các mẫu xe được sắp xếp theo công suất" width="290"> | <img src="./images/10-specifications.png" alt="Thông số kỹ thuật của xe trong DetailScreen" width="290"> |
| Hình 08 · Thứ tự thẻ xe thay đổi | Hình 10 · Các thông số được bố trí thành bảng |

Khi chọn công suất, dữ liệu được sắp xếp theo công suất quy đổi sang kW để so sánh thống nhất giữa các mẫu xe.

```javascript
if (sort === 'power') {
  data.sort((a, b) => b.kw - a.kw);
}
```

DetailScreen dùng `ScrollView` để cuộn nội dung dài và tạo từng dòng thông số từ mảng dữ liệu `rows`.

```jsx
<View style={s.table}>
  {rows.map(([label, value]) => (
    <View key={label} style={s.tableRow}>
      <Text style={s.tableLabel}>{label}</Text>
      <Text style={s.tableValue}>{value}</Text>
    </View>
  ))}
</View>
```

---

## 05 — Performance Design System

Bộ màu chủ đạo là dấu ấn thị giác của KHOI MOTORS. Các màn hình sử dụng chung một đối tượng màu `C` để hạn chế việc lặp lại mã màu ở nhiều vị trí.

| Màu | Mã HEX | Ứng dụng |
| :--- | :---: | :--- |
| Trắng ngà | `#F7F7F5` | Nền |
| Trắng | `#FFFFFF` | Thẻ xe và khối nội dung |
| Đen | `#151515` | Tiêu đề và chữ chính |
| Đỏ hiệu suất | `#C91528` | Điểm nhấn, biểu tượng, nút chính |
| Đỏ nhạt | `#FBECEF` | Nền trạng thái được chọn |
| Xám | `#686B6E` | Chữ phụ và trạng thái chưa chọn |

### Thử nghiệm thay đổi màu sắc — Trước / Sau

Để minh chứng yêu cầu **sự thay đổi giao diện của các thành phần trong component và các component**, em thử nghiệm đổi hai giá trị màu nhấn từ đỏ sang xanh, chụp giao diện, sau đó khôi phục màu đỏ chính thức. Bố cục và dữ liệu được giữ nguyên trong phép so sánh.

| **BEFORE · Màu xanh thử nghiệm** | **AFTER · Màu đỏ Performance** |
| :---: | :---: |
| <img src="./images/11-style-before.png" alt="Giao diện màu xanh thử nghiệm" width="290"> | <img src="./images/12-style-after.png" alt="Giao diện màu đỏ chính thức" width="290"> |
| Hình 11 · `#2563EB` | Hình 12 · `#C91528` |

**Code trước khi khôi phục màu đỏ:**

```javascript
red: '#2563EB',
redLight: '#EFF6FF',
```

**Code giao diện cuối cùng:**

```javascript
red: '#C91528',
redLight: '#FBECEF',
```

Các thành phần tham chiếu đến bộ màu chung tự động nhận màu mới:

```jsx
filterActive: {
  borderColor: C.red,
  backgroundColor: C.redLight,
},
brandLabel: {
  fontSize: 11,
  color: C.red,
  fontWeight: '800',
  letterSpacing: 1.1,
},
```

```jsx
tabBarActiveTintColor: C.red,
tabBarInactiveTintColor: C.muted,
```

**Nhận xét của em:** Thử nghiệm cho thấy chỉ cần thay đổi màu trong Design System, các thành phần phụ thuộc vào màu nhấn sẽ cập nhật đồng bộ giữa các component. Em giữ lại màu đỏ vì phù hợp hơn với phong cách xe thể thao và nhận diện cá nhân của KHOI MOTORS.

---

## 06 — Stack & Bottom Tab Navigation

Ứng dụng kết hợp hai loại điều hướng. Bottom Tabs cho phép chuyển giữa ba màn hình chính; Native Stack mở màn hình chi tiết và hỗ trợ trở về màn hình trước.

```text
App
└── NavigationContainer
    └── Stack.Navigator
        ├── Main / MainTabs
        │   ├── Home    → HomeScreen
        │   ├── List    → ListScreen
        │   └── Profile → ProfileScreen
        └── Detail      → DetailScreen
```

**Stack Navigation — khai báo trong App:**

```jsx
<Stack.Navigator
  screenOptions={{
    headerShown: false,
    contentStyle: { backgroundColor: C.bg },
    animation: 'slide_from_right',
  }}
>
  <Stack.Screen name="Main" component={MainTabs} />
  <Stack.Screen name="Detail" component={DetailScreen} />
</Stack.Navigator>
```

**Bottom Tab Navigation — khai báo trong MainTabs:**

```jsx
<Tab.Screen
  name="Home"
  component={HomeScreen}
  options={{ title: 'Trang chủ' }}
/>
<Tab.Screen
  name="List"
  component={ListScreen}
  options={{ title: 'Bộ sưu tập' }}
/>
<Tab.Screen
  name="Profile"
  component={ProfileScreen}
  options={{ title: 'Cá nhân' }}
/>
```

Minh chứng điều hướng được trình bày ở Hình 01–05. Hình 02 → Hình 03 → Hình 04 thể hiện luồng chọn xe → xem chi tiết → quay lại.

---

## 07 — Tổng kết bài thực hành

| Yêu cầu đề bài | Minh chứng |
| :--- | :--- |
| Thiết kế HomeScreen, ListScreen, DetailScreen | Hình 01, 02, 03 |
| Chọn mục trong danh sách để xem chi tiết | `goDetail`, `route.params` — Hình 02, 03 |
| Có nút quay lại | `navigation.goBack()` — Hình 04 |
| Sử dụng Stack Navigation | Mục 06 |
| Bổ sung Bottom Tab Navigation và Cá nhân | Mục 06 và Hình 05 |
| Code và hình ảnh sự thay đổi giao diện | Mục 03–05, Hình 06–12 |
| Link Expo và tên MultiScreenApp | Mục 01 |

**Component tái sử dụng:** `CarCard`, `CarPhoto`, `FavoriteButton`, `Touch`, `Button`, `Metrics`, `BrandHeader`, `Screen`, `PageIntro`.

**Công nghệ:** React Native, Expo Snack, React Navigation, Context API, React Hooks, AsyncStorage, Ionicons và StyleSheet.

### Cấu trúc nộp bài

```text
React-Native/
└── Bai02/
    └── Bt04/
        ├── App.js
        ├── package.json
        ├── Readme.md
        └── images/
            ├── 01-home.png
            ├── 02-list.png
            ├── 03-detail.png
            ├── 04-back.png
            ├── 05-profile.png
            ├── 06-search.png
            ├── 07-filter.png
            ├── 08-sort.png
            ├── 09-favorite.png
            ├── 10-specifications.png
            ├── 11-style-before.png
            └── 12-style-after.png
```

### Trải nghiệm

Mở [MultiScreenApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/multiscreenapp), chọn chế độ thiết bị tương thích, sau đó thử chuyển tab, chọn xe, xem chi tiết, quay lại, tìm kiếm, lọc, sắp xếp và lưu vào My Garage.

*Ghi chú:* Đây là bộ sưu tập xe mơ ước phục vụ học tập, không phải cửa hàng hoặc garage sở hữu thật. Thông số là dữ liệu tham khảo theo phiên bản; nguồn ảnh và thông số được trình bày trong DetailScreen. Các ảnh studio từ trang ô tô thương mại cần được xác nhận quyền tái sử dụng trước khi công khai bản sao.

---

<div align="center">
  <img src="https://img.shields.io/badge/KHOI%20MOTORS-PERFORMANCE%20EDITION-C91528?style=for-the-badge&labelColor=151515" alt="KHOI MOTORS Performance Edition">
</div>
<p align="center"><b>Đam mê không chỉ nằm ở tốc độ, mà còn ở cách tạo nên trải nghiệm.</b></p>
<p align="center">Lê Ngọc Khôi · CDCNTT18B16<br>Bài 02 / BT04 · MultiScreenApp</p>
<p align="center"><a href="https://snack.expo.dev/@lengockhoi0601/multiscreenapp"><b>QUAY LẠI SHOWROOM →</b></a></p>
