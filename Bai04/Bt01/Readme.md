<a id="top"></a>
<div align="center">

<img src="images/banner.jpg" width="100%" alt="SettingsApp · Nha Trang Edition · Biển Nha Trang từ ngày sang đêm">

### Bài 04 · Bài tập 01 — Cài đặt cá nhân

**Lê Ngọc Khôi** · `CDCNTT18B16` · Cơ sở dữ liệu và lưu trữ trên thiết bị di động

![React Native](https://img.shields.io/badge/React_Native-112B45?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-111827?logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=222222)
![AsyncStorage](https://img.shields.io/badge/AsyncStorage-08665D)

**[▶ Chạy SettingsApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/settingsapp)**

[Giao diện](#ui) · [Lưu trữ](#storage) · [Kiểm thử](#test) · [Mã nguồn](#source) · [Mã QR](#qr)

</div>

Mình chọn một góc biển Nha Trang làm ảnh bìa cho SettingsApp. Khi bật chế độ tối, thành phố lên đèn ngay trên thẻ hồ sơ. Chi tiết này cũng giúp mình kiểm tra nhanh một trong sáu giá trị cần giữ lại khi mở ứng dụng lần sau.

| Chế độ sáng · 01 | Chế độ tối · 04 |
|:---:|:---:|
| <img src="images/01.png" width="310" alt="Cài đặt mặc định và biển Nha Trang ban ngày"> | <img src="images/04.png" width="310" alt="Chế độ tối với ảnh bìa Nha Trang về đêm"> |

### Đối chiếu yêu cầu thực hành

| Yêu cầu | Thành phần xử lý | Ảnh minh chứng |
|---|---|---|
| Sửa họ tên và email | `TextInput`, `ProfileCard` | 02–03 |
| Chuyển giao diện sáng và tối | `Switch`, `Animated.Image` | 01, 04 |
| Đổi ngôn ngữ và cỡ chữ | `Modal`, `Pressable` | 05–08 |
| Bật hoặc tắt thông báo | `SettingRow`, `Switch` | 08–09 |
| Lưu và đọc lại cấu hình | `AsyncStorage.setItem`, `AsyncStorage.getItem` | 09–10 |
| Xác nhận trước khi khôi phục mặc định | `ResetModal`, `resetSettings` | 11–12 |

<a id="ui"></a>

## 01 · Từ thao tác đến thay đổi trên màn hình

### Hồ sơ cá nhân và kiểm tra dữ liệu

Mình dùng `TextInput` để chỉnh sửa trực tiếp họ tên và email. Khi đổi tên từ **Lê Ngọc Khôi** sang **Lê Ngọc Khôi IT**, chữ trên avatar đổi từ **LK** thành **LI** vì `ProfileCard` lấy chữ cái đầu của từ đầu tiên và từ cuối cùng.

| 02 · Thông tin đã chỉnh sửa | 03 · Email chưa hợp lệ |
|:---:|:---:|
| <img src="images/02.png" width="295" alt="Họ tên mới và avatar LI"> | <img src="images/03.png" width="295" alt="Cảnh báo định dạng email và trạng thái Chưa lưu"> |

Trong [App.js](App.js), mình cập nhật giao diện trước để người dùng thấy ngay nội dung đang gõ. Nếu tên chỉ có khoảng trắng hoặc email sai định dạng, hàm dừng trước bước ghi dữ liệu.

```jsx
setSettings(updated);

const id = ++version.current;

if (!isValidName(updated.name) || !isValidEmail(updated.email)) {
  pending.current = false;
  setStatus('invalid');
  return;
}
```

> Khi thấy **Chưa lưu**, hãy sửa thông tin và đợi **Đã lưu**. Trong lúc biểu mẫu chưa hợp lệ, các thay đổi khác cũng chưa được ghi xuống thiết bị.

### Ảnh bìa ngày và đêm

Trong [ProfileCard.js](components/ProfileCard.js), ảnh ban ngày nằm dưới ảnh ban đêm. Khi `settings.dark` thay đổi, mình điều chỉnh độ mờ của lớp ảnh đêm trong 500 mili giây. Hai trạng thái được minh họa ở ảnh 01 và 04 đầu trang.

```jsx
useEffect(() => {
  const transition = Animated.timing(animation, {
    toValue: settings.dark ? 1 : 0,
    duration: 500,
    useNativeDriver: true,
  });

  transition.start();
  return () => transition.stop();
}, [settings.dark, animation]);
```

### Ngôn ngữ và thông báo

| 05 · Chuyển sang tiếng Anh | 09 · Tắt thông báo |
|:---:|:---:|
| <img src="images/05.png" width="295" alt="Các nhãn hiển thị bằng tiếng Anh"> | <img src="images/09.png" width="295" alt="Switch Notifications ở trạng thái Disabled"> |

Mình dùng hai bộ nhãn trong [settings.js](constants/settings.js). Khi chọn **English**, các tiêu đề, nút và nội dung hộp thoại cùng đổi ngôn ngữ. Họ tên và email do người dùng nhập được giữ nguyên.

```jsx
const t = settings.english ? TRANSLATIONS.en : TRANSLATIONS.vi;
```

Hai công tắc dùng chung cách xử lý. `key` nhận giá trị `dark` hoặc `notify` để cập nhật đúng thuộc tính.

```jsx
<Switch
  value={settings[key]}
  onValueChange={(value) => updateSetting(key, value)}
  trackColor={{ false: theme.switchOff, true: color }}
  thumbColor="#FFFFFF"
  accessibilityLabel={label}
  disabled={resetting}
/>
```

Trong phạm vi bài thực hành, công tắc thông báo lưu lựa chọn bật hoặc tắt của người dùng. Ứng dụng chưa gửi thông báo đẩy.

### Ba mức cỡ chữ

| 06 · Small | 07 · Medium | 08 · Large |
|:---:|:---:|:---:|
| <img src="images/06.png" width="235" alt="Cỡ chữ nhỏ"> | <img src="images/07.png" width="235" alt="Cỡ chữ vừa"> | <img src="images/08.png" width="235" alt="Cỡ chữ lớn"> |
| 88% | 100% | 115% |

Mình dùng cùng một câu trong **Font size preview** để người xem dễ đối chiếu ba ảnh. Giá trị lưu trong `size` là vị trí của lựa chọn trong mảng hệ số.

```jsx
// constants/settings.js
export const FONT_SCALES = [0.88, 1, 1.15];

// App.js
const scale = FONT_SCALES[settings.size];
```

```jsx
<Text style={{
  color: theme.text,
  fontSize: 16 * scale,
  lineHeight: 24 * scale,
  marginTop: 7,
}}>
  {t.previewText}
</Text>
```

<a id="storage"></a>

## 02 · Lưu và khôi phục cấu hình bằng AsyncStorage

Mình lưu sáu tùy chọn cùng thời điểm cập nhật trong một đối tượng JSON. Toàn bộ thao tác đọc và ghi nằm trong [utils/storage.js](utils/storage.js), sử dụng thư viện `@react-native-async-storage/async-storage`.

| Thuộc tính | Giá trị mặc định | Ý nghĩa |
|---|---|---|
| `name` | Lê Ngọc Khôi | Họ tên hiển thị trên hồ sơ |
| `email` | khoi@example.com | Email mẫu |
| `dark` | `false` | Giao diện sáng |
| `english` | `false` | Tiếng Việt |
| `size` | `1` | Cỡ chữ vừa |
| `notify` | `true` | Bật tùy chọn thông báo |
| `updatedAt` | `null` | Chưa có lần lưu đầu tiên |

### Ghi dữ liệu

Khi nhập tên hoặc email, ứng dụng chờ 450 mili giây sau lần gõ cuối để giảm số lần ghi. Khi người dùng rời ô nhập, `onBlur={flushSave}` yêu cầu lưu ngay phần đang chờ. Các lựa chọn như cỡ chữ và chế độ tối được gửi đi lưu ngay nếu biểu mẫu hợp lệ.

```js
const STORAGE_KEY = '@SettingsApp/khoi/1';
let writeQueue = Promise.resolve();

export const saveSettings = (settings) => {
  const data = {
    ...settings,
    updatedAt: new Date().toISOString(),
  };

  const operation = writeQueue.then(async () => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  });

  writeQueue = operation.catch(() => {});
  return operation;
};
```

Hàng đợi giúp các lần ghi diễn ra theo thứ tự thao tác. Trong `App.js`, mình dùng thêm số phiên bản để kết quả của một lần lưu cũ không ghi đè nội dung người dùng vừa nhập trên màn hình.

### Đọc lại khi mở ứng dụng

Khi màn hình được tạo, `useEffect` gọi `initialize()`. Hàm này chờ `loadSettings()` đọc dữ liệu trước khi hiển thị biểu mẫu.

```js
// Trích hàm loadSettings trong utils/storage.js
await writeQueue;
const result = await AsyncStorage.getItem(STORAGE_KEY);

if (result === null) {
  return { ...DEFAULT_SETTINGS };
}

const data = JSON.parse(result);
```

Sau khi giải mã JSON, ứng dụng kiểm tra từng thuộc tính. Nếu không đọc được dữ liệu, màn hình cho phép thử lại hoặc mở hộp thoại khôi phục mặc định.

<a id="test"></a>

## 03 · Kiểm thử đóng và mở lại ứng dụng

**Mục tiêu** là kiểm tra cả sáu giá trị sau khi mở lại cùng dự án trên cùng thiết bị hoặc cùng trình duyệt.

1. Đổi họ tên và email, bật chế độ tối, chọn **English**, chọn **Large** rồi tắt **Notifications**.
2. Đợi **Saved**, ghi nhận thời gian **Last updated** và chụp ảnh 09.
3. Đóng ứng dụng hoặc tab Web. Mở lại [cùng dự án Expo Snack](https://snack.expo.dev/@lengockhoi0601/settingsapp) mà không xóa dữ liệu trình duyệt.
4. Chụp ảnh 10 trước khi thao tác. Đối chiếu sáu giá trị và thời gian cập nhật.

| 09 · Trước khi đóng | 10 · Sau khi mở lại |
|:---:|:---:|
| <img src="images/09.png" width="310" alt="Cấu hình kiểm thử trước khi đóng ứng dụng"> | <img src="images/10.png" width="310" alt="Cấu hình hiển thị ngay sau khi mở lại ứng dụng"> |

**Tiêu chí đạt** — Tên và email trùng với ảnh 09, ảnh bìa vẫn là cảnh đêm, ngôn ngữ là **English**, cỡ chữ là **Large** và thông báo hiển thị **Disabled**. Mốc **Last updated** giữ nguyên nếu chưa phát sinh lần lưu mới.

### Bảng kiểm thử

| Tình huống | Kết quả mong đợi | Ảnh đối chiếu |
|---|---|:---:|
| Nhập email thiếu tên miền | Hiện cảnh báo và trạng thái **Chưa lưu** | 03 |
| Đổi cỡ chữ liên tiếp | Nút được chọn và câu xem trước cùng thay đổi | 06–08 |
| Tắt thông báo | Công tắc tắt, nhãn chuyển sang **Disabled** | 09 |
| Đóng rồi mở lại ứng dụng | Giữ nguyên sáu giá trị và mốc cập nhật | 09–10 |
| Nhấn **Restore defaults** | Hộp thoại xuất hiện trước khi dữ liệu thay đổi | 11 |
| Xác nhận **Reset** | Trở về cấu hình ban đầu và hiện thông báo thành công | 12 |

### Xác nhận trước khi đặt lại

| 11 · Hộp thoại xác nhận | 12 · Sau khi đặt lại |
|:---:|:---:|
| <img src="images/11.png" width="295" alt="Hộp thoại Reset settings với hai nút Reset và Cancel"> | <img src="images/12.png" width="295" alt="Hồ sơ trở về mặc định và giao diện sáng"> |

Trong [ResetModal.js](components/ResetModal.js), nút **Cancel** chỉ đóng hộp thoại. Nút **Reset** gọi `handleReset` trong `App.js`. Mình hủy lần lưu đang chờ trước khi ghi cấu hình mặc định để nội dung vừa nhập không xuất hiện trở lại sau khi đặt lại.

```jsx
// Trích phần xử lý trong handleReset
clearTimeout(saveTimer.current);
pending.current = false;
version.current += 1;

setResetting(true);
setStatus('saving');
```

```js
// utils/storage.js
export const resetSettings = async () => {
  return saveSettings({ ...DEFAULT_SETTINGS });
};
```

Sau khi ghi thành công, ứng dụng hiển thị thông báo xác nhận. Có thể mở lại lần nữa để kiểm tra giao diện sáng, tiếng Việt, cỡ chữ vừa và thông báo bật.

<a id="source"></a>

## 04 · Cấu trúc mã nguồn

| Tệp | Vai trò |
|---|---|
| [App.js](App.js) | Quản lý trạng thái, xử lý nhập liệu, chọn ngôn ngữ và điều phối lưu dữ liệu |
| [ProfileCard.js](components/ProfileCard.js) | Hiển thị avatar, MSSV và hiệu ứng chuyển ảnh bìa |
| [SettingSection.js](components/SettingSection.js) | Nhóm các mục cài đặt trong thẻ có tiêu đề |
| [SettingRow.js](components/SettingRow.js) | Dùng chung bố cục biểu tượng, nhãn và điều khiển bên phải |
| [ResetModal.js](components/ResetModal.js) | Xác nhận hoặc hủy thao tác đặt lại |
| [theme.js](constants/theme.js) | Bảng màu sáng và tối |
| [settings.js](constants/settings.js) | Cấu hình ban đầu, hệ số cỡ chữ và nội dung song ngữ |
| [storage.js](utils/storage.js) | Kiểm tra dữ liệu, đọc ghi AsyncStorage và định dạng ngày giờ |
| [assets/day.jpg](assets/day.jpg) · [assets/night.jpg](assets/night.jpg) | Hai ảnh bìa Nha Trang dùng trong ứng dụng |
| [images/](images/) | 12 ảnh minh chứng giao diện và kiểm thử |

<a id="qr"></a>

## 05 · Chạy thử trên Expo Snack

<a href="https://snack.expo.dev/@lengockhoi0601/settingsapp"><img align="right" width="132" src="images/expo-qr.png" alt="Quét để mở trang dự án SettingsApp trên Expo Snack"></a>

**Quét mã bên phải bằng camera điện thoại để mở trang dự án.**

Mở [SettingsApp](https://snack.expo.dev/@lengockhoi0601/settingsapp) và chọn **Web**. Để kiểm tra trên điện thoại, mở cùng dự án bằng Expo Go. Thực hiện trọn vẹn phép thử đóng và mở lại trên từng môi trường vì dữ liệu được lưu cục bộ.

Các thư viện dùng trong dự án gồm `@react-native-async-storage/async-storage`, `@expo/vector-icons` và `react-native-safe-area-context`.

<br clear="all">

## Điều mình rút ra

Điểm mình chú ý nhất khi làm bài là khoảng thời gian giữa lúc gõ và lúc dữ liệu được lưu. Tên trên thẻ hồ sơ có thể đổi ngay, nhưng ứng dụng chỉ nên báo **Đã lưu** sau khi AsyncStorage ghi thành công. Vì vậy, mình tách riêng trạng thái hiển thị, bước kiểm tra dữ liệu và bước ghi xuống thiết bị.

Khi thử đặt lại cấu hình, mình cũng cần hủy lần lưu đang chờ. Nếu bỏ qua bước này, tên vừa nhập có thể được ghi lại sau khi người dùng đã chọn **Đặt lại**.

---

<div align="center">

**Lê Ngọc Khôi** · `CDCNTT18B16`  
SettingsApp v2.0 · Nha Trang Edition  
[Trở về đầu trang](#top)

</div>
