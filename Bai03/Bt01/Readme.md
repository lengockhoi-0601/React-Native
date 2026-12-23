<!-- Khoi AllertApp • Bài 03 / Bt01 • Lê Ngọc Khôi -->
<div align="center">

<img src="https://img.shields.io/badge/K.-242424?style=for-the-badge&labelColor=242424&color=FFDC72" alt="Khoi AllertApp - K." />

# Khoi AllertApp.
### Ứng dụng xác nhận thao tác

**Thao tác đơn giản. Xác nhận an toàn.**

[![React Native](https://img.shields.io/badge/React%20Native-D8ED9B?style=for-the-badge&logo=react&logoColor=242424)](https://reactnative.dev/)
[![Expo Snack](https://img.shields.io/badge/Expo%20Snack-FFDC72?style=for-the-badge&logo=expo&logoColor=242424)](https://snack.expo.dev/)
![JavaScript](https://img.shields.io/badge/JavaScript-FFB6A6?style=for-the-badge&logo=javascript&logoColor=242424)
![Version](https://img.shields.io/badge/Version-1.1-D6C8FF?style=for-the-badge&labelColor=242424)

**Lê Ngọc Khôi · CDCNTT18B16**

Bài 03: Sử dụng các API · Bt01 · React Native

</div>

---

## 🟡 01 · Giới thiệu

**Khoi AllertApp** là ứng dụng xác nhận thao tác cá nhân được xây dựng bằng React Native trên Expo Snack. Ứng dụng giúp minh họa cách hiển thị thông báo, yêu cầu người dùng xác nhận các thao tác quan trọng và phản hồi lựa chọn trực tiếp trên giao diện.

Phiên bản **v1.1** mang phong cách **Playful Geometry** với bảng màu pastel, hình học sáng tạo, viền tối và hiệu ứng nhấn. Bên cạnh ba chức năng bắt buộc, ứng dụng có bộ đếm, lịch sử thao tác và tính năng bắt đầu phiên mới.

| Thông tin | Nội dung |
| --- | --- |
| Sinh viên | **Lê Ngọc Khôi** |
| MSSV | `CDCNTT18B16` |
| Bài thực hành | Bài 03 – Sử dụng các API |
| Bài tập | Bt01 – Ứng dụng xác nhận thao tác |
| Tên Snack | `AllertApp` |
| Tên hiển thị | **Khoi AllertApp** |
| Phiên bản | v1.1 |
| Thư mục nộp | `React-Native/Bai03/Bt01` |

## 🚀 02 · Trải nghiệm trực tuyến

<!-- Thay THAY_LINK_EXPO_SNACK bằng link chia sẻ Snack thật trước khi nộp. -->
<div align="center">

[![Mở AllertApp](https://img.shields.io/badge/Mở%20AllertApp%20trên%20Expo%20Snack-FFDC72?style=for-the-badge&logo=expo&logoColor=242424)](THAY_LINK_EXPO_SNACK)

</div>

**Tên dự án Expo:** `AllertApp`

**Link chia sẻ:** `THAY_LINK_EXPO_SNACK` (cập nhật trước khi nộp).

Mở liên kết trên, chọn **Web** để chạy ngay trên trình duyệt. Có thể sử dụng Expo Go để thử hộp thoại Alert gốc trên thiết bị tương thích.

## 🎨 03 · Playful Geometry — bộ nhận diện giao diện

<table>
  <tr>
    <td align="center"><img src="https://img.shields.io/badge/Cream-FFF9ED?style=for-the-badge" alt="Cream" /><br/><code>#FFF9ED</code><br/>Nền</td>
    <td align="center"><img src="https://img.shields.io/badge/Sunny-FFDC72?style=for-the-badge" alt="Sunny" /><br/><code>#FFDC72</code><br/>Tiêu đề, chờ</td>
    <td align="center"><img src="https://img.shields.io/badge/Lime-D8ED9B?style=for-the-badge" alt="Lime" /><br/><code>#D8ED9B</code><br/>Lưu, xác nhận</td>
  </tr>
  <tr>
    <td align="center"><img src="https://img.shields.io/badge/Coral-FFB6A6?style=for-the-badge" alt="Coral" /><br/><code>#FFB6A6</code><br/>Xóa, hủy</td>
    <td align="center"><img src="https://img.shields.io/badge/Lavender-D6C8FF?style=for-the-badge" alt="Lavender" /><br/><code>#D6C8FF</code><br/>Thoát</td>
    <td align="center"><img src="https://img.shields.io/badge/Charcoal-242424?style=for-the-badge" alt="Charcoal" /><br/><code>#242424</code><br/>Chữ và viền</td>
  </tr>
</table>

- Logo chữ **K.**, avatar **NK** và thông tin sinh viên mang dấu ấn cá nhân.
- Nút chức năng phân biệt bằng màu, biểu tượng Feather và nhãn tiếng Việt.
- Bo góc, viền đậm và hiệu ứng thu nhỏ nhẹ khi nhấn.
- Bố cục một cột trên màn hình nhỏ; hai cột từ chiều rộng 800 trở lên.

### Giao diện chính

<p align="center"><img src="images/01-home.png" width="760" alt="Giao diện ban đầu: tiêu đề, nút chức năng, kết quả và thống kê." /></p>
<p align="center"><sub><b>Ảnh 01.</b> Giao diện ban đầu: tiêu đề, nút chức năng, kết quả và thống kê.</sub></p>

## ✨ 04 · Chức năng

| Thao tác | Phản hồi của ứng dụng |
| --- | --- |
| 🟢 **Lưu thông tin** | Hiển thị thông báo thành công và kết quả lưu mô phỏng. |
| 🔴 **Xóa dữ liệu** | Hiển thị hộp thoại Đồng ý / Hủy bỏ; chỉ xác nhận xóa khi chọn Đồng ý. |
| 🟣 **Thoát** | Hiển thị hộp thoại xác nhận kết thúc phiên; chọn Hủy bỏ để tiếp tục. |
| 🟡 **Kết quả thao tác** | Cập nhật tiêu đề, nội dung, biểu tượng, màu sắc và thời gian. |
| 📊 **Thống kê phiên** | Đếm tổng thao tác, số xác nhận và số hủy. |
| 🕒 **Lịch sử thao tác** | Hiển thị tối đa 5 thao tác gần nhất, mới nhất ở trên. |
| 🔄 **Bắt đầu phiên mới** | Khôi phục các nút chức năng, đặt lại bộ đếm và lịch sử. |

> Lưu và xóa dữ liệu được mô phỏng để phục vụ bài thực hành. Thoát kết thúc phiên trong ứng dụng, không đóng trình duyệt. Lịch sử được lưu trong state trong phiên, không sử dụng cơ sở dữ liệu.

## 🧩 05 · Cấu trúc mã nguồn

```text
React-Native/
└── Bai03/
    └── Bt01/
        ├── App.js
        ├── package.json
        ├── components/
        │   ├── ActionButton.js
        │   ├── GeometryArt.js
        │   ├── ResultCard.js
        │   ├── ConfirmDialog.js
        │   ├── SessionStats.js
        │   └── ActionHistory.js
        ├── constants/
        │   └── colors.js
        ├── styles/
        │   └── styles.js
        ├── utils/
        │   └── session.js
        ├── images/
        │   └── 01-home.png ... 11-restart.png
        └── Readme.md
```

| Thành phần | Vai trò |
| --- | --- |
| [App.js](App.js) | Điều phối state, xử lý sự kiện, lựa chọn nền tảng và bố cục chính. |
| [ActionButton](components/ActionButton.js) | Nút thao tác tái sử dụng nhận props, có hiệu ứng nhấn. |
| [GeometryArt](components/GeometryArt.js) | Hình tròn, hình vuông xoay và biểu tượng check. |
| [ConfirmDialog](components/ConfirmDialog.js) | Modal Web với nội dung và nút được truyền từ App. |
| [ResultCard](components/ResultCard.js) | Hiển thị phản hồi và thời gian thực hiện. |
| [SessionStats](components/SessionStats.js) | Ba thẻ thống kê tính từ lịch sử. |
| [ActionHistory](components/ActionHistory.js) | Danh sách thao tác gần nhất, giao diện rỗng khi chưa có dữ liệu. |
| [colors.js](constants/colors.js) | Bảng màu dùng chung. |
| [styles.js](styles/styles.js) | StyleSheet, responsive, viền và bóng. |
| [session.js](utils/session.js) | Tạo kết quả có thời gian và tổng hợp thống kê. |

## 💻 06 · API và các dòng code thay đổi giao diện

### 6.1. State và luồng xử lý thao tác — `App.js`


```jsx
const [sessionEnded, setSessionEnded] = useState(false);
const [dialog, setDialog] = useState(null);
const [result, setResult] = useState(INITIAL_RESULT);
const [history, setHistory] = useState([]);
const nextId = useRef(0);
```
Mỗi lần ghi nhận một lựa chọn, `record()` cập nhật cả kết quả và lịch sử. Khi state thay đổi, React render lại các component nhận props.

```jsx
function record(title, message, color, icon, outcome = 'confirmed') {
  const entry = { ...makeResult(title, message, color, icon, outcome), id: ++nextId.current };
  setResult(entry);
  setHistory(previous => [entry, ...previous]);
}
```
### 6.2. Alert API kết hợp Modal — `App.js`


```jsx
function showAlert(config) {
  if (Platform.OS === 'web') {
    setDialog(config);
  } else {
    Alert.alert(config.title, config.message, config.buttons, { cancelable: false });
  }
}
```
- Android/iOS: dùng **`Alert.alert()`** để hiển thị hộp thoại gốc, truyền đối tượng nút và callback.
- Expo Snack Web: dùng state `dialog` và component `ConfirmDialog` (React Native Modal) để hiển thị hộp thoại đồng bộ giao diện.
- Mở hộp thoại xóa/thoát chưa ghi nhận kết quả; chỉ khi người dùng chọn nút mới cập nhật state.

### 6.3. Xử lý Lưu, Xóa và Thoát

<details>
<summary><b>🟢 handleSave() — Lưu thông tin</b></summary>


```jsx
function handleSave() {
  record('Lưu thông tin thành công!', 'Đã thực hiện thao tác lưu mô phỏng.', COLORS.green, 'check-circle');
  showAlert({
    title: 'Lưu thành công!',
    message: 'Thông tin của bạn đã được lưu thành công (mô phỏng).',
    color: COLORS.green, icon: 'check-circle',
    buttons: [{ text: 'OK' }],
  });
}
```
</details>

<details>
<summary><b>🔴 handleDelete() — Xác nhận hoặc hủy xóa</b></summary>


```jsx
function handleDelete() {
  showAlert({
    title: 'Xóa dữ liệu?',
    message: 'Bạn có chắc chắn muốn xóa dữ liệu không?',
    color: COLORS.coral, icon: 'trash-2',
    buttons: [
      { text: 'Hủy bỏ', style: 'cancel', onPress: () =>
        record('Đã hủy thao tác xóa', 'Không thực hiện thao tác xóa.', COLORS.yellow, 'rotate-ccw', 'cancelled') },
      { text: 'Đồng ý', style: 'destructive', onPress: () =>
        record('Xóa dữ liệu thành công!', 'Đã thực hiện thao tác xóa mô phỏng.', COLORS.coral, 'trash-2') },
    ],
  });
}
```
</details>

<details>
<summary><b>🟣 handleExit() — Xác nhận hoặc hủy thoát</b></summary>


```jsx
function handleExit() {
  showAlert({
    title: 'Kết thúc phiên?',
    message: 'Bạn có muốn kết thúc phiên làm việc không?',
    color: COLORS.purple, icon: 'log-out',
    buttons: [
      { text: 'Hủy bỏ', style: 'cancel', onPress: () =>
        record('Đã hủy thao tác thoát', 'Bạn có thể tiếp tục sử dụng ứng dụng.', COLORS.yellow, 'rotate-ccw', 'cancelled') },
      { text: 'Đồng ý', onPress: () => {
        record('Đã kết thúc phiên làm việc', 'Cảm ơn bạn đã sử dụng Khoi AllertApp!', COLORS.purple, 'check-circle');
        setSessionEnded(true);
      } },
    ],
  });
}
```
</details>

### 6.4. Thiết kế nút tái sử dụng — `ActionButton.js`


```jsx
<Pressable accessibilityRole="button" accessibilityLabel={title}
  onPress={onPress}
  style={({ pressed }) => [
    styles.actionButton, { backgroundColor: color },
    pressed && styles.pressed,
  ]}>
```
Component nhận `title`, `description`, `icon`, `color`, `onPress`. Mỗi nút dùng cùng một cấu trúc nhưng có màu và sự kiện khác nhau. Hiệu ứng nhấn được điều khiển bởi thuộc tính `pressed`.


```javascript
pressed: { transform: [{ scale: 0.98 }], opacity: 0.84 },
```
### 6.5. Hộp thoại động — `ConfirmDialog.js`


```jsx
if (!dialog) return null;

const choose = (button) => {
  onClose();
  button?.onPress?.();
};
```

```jsx
<Pressable key={button.text} accessibilityRole="button"
  onPress={() => choose(button)}
  style={({ pressed }) => [
    styles.modalButton,
    { backgroundColor: button.style === 'cancel' ? COLORS.white : dialog.color },
    pressed && styles.pressed,
  ]}>
  <Text style={styles.buttonText}>{button.text}</Text>
</Pressable>
```
`dialog.color` thay đổi theo loại thông báo; hàm `choose` đóng hộp thoại rồi gọi callback tương ứng của nút.

### 6.6. Kết quả, thời gian và thống kê

**ResultCard.js** — biểu tượng và nền thay đổi theo kết quả; thời gian chỉ xuất hiện khi có giá trị:


```jsx
<View style={[styles.resultIcon, { backgroundColor: result.color }]}>
  <Feather name={result.icon} size={23} color={COLORS.dark} />
</View>
<View style={styles.flex}>
  <Text style={styles.resultTitle}>{result.title}</Text>
  <Text style={styles.secondary}>{result.message}</Text>
</View>
```
**utils/session.js** — tính bộ đếm từ lịch sử, không lưu ba bộ đếm độc lập:


```javascript
export function summarize(history) {
  return {
    total: history.length,
    confirmed: history.filter(item => item.outcome === 'confirmed').length,
    cancelled: history.filter(item => item.outcome === 'cancelled').length,
  };
}
export function makeResult(title, message, color, icon, outcome) {
  return {
    title, message, color, icon, outcome,
    time: new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    }),
  };
}
```
**SessionStats.js** lấy `total`, `confirmed`, `cancelled` từ `summarize(history)` và hiển thị qua các thẻ màu tương ứng.

```jsx
const { total, confirmed, cancelled } = summarize(history);
const metrics = [
  { label: 'Thao tác', value: total, icon: 'activity', color: COLORS.yellow },
  { label: 'Xác nhận', value: confirmed, icon: 'check-circle', color: COLORS.green },
  { label: 'Hủy bỏ', value: cancelled, icon: 'x-circle', color: COLORS.coral },
];
```

**ActionHistory.js** dùng `history.slice(0, 5).map(...)` để chỉ hiển thị 5 kết quả mới nhất; mỗi dòng nhận màu, biểu tượng, tiêu đề và thời gian từ dữ liệu thực tế của phiên.

```jsx
<View style={styles.flex}>
  <Text style={styles.historyTitle}>{item.title}</Text>
  <Text style={styles.secondary}>{item.time}</Text>
</View>
```

### 6.7. Giao diện responsive và hình học — `App.js`, `GeometryArt.js`, `styles.js`


```jsx
const { width } = useWindowDimensions();
const wide = width >= 800;
const compact = width < 430;
```

```jsx
<View style={[styles.layout, wide && styles.layoutWide]}>
```

```javascript
layout: { marginTop: 26, gap: 22 },
layoutWide: { flexDirection: 'row', alignItems: 'flex-start', gap: 24 },
column: { gap: 12 },
mainColumn: { flex: 1.1, minWidth: 0 },
sideColumn: { flex: 1, minWidth: 0 },
```
Khi khung xem rộng, hai nhóm chức năng và thống kê được đặt cạnh nhau. Màn hình nhỏ hiển thị theo cột dọc. Component `GeometryArt` sử dụng các View hình tròn, hình vuông xoay và icon check để minh họa chủ đề xác nhận.

```jsx
<View style={[styles.geometryArt, compact && styles.geometryCompact]} accessible={false}>
  <View style={styles.geometryCircle} />
  <View style={styles.geometrySquare} />
  <View style={styles.geometryCheck}>
    <Feather name="check" size={54} color={COLORS.dark} />
  </View>
  <View style={styles.geometryDot} />
</View>
```

### 6.8. Kết thúc và bắt đầu phiên mới


```jsx
function restartSession() {
  setSessionEnded(false);
  setHistory([]);
  setResult({ title: 'Đã bắt đầu phiên mới', message: 'Hãy chọn một thao tác để tiếp tục.', color: COLORS.green, icon: 'refresh-cw', time: '' });
}
```
Khi đồng ý thoát, `setSessionEnded(true)` thay ba nút thao tác bằng giao diện kết thúc phiên. Hàm `restartSession()` chuyển phiên sang trạng thái hoạt động và xóa lịch sử cũ.

## 📸 07 · Hình ảnh minh chứng

Các ảnh minh chứng đặt trong thư mục `images/`, được bố trí theo trình tự thao tác. Ảnh 01 (giao diện chính) được trình bày ở phần 03.

### 🟢 Lưu thông tin

<table>
  <tr>
    <td align="center" width="50%"><b>02 — Thông báo lưu thành công</b></td>
    <td align="center" width="50%"><b>03 — Kết quả lưu thông tin</b></td>
  </tr>
  <tr>
    <td align="center"><img src="images/02-save-alert.png" alt="Thông báo lưu thành công" width="450" /></td>
    <td align="center"><img src="images/03-save-result.png" alt="Kết quả lưu thông tin" width="450" /></td>
  </tr>
  <tr><td>Nhấn Lưu thông tin, hiển thị hộp thoại với nút OK.</td><td>Sau khi nhấn OK, kết quả lưu và bộ đếm được hiển thị.</td></tr>
</table>
### 🔴 Xác nhận xóa dữ liệu

<p align="center"><img src="images/04-delete-alert.png" width="520" alt="Hộp thoại xóa dữ liệu với hai lựa chọn Đồng ý và Hủy bỏ." /></p>
<p align="center"><sub><b>Ảnh 04.</b> Hộp thoại xóa dữ liệu với hai lựa chọn Đồng ý và Hủy bỏ.</sub></p>
<table>
  <tr>
    <td align="center" width="50%"><b>05 — Hủy thao tác xóa</b></td>
    <td align="center" width="50%"><b>06 — Đồng ý xóa dữ liệu</b></td>
  </tr>
  <tr>
    <td align="center"><img src="images/05-delete-cancel.png" alt="Hủy thao tác xóa" width="450" /></td>
    <td align="center"><img src="images/06-delete-success.png" alt="Đồng ý xóa dữ liệu" width="450" /></td>
  </tr>
  <tr><td>Không thực hiện thao tác xóa.</td><td>Cập nhật kết quả xóa thành công (mô phỏng).</td></tr>
</table>
### 🟣 Xác nhận thoát

<p align="center"><img src="images/07-exit-alert.png" width="520" alt="Hộp thoại xác nhận kết thúc phiên làm việc." /></p>
<p align="center"><sub><b>Ảnh 07.</b> Hộp thoại xác nhận kết thúc phiên làm việc.</sub></p>
<table>
  <tr>
    <td align="center" width="50%"><b>08 — Hủy thao tác thoát</b></td>
    <td align="center" width="50%"><b>09 — Đồng ý kết thúc phiên</b></td>
  </tr>
  <tr>
    <td align="center"><img src="images/08-exit-cancel.png" alt="Hủy thao tác thoát" width="450" /></td>
    <td align="center"><img src="images/09-exit-success.png" alt="Đồng ý kết thúc phiên" width="450" /></td>
  </tr>
  <tr><td>Tiếp tục phiên làm việc và giữ các nút chức năng.</td><td>Hiển thị lời chào, kết quả kết thúc và nút bắt đầu phiên mới.</td></tr>
</table>
### 📊 Thống kê và khởi tạo lại phiên

<p align="center"><img src="images/10-stats-history.png" width="760" alt="Thống kê và lịch sử thao tác sau khi thực hiện chuỗi kiểm thử." /></p>
<p align="center"><sub><b>Ảnh 10.</b> Thống kê và lịch sử thao tác sau khi thực hiện chuỗi kiểm thử.</sub></p>
<p align="center"><img src="images/11-restart.png" width="760" alt="Bắt đầu phiên mới: các nút chức năng xuất hiện lại, lịch sử và thống kê được đặt lại." /></p>
<p align="center"><sub><b>Ảnh 11.</b> Bắt đầu phiên mới: các nút chức năng xuất hiện lại, lịch sử và thống kê được đặt lại.</sub></p>

## ✅ 08 · Kịch bản kiểm thử

| Bước | Thao tác | Kết quả mong đợi | Tổng | Xác nhận | Hủy |
| --- | --- | --- | ---: | ---: | ---: |
| 0 | Khởi động | Đang chờ thao tác | 0 | 0 | 0 |
| 1 | Lưu → OK | Lưu thông tin thành công | 1 | 1 | 0 |
| 2 | Xóa → Hủy bỏ | Đã hủy thao tác xóa | 2 | 1 | 1 |
| 3 | Xóa → Đồng ý | Xóa dữ liệu thành công | 3 | 2 | 1 |
| 4 | Thoát → Hủy bỏ | Đã hủy thao tác thoát | 4 | 2 | 2 |
| 5 | Thoát → Đồng ý | Đã kết thúc phiên làm việc | 5 | 3 | 2 |
| 6 | Bắt đầu phiên mới | Khôi phục phiên và đặt lại bộ đếm | 0 | 0 | 0 |

### Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách bài làm đáp ứng |
| --- | --- |
| Tiêu đề và ba nút | Tiêu đề Khoi AllertApp; Lưu thông tin, Xóa dữ liệu, Thoát. |
| Thông báo Lưu thành công | `handleSave()`, ảnh 02–03. |
| Xác nhận Xóa Đồng ý/Hủy bỏ | `handleDelete()`, ảnh 04–06. |
| Xác nhận kết thúc phiên | `handleExit()`, ảnh 07–09. |
| Kết quả lựa chọn trên giao diện | `ResultCard` và `record()`, ảnh 03, 05, 06, 08, 09. |
| Link Expo và mô tả code, ảnh | Mục 02, 06, 07. |

## 🛠️ 09 · Hướng dẫn chạy

1. Mở [Expo Snack](https://snack.expo.dev/) và dự án **AllertApp**.
2. Tạo/copy các file mã nguồn theo cấu trúc thư mục.
3. Giữ nguyên `package.json` do Snack tạo; bổ sung `@expo/vector-icons` nếu chưa có.
4. Chọn **Web** để trải nghiệm ứng dụng; có thể thử trên Expo Go để kiểm tra Alert gốc.
5. Thực hiện tuần tự các thao tác ở mục 08.

`app.json` không bắt buộc khi thực hiện bài tập trực tiếp trên Expo Snack.

## 📝 10 · Tổng kết

Qua bài thực hành, em hiểu được cách sử dụng Alert API, xử lý callback, cập nhật state bằng React Hooks và xây dựng các component tái sử dụng. Em cũng vận dụng StyleSheet để xây dựng giao diện mang phong cách cá nhân, thiết kế responsive và bổ sung bộ thống kê phản hồi theo từng lựa chọn của người dùng.

---

<div align="center">

![Cream](https://img.shields.io/badge/●-FFDC72?style=flat-square) ![Green](https://img.shields.io/badge/●-D8ED9B?style=flat-square) ![Coral](https://img.shields.io/badge/●-FFB6A6?style=flat-square) ![Lavender](https://img.shields.io/badge/●-D6C8FF?style=flat-square)

**Designed & Developed by Lê Ngọc Khôi**

Khoi AllertApp · v1.1 · 2026

</div>
