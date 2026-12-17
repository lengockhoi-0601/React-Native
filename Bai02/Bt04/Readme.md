<div align="center">

# KHOI. MOTORS

**P E R F O R M A N C E &nbsp; E D I T I O N**

*Đam mê. Không giới hạn.*

**MultiScreenApp · Bộ sưu tập xe hơi**

<a href="https://snack.expo.dev/@lengockhoi0601/multiscreenapp">
  <img alt="Mở ứng dụng MultiScreenApp trên Expo Snack" src="https://img.shields.io/badge/EXPO-MultiScreenApp-C91528?style=for-the-badge&logo=expo&logoColor=white">
</a>

<img alt="Expo SDK 54" src="https://img.shields.io/badge/SDK-54-151515?style=flat-square">
<img alt="React Native" src="https://img.shields.io/badge/React%20Native-Mobile%20UI-151515?style=flat-square&logo=react&logoColor=white">
<img alt="React Navigation" src="https://img.shields.io/badge/Navigation-Stack%20%2B%20Tab-C91528?style=flat-square">

**Lê Ngọc Khôi &nbsp;·&nbsp; CDCNTT18B16**

</div>

---

## 01 / Thông tin bài thực hành

| Nội dung | Thông tin |
| :--- | :--- |
| Sinh viên | **Lê Ngọc Khôi** |
| MSSV | **CDCNTT18B16** |
| Học phần | React Native |
| Bài học | Bài 02 — Xây dựng giao diện ứng dụng với React Native |
| Bài tập | BT04 — Xây dựng ứng dụng nhiều màn hình |
| Tên bài nộp | **MultiScreenApp** |
| Đề tài | KHOI MOTORS — Bộ sưu tập xe hơi |
| Môi trường | Expo Snack · SDK 54 |
| Link ứng dụng | [Mở MultiScreenApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/multiscreenapp) |

## 02 / Ý tưởng thiết kế

KHOI MOTORS là bộ sưu tập những chiếc xe mơ ước của em, được xây dựng với cảm hứng từ catalogue và showroom xe thể thao cao cấp. Em lựa chọn phong cách **Performance Edition**, kết hợp hình ảnh xe nổi bật, cách trình bày thông số rõ ràng và bộ màu trắng – đen – đỏ mang dấu ấn cá nhân.

Ứng dụng gồm sáu mẫu xe: Porsche 911 GT3 RS, Ferrari SF90 Stradale, Lamborghini Revuelto, BMW M4 Competition, Mercedes-AMG GT 63 4MATIC+ và Nissan GT-R NISMO. Người dùng có thể khám phá danh sách, xem hồ sơ từng xe và lưu những mẫu xe yêu thích vào **My Garage**.

| Màu chủ đạo | Mã màu | Vai trò |
| :--- | :---: | :--- |
| Trắng ngà | `#F7F7F5` | Nền ứng dụng |
| Trắng | `#FFFFFF` | Thẻ xe, khối nội dung |
| Đen | `#151515` | Tiêu đề, chữ và các thành phần chính |
| Đỏ hiệu suất | `#C91528` | Điểm nhấn, nút, biểu tượng và tab đang chọn |
| Xám | `#686B6E` | Mô tả và thông tin phụ |

### Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách triển khai |
| :--- | :--- |
| HomeScreen | Trang chủ với xe nổi bật và bộ sưu tập |
| ListScreen | Danh sách xe, cho phép chọn một mẫu xe |
| DetailScreen | Hiển thị thông tin và thông số của xe được chọn |
| Nút quay lại | `navigation.goBack()` |
| Stack Navigation | Điều hướng từ trang chủ hoặc danh sách đến chi tiết |
| Bottom Tab Navigation (nâng cao) | Trang chủ · Bộ sưu tập · Cá nhân |
| Link Expo và tên MultiScreenApp | Được cung cấp tại mục 01 |
| Code và hình ảnh thay đổi giao diện | Minh họa trong các mục 03–06 |

---

## 03 / Kiến trúc điều hướng

Ứng dụng sử dụng Stack Navigation kết hợp Bottom Tab Navigation. Ba màn hình chính nằm trong `MainTabs`; khi người dùng chọn một mẫu xe, Stack mở `DetailScreen` ở phía trên. Điều này cho phép trở về màn hình trước mà không làm mất luồng điều hướng đang sử dụng.

```text
App
└── NavigationContainer
    └── Stack.Navigator
        ├── Main — MainTabs
        │   ├── Home — HomeScreen
        │   ├── List — ListScreen
        │   └── Profile — ProfileScreen
        └── Detail — DetailScreen
```

### Stack Navigation

Trích đoạn khai báo Stack trong `App.js`:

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

### Bottom Tab Navigation

Ba màn hình chính được khai báo trong `MainTabs`:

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

Màu của tab đang được chọn là `C.red`; tab chưa được chọn sử dụng `C.muted`. Biểu tượng tương ứng được hiển thị bằng Ionicons.

---

## 04 / Bốn màn hình chính

> Các đoạn code bên dưới được trích chọn và rút gọn cách xuống dòng từ `App.js` để tập trung vào phần giao diện và chức năng cần minh họa.

### 4.1. HomeScreen — Trang chủ

Trang chủ mang dấu ấn cá nhân với lời chào Khôi, khẩu hiệu “Đam mê. Không giới hạn.” và chiếc Porsche 911 GT3 RS nổi bật. Các component `CarPhoto`, `FavoriteButton`, `Metrics` và `Button` được kết hợp để tạo thành khu vực giới thiệu xe.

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

<p align="center">
  <img src="./images/01-home.png" alt="HomeScreen — Trang chủ KHOI MOTORS" width="310">
  <br>
  <em>Hình 01. Giao diện trang chủ và mẫu xe nổi bật.</em>
</p>

### 4.2. ListScreen — Bộ sưu tập

Mỗi mẫu xe được hiển thị bằng component `CarCard`. Danh sách lấy từ kết quả trả về của hàm `selectCars`, cho phép tái sử dụng giao diện thẻ xe khi dữ liệu thay đổi.

```jsx
{results.map((car) => (
  <CarCard
    key={car.id}
    car={car}
    navigation={navigation}
  />
))}
```

Khi nhấn vào thẻ xe, ứng dụng truyền mã xe sang màn hình Detail:

```jsx
const goDetail = (navigation, car) =>
  navigation.navigate('Detail', {
    carId: car.id,
  });
```

<p align="center">
  <img src="./images/02-list.png" alt="ListScreen — Danh sách các mẫu xe" width="310">
  <br>
  <em>Hình 02. Danh sách xe trong bộ sưu tập.</em>
</p>

### 4.3. DetailScreen — Hồ sơ mẫu xe và quay lại

`DetailScreen` nhận `carId` qua `route.params`, sau đó tìm mẫu xe tương ứng trong mảng dữ liệu. Người dùng có thể xem ảnh, thông số, mô tả, điểm đặc biệt và lưu xe vào garage.

```jsx
const car = CARS.find(
  (c) => c.id === route.params?.carId
);
```

```jsx
<Touch
  onPress={() => navigation.goBack()}
  style={s.back}
  label="Quay lại"
>
  <Icon name="arrow-back" />
</Touch>
```

<div align="center">

| Mở chi tiết xe | Nhấn nút quay lại |
| :---: | :---: |
| <img src="./images/03-detail.png" alt="DetailScreen — Chi tiết mẫu xe" width="280"> | <img src="./images/04-back.png" alt="Trở về ListScreen" width="280"> |
| *Hình 03. Màn hình chi tiết.* | *Hình 04. Trở về danh sách.* |

</div>

Hai hình minh họa luồng Stack Navigation: chọn xe từ danh sách → xem chi tiết → quay lại màn hình trước.

### 4.4. ProfileScreen — My Garage

Trang cá nhân hiển thị tên **Lê Ngọc Khôi**, MSSV **CDCNTT18B16**, số lượng xe đã lưu và các mẫu xe trong garage yêu thích.

```jsx
const { favorites, ready, storageError } = useGarage();

const saved = CARS.filter((c) =>
  favorites.includes(c.id)
);
```

```jsx
<Text style={s.memberName}>
  Lê Ngọc Khôi
</Text>

<Text style={s.memberCode}>
  CDCNTT18B16
</Text>
```

<p align="center">
  <img src="./images/05-profile.png" alt="ProfileScreen — Hồ sơ Lê Ngọc Khôi" width="310">
  <br>
  <em>Hình 05. Trang cá nhân được thiết kế theo phong cách thẻ thành viên KHOI MOTORS.</em>
</p>

---

## 05 / Các thành phần và sự thay đổi giao diện

### 5.1. View, Text, Image và StyleSheet — thiết kế thẻ xe

Các thành phần cơ bản của React Native được sử dụng để xây dựng giao diện nhất quán. `CarCard` kết hợp hình ảnh, tên hãng, tên xe và các thông tin tóm tắt; `CarPhoto` đảm nhiệm hiển thị ảnh.

```jsx
<CarPhoto
  car={car}
  style={{
    aspectRatio: compact ? 1.4 : 1.67,
  }}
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

Trong `CarPhoto`, thuộc tính `resizeMode` nhận giá trị `mode` (mặc định là `contain`). Ảnh sử dụng URL, có ảnh dự phòng và thông báo thử lại khi tải thất bại.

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

Trích đoạn `StyleSheet` định dạng thẻ xe và tiêu đề:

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

Hình 01, 02 và 03 ở mục 04 minh họa cách các thành phần trên phối hợp tạo ra giao diện xe thống nhất giữa các màn hình.

### 5.2. TextInput — thay đổi kết quả tìm kiếm

Khi người dùng nhập từ khóa, `onChangeText` cập nhật state `query`. Hàm lọc sử dụng từ khóa để cập nhật danh sách hiển thị, không yêu cầu tải lại ứng dụng.

```jsx
const [query, setQuery] = useState('');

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

<div align="center">

| Trước: danh sách đầy đủ | Sau: nhập từ khóa Ferrari |
| :---: | :---: |
| <img src="./images/02-list.png" alt="Danh sách trước tìm kiếm" width="280"> | <img src="./images/06-search.png" alt="Kết quả tìm kiếm Ferrari" width="280"> |
| *Hình 02. Chưa tìm kiếm.* | *Hình 06. Kết quả thay đổi theo từ khóa.* |

</div>

### 5.3. Bộ lọc và sắp xếp — thay đổi dữ liệu hiển thị

Các nút chọn thương hiệu cập nhật state `brand`. Thuộc tính `selected` và style `s.activeChip` phản ánh lựa chọn hiện tại.

```jsx
const [brand, setBrand] = useState('Tất cả');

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

Hàm `selectCars` kiểm tra thương hiệu, xuất xứ, từ khóa và trạng thái yêu thích. Khi chọn sắp xếp theo công suất, mảng kết quả được sắp xếp theo giá trị quy đổi sang kW.

```javascript
if (sort === 'power') {
  data.sort((a, b) => b.kw - a.kw);
}
```

<div align="center">

| Lọc theo thương hiệu | Sắp xếp theo công suất |
| :---: | :---: |
| <img src="./images/07-filter.png" alt="Danh sách đã lọc theo thương hiệu" width="280"> | <img src="./images/08-sort.png" alt="Danh sách sắp xếp theo công suất" width="280"> |
| *Hình 07. Kết quả lọc.* | *Hình 08. Thứ tự xe thay đổi.* |

</div>

### 5.4. Pressable và FavoriteButton — thay đổi trạng thái yêu thích

Component `Touch` sử dụng `Pressable` và bổ sung hiệu ứng thay đổi độ trong suốt, thu nhỏ nhẹ khi người dùng nhấn.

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

Trong `FavoriteButton`, biểu tượng trái tim được thay đổi theo trạng thái `saved`. Khi xe được yêu thích, icon chuyển thành hình trái tim đặc và sử dụng màu đỏ chủ đạo.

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

Danh sách yêu thích được dùng chung thông qua Context API và lưu bằng AsyncStorage khi bộ nhớ thiết bị khả dụng.

<p align="center">
  <img src="./images/09-favorite.png" alt="My Garage — Bộ sưu tập xe yêu thích" width="310">
  <br>
  <em>Hình 09. Những mẫu xe được lưu vào Garage yêu thích; giao diện được cập nhật theo state.</em>
</p>

### 5.5. View, Text và ScrollView — hiển thị thông số kỹ thuật

Màn hình chi tiết sử dụng `ScrollView` để người dùng có thể cuộn xem nội dung dài. Các thông số được tạo thành từng dòng từ mảng `rows`, kết hợp `View` và `Text`.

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

<p align="center">
  <img src="./images/10-specifications.png" alt="Bảng thông số kỹ thuật và thông tin xe" width="310">
  <br>
  <em>Hình 10. Thông số kỹ thuật trong DetailScreen.</em>
</p>

---

## 06 / So sánh giao diện trước và sau thay đổi màu sắc

Để minh chứng sự thay đổi giao diện của các thành phần và component, em thử nghiệm hai thuộc tính `red` và `redLight` trong đối tượng màu `C`. Hai ảnh được chụp ở cùng một màn hình, giữ nguyên bố cục và dữ liệu để quan sát tác động của việc thay đổi màu.

### Trước — màu xanh thử nghiệm

```javascript
red: '#2563EB',
redLight: '#EFF6FF',
```

### Sau — màu đỏ Performance Edition

```javascript
red: '#C91528',
redLight: '#FBECEF',
```

Những thuộc tính màu được dùng lại trong nhiều component. Ví dụ, `filterActive` định dạng bộ lọc đang mở và `brandLabel` định dạng tên thương hiệu:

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

<div align="center">

| Trước — màu xanh thử nghiệm | Sau — màu đỏ chủ đạo |
| :---: | :---: |
| <img src="./images/11-style-before.png" alt="Giao diện thử nghiệm màu xanh" width="280"> | <img src="./images/12-style-after.png" alt="Giao diện chính thức màu đỏ KHOI MOTORS" width="280"> |
| *Hình 11. Trước khi đổi màu nhấn.* | *Hình 12. Sau khi khôi phục màu đỏ.* |

</div>

**Nhận xét:** Việc dùng một bộ màu chung giúp các thành phần như nhãn thương hiệu, biểu tượng, nút bấm và tab đang chọn thay đổi đồng bộ mà không phải sửa riêng từng component. Phiên bản nộp bài giữ màu đỏ `#C91528`, phù hợp với phong cách thể thao của KHOI MOTORS.

---

## 07 / Component tái sử dụng và công nghệ

| Component / công nghệ | Vai trò |
| :--- | :--- |
| `HomeScreen`, `ListScreen`, `DetailScreen`, `ProfileScreen` | Bốn màn hình |
| `CarCard` | Thẻ xe tái sử dụng trong danh sách và My Garage |
| `CarPhoto` | Tải ảnh, xử lý lỗi ảnh và định dạng hiển thị |
| `FavoriteButton`, `Touch`, `Button` | Xử lý thao tác và trạng thái nhấn |
| `Metrics` | Hiển thị các chỉ số hiệu suất xe |
| `Screen`, `BrandHeader`, `PageIntro` | Bố cục dùng chung |
| React Navigation | Native Stack và Bottom Tabs |
| Context API, React Hooks | Quản lý state dùng chung |
| AsyncStorage | Lưu danh sách xe yêu thích |
| Ionicons, StyleSheet | Biểu tượng và định dạng giao diện |

## 08 / Cấu trúc thư mục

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

### Trải nghiệm ứng dụng

1. Mở [MultiScreenApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/multiscreenapp).
2. Chọn thiết bị mô phỏng hoặc mở ứng dụng bằng Expo Go với SDK tương thích.
3. Khám phá các tab **Trang chủ**, **Bộ sưu tập** và **Cá nhân**.
4. Chọn một mẫu xe để xem chi tiết, thử nút quay lại, tìm kiếm, lọc, sắp xếp và yêu thích.

### Ghi chú về dữ liệu, hình ảnh

Bộ sưu tập là ứng dụng học tập, không phải cửa hàng bán xe hay garage sở hữu thật. Các đường dẫn nguồn thông số và ảnh được trình bày tại màn hình chi tiết. Thông số mang tính tham khảo theo phiên bản từng xe. Một số ảnh studio lấy từ các trang ô tô thương mại nên cần xác nhận quyền tái sử dụng trước khi công khai bản sao ảnh.

---

<div align="center">

**KHOI. MOTORS**

*Đam mê. Không giới hạn.*

**Lê Ngọc Khôi · CDCNTT18B16**

Bài 02 · BT04 · MultiScreenApp

[TRẢI NGHIỆM ỨNG DỤNG TRÊN EXPO](https://snack.expo.dev/@lengockhoi0601/multiscreenapp)

</div>
