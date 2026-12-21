<div align="center">

<img src="https://img.shields.io/badge/KB-HERITAGE%20PREMIUM-132D23?style=for-the-badge&labelColor=AD8B51" alt="KHOI BARBER Heritage Premium" />

# KHOI BARBER

### H E R I T A G E &nbsp; P R E M I U M

*Timeless Style. Refined Gentlemen.*

**Ứng dụng đặt lịch cắt tóc nam · BookingApp**

<img src="https://img.shields.io/badge/React%20Native-132D23?style=flat-square&logo=react&logoColor=E5D2AC" alt="React Native" />
<img src="https://img.shields.io/badge/Expo-132D23?style=flat-square&logo=expo&logoColor=E5D2AC" alt="Expo" />
<img src="https://img.shields.io/badge/JavaScript-AD8B51?style=flat-square&logo=javascript&logoColor=FFFFFF" alt="JavaScript" />
<img src="https://img.shields.io/badge/Stack%20Navigation-132D23?style=flat-square" alt="Stack Navigation" />
<img src="https://img.shields.io/badge/Old%20Money%20Aesthetic-AD8B51?style=flat-square" alt="Old Money Aesthetic" />

<br />

<a href="https://snack.expo.dev/@lengockhoi0601/bookingapp"><img src="https://img.shields.io/badge/TR%E1%BA%A2I%20NGHI%E1%BB%86M%20BOOKINGAPP-132D23?style=for-the-badge&logo=expo&logoColor=E5D2AC" alt="Mở BookingApp trên Expo Snack" /></a>

**Lê Ngọc Khôi** · CDCNTT18B16

Bài 2 — Xây dựng giao diện ứng dụng với React Native<br />
Bài tập 7 — Ứng dụng đặt lịch dịch vụ

</div>

---

## 01 · Giới thiệu dự án

> **Phong cách không chạy theo xu hướng. Phong cách tạo nên dấu ấn.**

**KHOI BARBER — Heritage Premium** là ứng dụng mô phỏng quy trình đặt lịch dịch vụ cắt tóc nam, được xây dựng bằng React Native trên Expo Snack. Dự án lấy cảm hứng từ thẩm mỹ Old Money: tinh tế, cổ điển, lịch lãm và đề cao bản sắc cá nhân.

Người dùng có thể khám phá bộ sưu tập dịch vụ, xem thông tin chi tiết, lựa chọn ngày và khung giờ, nhập tên khách hàng, kiểm tra hoặc chỉnh sửa lịch hẹn trước khi xác nhận. Kết thúc quy trình, ứng dụng tạo phiếu xác nhận điện tử **The Gentleman Pass**.

Ứng dụng sử dụng dữ liệu giả lập, không kết nối cơ sở dữ liệu, không gửi lịch hẹn đến cửa hàng thực tế và không thực hiện thanh toán trực tuyến.

### Thông tin bài thực hành

| Nội dung | Thông tin |
| :--- | :--- |
| Sinh viên | **Lê Ngọc Khôi** |
| MSSV | **CDCNTT18B16** |
| Bài thực hành | Bài 2 — BT07 |
| Tên dự án | BookingApp |
| Thương hiệu | KHOI BARBER — Heritage Premium |
| Công nghệ | React Native, Expo, JavaScript |
| Thư mục nộp | `React-Native/Bai02/Bt07` |
| Link chạy ứng dụng | [Expo Snack — BookingApp](https://snack.expo.dev/@lengockhoi0601/bookingapp) |

## 02 · Nhận diện thương hiệu

<div align="center">

| Heritage Green | Parchment | Antique Brass | Dark Walnut | Warm Ivory |
| :---: | :---: | :---: | :---: | :---: |
| ![#132D23](https://img.shields.io/badge/%23132D23-132D23?style=flat-square) | ![#F7F3E9](https://img.shields.io/badge/%23F7F3E9-F7F3E9?style=flat-square&labelColor=F7F3E9) | ![#AD8B51](https://img.shields.io/badge/%23AD8B51-AD8B51?style=flat-square) | ![#382D26](https://img.shields.io/badge/%23382D26-382D26?style=flat-square) | ![#FFFCF6](https://img.shields.io/badge/%23FFFCF6-FFFCF6?style=flat-square) |

</div>

- **Logo KB:** monogram viền kép, thể hiện nhận diện cá nhân của tác giả.
- **Typography:** tiêu đề serif cổ điển, nội dung dễ đọc. Trên Web sử dụng Times New Roman nhằm hạn chế lỗi dấu tiếng Việt.
- **Hình ảnh:** ảnh minh họa dịch vụ barber với bố cục editorial.
- **Tương tác:** banner chuyển ảnh, thẻ dịch vụ, lịch chọn ngày, trạng thái khung giờ và hiệu ứng xác nhận.
- **Phiếu điện tử:** The Gentleman Pass sử dụng xanh rừng và vàng đồng đồng bộ với thương hiệu.

`constants/theme.js` — trích đoạn định nghĩa màu và font dùng chung:

```javascript
export const COLORS = {
  primary: '#132D23',
  background: '#F7F3E9',
  card: '#FFFCF6',
  gold: '#AD8B51',
  goldDark: '#816232',
  goldLight: '#E5D2AC',
  border: '#DDD3BE',
  // Các màu bổ sung được khai báo trong file theme.js.
};

export const FONTS = {
  serif: Platform.select({
    ios: 'Times New Roman',
    android: 'serif',
    web: '"Times New Roman", serif',
    default: 'serif',
  }),
};
```

## 03 · Bộ sưu tập dịch vụ

| Dịch vụ | Danh mục | Thời lượng | Giá |
| :--- | :--- | ---: | ---: |
| The Signature Cut | Cắt tóc | 30 phút | 100.000 đ |
| The Royal Shave | Cạo râu | 20 phút | 70.000 đ |
| The Classic Perm | Uốn & nhuộm | 90 phút | 350.000 đ |
| The Heritage Color | Uốn & nhuộm | 60 phút | 300.000 đ |
| The Gentleman Ritual | Combo | 60 phút | 199.000 đ |
| The Royal Experience | Combo | 120 phút | 499.000 đ |

## 04 · Giao diện và chức năng

### 4.1 — Khởi động & trang chủ

<table>
  <tr>
    <td align="center"><img src="images/01_SplashScreen.png" width="245" alt="Splash Screen" /></td>
    <td align="center"><img src="images/02_TrangChu.png" width="245" alt="Giao diện trang chủ" /></td>
    <td align="center"><img src="images/03_BannerCarousel.png" width="245" alt="Banner chuyển ảnh" /></td>
  </tr>
  <tr>
    <td align="center"><b>01. Splash Screen</b><br />Logo KB và hiệu ứng mở ứng dụng</td>
    <td align="center"><b>02. Trang chủ</b><br />Nhận diện thương hiệu Old Money</td>
    <td align="center"><b>03. Banner Carousel</b><br />Tự động đổi ảnh và điều hướng</td>
  </tr>
</table>

### 4.2 — Khám phá bộ sưu tập

<table>
  <tr>
    <td align="center"><img src="images/04_DanhSachDichVu.png" width="245" alt="Danh sách dịch vụ" /></td>
    <td align="center"><img src="images/05_TimKiemDichVu.png" width="245" alt="Tìm kiếm dịch vụ" /></td>
    <td align="center"><img src="images/06_LocDanhMuc.png" width="245" alt="Lọc danh mục" /></td>
  </tr>
  <tr>
    <td align="center"><b>04. The Collection</b><br />Danh sách dịch vụ và giá</td>
    <td align="center"><b>05. Tìm kiếm</b><br />Hỗ trợ từ khóa không dấu</td>
    <td align="center"><b>06. Danh mục</b><br />Lọc dịch vụ theo nhu cầu</td>
  </tr>
</table>

### 4.3 — Chi tiết & đặt lịch

<table>
  <tr>
    <td align="center"><img src="images/07_ChiTietDichVu.png" width="245" alt="Chi tiết dịch vụ" /></td>
    <td align="center"><img src="images/08_ChonNgayGio.png" width="245" alt="Chọn ngày và khung giờ" /></td>
    <td align="center"><img src="images/09_NhapThongTin.png" width="245" alt="Nhập thông tin khách hàng" /></td>
  </tr>
  <tr>
    <td align="center"><b>07. Chi tiết dịch vụ</b><br />Ảnh, mô tả, giá và thời lượng</td>
    <td align="center"><b>08. Chọn ngày & giờ</b><br />DateSelector và TimeSlot</td>
    <td align="center"><b>09. Thông tin quý khách</b><br />TextInput và tóm tắt lịch hẹn</td>
  </tr>
</table>

### 4.4 — Kiểm tra & hoàn tất

<table>
  <tr>
    <td align="center"><img src="images/10_KiemTraDuLieu.png" width="245" alt="Kiểm tra dữ liệu" /></td>
    <td align="center"><img src="images/11_KiemTraLichHen.png" width="245" alt="Kiểm tra lịch hẹn" /></td>
    <td align="center"><img src="images/12_ThayDoiLichHen.png" width="245" alt="Thay đổi lịch hẹn" /></td>
  </tr>
  <tr>
    <td align="center"><b>10. Kiểm tra dữ liệu</b><br />Thông báo khi thiếu thông tin</td>
    <td align="center"><b>11. Kiểm tra lịch hẹn</b><br />Xem lại trước xác nhận</td>
    <td align="center"><b>12. Thay đổi lịch hẹn</b><br />Chỉnh sửa ngày, giờ và tên</td>
  </tr>
</table>

<div align="center">

<img src="images/13_XacNhanThanhCong.png" width="320" alt="Phiếu The Gentleman Pass xác nhận đặt lịch thành công" />

**13. THE GENTLEMAN PASS**

Phiếu xác nhận điện tử với mã đặt lịch tự động, thông tin khách hàng, ngày giờ, dịch vụ và tổng chi phí.

</div>

## 05 · Kiến trúc ứng dụng

```mermaid
flowchart TD
    A["Splash Screen"] --> B["HomeScreen"]
    B -->|"Chọn dịch vụ"| C["ServiceDetailScreen"]
    C -->|"Đặt lịch ngay"| D["BookingScreen"]
    D -->|"Kiểm tra lịch hẹn"| E["Xem lại thông tin"]
    E -->|"Thay đổi thông tin"| D
    E -->|"Xác nhận đặt lịch"| F["ConfirmationScreen"]
    F -->|"Về trang chủ"| B
    C -->|"Quay lại"| B
    D -->|"Quay lại"| C
    classDef green fill:#132D23,stroke:#AD8B51,color:#FFFFFF;
    classDef ivory fill:#F7F3E9,stroke:#AD8B51,color:#132D23;
    class A,B,C,D,F green;
    class E ivory;
```

Bước xem lại thông tin nằm trong `BookingScreen`, không tạo thêm một route bắt buộc. Splash Screen là giao diện khởi động bổ sung trước khi hiển thị Stack Navigator.

### Cấu trúc mã nguồn

```text
Bt07/
├── App.js
├── package.json
├── components/
│   ├── BrandLogo.js
│   ├── ServiceCard.js
│   ├── DateSelector.js
│   ├── TimeSlot.js
│   └── BookingSummary.js
├── screens/
│   ├── HomeScreen.js
│   ├── ServiceDetailScreen.js
│   ├── BookingScreen.js
│   └── ConfirmationScreen.js
├── constants/
│   └── theme.js
├── data/
│   └── services.js
├── utils/
│   └── format.js
├── images/
│   ├── 01_SplashScreen.png
│   ├── ...
│   └── 13_XacNhanThanhCong.png
└── Readme.md
```

## 06 · Màn hình bắt buộc và các đoạn code tiêu biểu

Các đoạn code dưới đây được trích từ mã nguồn phiên bản Heritage Premium; phần style và các thuộc tính không liên quan được lược bớt để tập trung vào kỹ thuật.

### 6.1 — HomeScreen

**File:** [screens/HomeScreen.js](screens/HomeScreen.js)

Trang chủ quản lý danh mục, từ khóa tìm kiếm và banner bằng `useState`. Danh sách dịch vụ được lọc và truyền vào component `ServiceCard` thông qua props.

```jsx
const [category, setCategory] = useState('Tất cả');
const [search, setSearch] = useState('');
const [bannerIndex, setBannerIndex] = useState(0);
const [playing, setPlaying] = useState(true);

const filtered = SERVICES.filter((service) => {
  const matchCategory =
    category === 'Tất cả' || service.category === category;

  return (
    matchCategory &&
    normalize(
      `${service.name} ${service.subtitle} ${service.category}`
    ).includes(normalize(search))
  );
});
```

```jsx
{filtered.map((service) => (
  <ServiceCard
    key={service.id}
    service={service}
    featured={
      service.featured &&
      category === 'Tất cả' &&
      !search.trim()
    }
    onPress={() =>
      navigation.navigate('ServiceDetail', { service })
    }
  />
))}
```

**Thay đổi giao diện:** banner đơn được nâng cấp thành carousel với nút tạm dừng, nút chuyển ảnh và chỉ báo vị trí; danh sách bổ sung thẻ Signature nổi bật, ô tìm kiếm và bộ lọc. Minh chứng: ảnh **02–06**.

### 6.2 — ServiceDetailScreen

**File:** [screens/ServiceDetailScreen.js](screens/ServiceDetailScreen.js)

Sử dụng `route.params` để nhận dịch vụ được lựa chọn ở trang chủ; hiển thị mô tả, giá, thời lượng và quyền lợi trước khi chuyển sang đặt lịch.

```jsx
const { service } = route.params;

<Text style={styles.heroTitle}>{service.name}</Text>
<Text style={styles.value}>{service.duration} phút</Text>
<Text style={styles.value}>{formatMoney(service.price)}</Text>

<ActionButton
  title="Đặt lịch ngay"
  icon="calendar-outline"
  onPress={() =>
    navigation.navigate('Booking', { service })
  }
/>
```

**Thay đổi giao diện:** ảnh lớn có lớp gradient, thẻ thông tin hai cột, danh sách quyền lợi với biểu tượng đánh dấu và nút đặt lịch cố định cuối màn hình. Minh chứng: ảnh **07**.

### 6.3 — BookingScreen

**File:** [screens/BookingScreen.js](screens/BookingScreen.js)

Dùng `useState` quản lý ngày, giờ, tên quý khách, trạng thái kiểm tra và lỗi nhập liệu.

```jsx
const [date, setDate] = useState(() => getDates()[0].key);
const [time, setTime] = useState('');
const [customerName, setCustomerName] = useState('');
const [review, setReview] = useState(false);
const [error, setError] = useState('');
```

```jsx
<DateSelector
  selected={date}
  onSelect={(value) => {
    setDate(value);
    setTime('');
    setError('');
  }}
/>

<TextInput
  value={customerName}
  onChangeText={(value) => {
    setCustomerName(value);
    setError('');
  }}
  placeholder="Nhập họ và tên quý khách"
  maxLength={80}
  autoCapitalize="words"
  style={styles.input}
/>
```

Việc kiểm tra thông tin được thực hiện trước khi xem lại và trước khi xác nhận:

```javascript
function validate() {
  if (!time || isBlocked(time)) {
    setError('Vui lòng chọn khung giờ còn trống.');
    return false;
  }

  if (customerName.trim().length < 2) {
    setError('Vui lòng nhập họ và tên hợp lệ.');
    return false;
  }

  setError('');
  return true;
}

function handleReview() {
  if (validate()) {
    setReview(true);
  }
}
```

```javascript
function handleConfirm() {
  if (!validate()) {
    setReview(false);
    return;
  }

  const booking = {
    service,
    date,
    time,
    customerName: customerName.trim(),
    code: `KB-${Date.now().toString(36).slice(-6).toUpperCase()}`,
  };

  navigation.replace('Confirmation', { booking });
}
```

**Thay đổi giao diện:** thêm thanh tiến trình hai bước, ngày dạng thẻ cuộn ngang, chia giờ thành buổi sáng/buổi chiều, trạng thái giờ không khả dụng và khu vực xem lại trước khi xác nhận. Minh chứng: ảnh **08–12**.

### 6.4 — ConfirmationScreen

**File:** [screens/ConfirmationScreen.js](screens/ConfirmationScreen.js)

Nhận đối tượng lịch hẹn từ `BookingScreen`, hiển thị thông tin xác nhận và mã đặt lịch tự động.

```jsx
const { booking } = route.params;

<BookingSummary
  service={booking.service}
  customerName={booking.customerName}
  date={booking.date}
  time={booking.time}
  dark
/>

<Text selectable style={styles.bookingCode}>
  {booking.code}
</Text>
```

```javascript
function goHome() {
  navigation.reset({
    index: 0,
    routes: [{ name: 'Home' }],
  });
}
```

**Thay đổi giao diện:** từ màn hình thông báo thông thường thành phiếu The Gentleman Pass với logo viền kép, hiệu ứng xác nhận, thông tin đặt lịch và mã vạch minh họa (không quét được). Minh chứng: ảnh **13**.

## 07 · Các component bắt buộc

### 7.1 — ServiceCard

**File:** [components/ServiceCard.js](components/ServiceCard.js)

Component nhận `service`, `onPress` và `featured` qua props. Sử dụng `Pressable` để người dùng mở chi tiết dịch vụ.

```jsx
export default function ServiceCard({
  service,
  onPress,
  featured = false,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.card, featured && styles.featuredCard]}
    >
      <Image source={{ uri: service.image }} style={styles.image} />
      <Text style={styles.name}>{service.name}</Text>
      <Text style={styles.price}>{formatMoney(service.price)}</Text>
      <Text style={styles.timeText}>{service.duration} phút</Text>
    </Pressable>
  );
}
```

*Trích đoạn giản lược phần bố cục.* Hai dạng thẻ được thiết kế cho dịch vụ thường và dịch vụ Signature. Minh chứng: ảnh **04–06**.

### 7.2 — DateSelector

**File:** [components/DateSelector.js](components/DateSelector.js)

Tạo danh sách ngày từ `getDates()`, cho phép lựa chọn 14 ngày tính từ ngày hiện tại. Ngày được chọn có màu xanh rừng; mỗi thẻ thể hiện cả thứ, ngày và tháng.

```jsx
const dates = getDates();
const activeDate =
  dates.find((item) => item.key === selected) || dates[0];

<Text style={styles.month}>
  Tháng {activeDate.month} năm {activeDate.year}
</Text>

{dates.map((item) => {
  const active = item.key === selected;

  return (
    <Pressable
      key={item.key}
      onPress={() => onSelect(item.key)}
      accessibilityState={{ selected: active }}
      style={[styles.card, active && styles.activeCard]}
    >
      <Text style={styles.day}>
        {String(item.day).padStart(2, '0')}
      </Text>
      <Text style={styles.monthShort}>Th.{item.month}</Text>
    </Pressable>
  );
})}
```

*Trích đoạn giản lược.* Thay đổi màu và trạng thái dựa vào props `selected`. Minh chứng: ảnh **08**.

### 7.3 — TimeSlot

**File:** [components/TimeSlot.js](components/TimeSlot.js)

Hiển thị khung giờ còn trống, đang chọn hoặc không khả dụng. Các khung giờ không khả dụng được vô hiệu hóa và gạch ngang.

```jsx
<Pressable
  disabled={disabled}
  onPress={onPress}
  accessibilityState={{ selected, disabled }}
  style={({ pressed }) => [
    styles.slot,
    selected && styles.selected,
    disabled && styles.disabled,
    pressed && { opacity: 0.8 },
  ]}
>
  <Text style={[
    styles.text,
    selected && styles.selectedText,
    disabled && styles.disabledText,
  ]}>
    {time}
  </Text>
</Pressable>
```

BookingScreen phân nhóm dựa trên thời gian bắt đầu:

```javascript
const timeGroups = [
  {
    label: 'Buổi sáng',
    icon: 'sunny-outline',
    slots: TIME_SLOTS.filter((slot) => slot < '12:00'),
  },
  {
    label: 'Buổi chiều',
    icon: 'partly-sunny-outline',
    slots: TIME_SLOTS.filter((slot) => slot >= '12:00'),
  },
];
```

Minh chứng: ảnh **08, 12**.

### 7.4 — BookingSummary

**File:** [components/BookingSummary.js](components/BookingSummary.js)

Tái sử dụng component ở hai màn hình. Dữ liệu được truyền qua props; chế độ `dark` đồng bộ với phiếu Gentleman Pass.

```jsx
export default function BookingSummary({
  service,
  customerName,
  date,
  time,
  dark = false,
}) {
  const main = dark ? COLORS.goldLight : COLORS.primary;
  const muted = dark ? '#C5B99E' : COLORS.muted;

  const rows = [
    { icon: 'person-outline', label: 'Quý khách',
      value: customerName.trim() || 'Chưa cung cấp' },
    { icon: 'cut-outline', label: 'Dịch vụ', value: service.name },
    { icon: 'calendar-outline', label: 'Ngày hẹn',
      value: date || 'Chưa chọn' },
    { icon: 'time-outline', label: 'Khung giờ',
      value: time || 'Chưa chọn' },
    { icon: 'hourglass-outline', label: 'Thời lượng',
      value: `${service.duration} phút` },
  ];

  // Phần JSX hiển thị rows và tổng chi phí.
}
```

Minh chứng: ảnh **09, 11, 13**.

## 08 · Stack Navigation và kỹ thuật sử dụng

### Điều hướng giữa bốn màn hình

**File:** [App.js](App.js)

```jsx
const Stack = createNativeStackNavigator();

<NavigationContainer theme={navigationTheme}>
  <Stack.Navigator
    initialRouteName="Home"
    screenOptions={{ headerShown: false, animation: 'fade' }}
  >
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen
      name="ServiceDetail"
      component={ServiceDetailScreen}
    />
    <Stack.Screen name="Booking" component={BookingScreen} />
    <Stack.Screen
      name="Confirmation"
      component={ConfirmationScreen}
      options={{ gestureEnabled: false }}
    />
  </Stack.Navigator>
</NavigationContainer>
```

| Kỹ thuật | Ứng dụng trong BookingApp |
| :--- | :--- |
| Stack Navigation | Điều hướng giữa bốn màn hình |
| Route Params | Truyền service và booking giữa các màn hình |
| Props | Truyền dữ liệu, trạng thái và callback vào component |
| useState | Quản lý lựa chọn dịch vụ, ngày giờ, tên và bước kiểm tra |
| TextInput | Tìm kiếm dịch vụ, nhập tên khách hàng |
| Pressable | Nút bấm, thẻ dịch vụ, chọn ngày và giờ |
| useEffect | Banner tự động và hiệu ứng khởi động/xác nhận |
| StyleSheet | Thiết kế giao diện đồng bộ |
| Expo Linear Gradient | Chuyển màu trên banner và ảnh chi tiết |
| Expo Vector Icons | Biểu tượng thống nhất giữa các màn hình |

## 09 · Đối chiếu yêu cầu bài tập

| Yêu cầu của đề bài | Minh chứng |
| :--- | :--- |
| Trang chủ có banner và danh sách dịch vụ | HomeScreen, ảnh 02–06 |
| Tên, hình ảnh, thời lượng và giá của dịch vụ | ServiceCard, ảnh 04 |
| Nhấn vào dịch vụ để xem chi tiết | ServiceDetailScreen, ảnh 07 |
| Chọn ngày và giờ | DateSelector, TimeSlot, ảnh 08 |
| Nhập tên khách hàng | TextInput, ảnh 09 |
| Nhấn xác nhận để hiển thị thông tin đặt lịch | ConfirmationScreen, ảnh 13 |
| Quay lại và thay đổi trước khi xác nhận | BookingScreen, ảnh 11–12 |
| Đủ bốn màn hình bắt buộc | Thư mục screens/ |
| Đủ bốn component bắt buộc | Thư mục components/ |
| Stack Navigation, tham số, props, useState, Pressable, TextInput | Các đoạn code mục 06–08 |
| Quy trình đặt lịch giả lập hoàn chỉnh | Ảnh 07–13 và link Expo |

## 10 · Hướng dẫn trải nghiệm

1. Truy cập [BookingApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/bookingapp).
2. Chọn **Web Preview** để khởi chạy ứng dụng.
3. Chọn một dịch vụ từ bộ sưu tập.
4. Nhấn **Đặt lịch ngay**.
5. Chọn ngày và giờ còn khả dụng, nhập họ tên.
6. Nhấn **Kiểm tra lịch hẹn**; chỉnh sửa nếu cần.
7. Nhấn **Xác nhận đặt lịch** để xem The Gentleman Pass.
8. Nhấn **Về trang chủ** để bắt đầu quy trình mới.

> Lưu ý: ứng dụng phục vụ mục đích học tập. Các khung giờ được giả lập; ảnh dịch vụ tải trực tuyến từ Unsplash, do đó cần kết nối mạng để hiển thị. Phiên bản Web có thể sử dụng phiên bản react-native-screens khác với phiên bản khuyến nghị của Expo SDK nhằm tránh lỗi bundling; giữ nguyên package.json của bản Snack đang chạy ổn định. Khả năng tương thích trên thiết bị native cần được kiểm thử riêng.

### Nguồn hình ảnh

Ảnh chụp giao diện trong thư mục `images/` là ảnh minh chứng của dự án. Ảnh minh họa banner và dịch vụ sử dụng [Unsplash](https://unsplash.com/), bao gồm ảnh [Classic Barbershop Shave — Arthur Humeau](https://unsplash.com/photos/grayscale-photo-of-man-shaving-his-beard-Twd3yaqA2NM).

---

<div align="center">

<img src="https://img.shields.io/badge/KHOI%20BARBER-EST.%20MMXXVI-132D23?style=for-the-badge&labelColor=AD8B51" alt="KHOI BARBER EST. MMXXVI" />

### Lê Ngọc Khôi

*Designed & Developed by Lê Ngọc Khôi*

**CDCNTT18B16 · React Native · BT07**

*Timeless Style. Refined Gentlemen.*

[Trải nghiệm BookingApp](https://snack.expo.dev/@lengockhoi0601/bookingapp)

</div>
