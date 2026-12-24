<div align="center">

<img src="https://img.shields.io/badge/K.-6254B1?style=for-the-badge" alt="Khoi monogram" />

# Khoi ProfileApp

**STUDIO PRO · ULTIMATE**

*Không gian của bạn — hồ sơ của riêng bạn.*

[![Mở trên Expo Snack](https://img.shields.io/badge/Open_in_Expo-ProfileApp-51439F?style=for-the-badge&logo=expo&logoColor=white)](https://snack.expo.dev/@lengockhoi0601/profileapp)

![React Native](https://img.shields.io/badge/React_Native-202347?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-484288?style=flat-square&logo=expo&logoColor=white)
![AsyncStorage](https://img.shields.io/badge/AsyncStorage-207C64?style=flat-square)
![Version](https://img.shields.io/badge/Version-2.0.0-6254B1?style=flat-square)
![Vietnamese](https://img.shields.io/badge/Language-Vietnamese-F0EDF9?style=flat-square&labelColor=202347)

**Lê Ngọc Khôi · CDCNTT18B16**

Bài 3 — Sử dụng các API (Application Programming Interface)  
Bài tập 4 — Ứng dụng hồ sơ cá nhân

<a href="images/01-home.png"><img src="images/01-home.png" alt="Giao diện chính Khoi ProfileApp Studio Pro, Royal Violet" width="100%" /></a>

*Giao diện chính — Royal Violet · Light Mode*

</div>

---

## Giới thiệu

**Khoi ProfileApp** là ứng dụng quản lý hồ sơ sinh viên cá nhân được xây dựng bằng React Native trên Expo Snack. Thay vì một form nhập liệu thông thường, em thiết kế ứng dụng như một không gian hồ sơ số với thẻ sinh viên điện tử, bố cục Dashboard, vòng tròn tiến độ và khả năng cá nhân hóa màu giao diện.

Ứng dụng hỗ trợ tạo, xem, cập nhật và xóa hồ sơ. Thông tin được lưu trực tiếp bằng **AsyncStorage**, vì vậy ứng dụng có thể tự động đọc lại hồ sơ đã lưu khi mở lại trong cùng môi trường lưu trữ.

| Thông tin bài nộp | Chi tiết |
| :--- | :--- |
| **Sinh viên** | Lê Ngọc Khôi |
| **Mã sinh viên** | CDCNTT18B16 |
| **Bài tập** | Bài 3 – Bt04: Ứng dụng hồ sơ cá nhân |
| **Tên dự án Expo** | ProfileApp |
| **Thương hiệu hiển thị** | Khoi ProfileApp — Studio Pro · Ultimate |
| **Mã nguồn** | React-Native / Bai03 / Bt04 |
| **Phiên bản** | 2.0.0 |
| **Ứng dụng trực tuyến** | [Trải nghiệm ProfileApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/profileapp) |

## Chức năng và yêu cầu thực hành

| Yêu cầu của giảng viên | Cách triển khai |
| :--- | :--- |
| Nhập mã sinh viên, họ tên, lớp, email, sở thích | `ProfileForm` và `InputField` |
| Kiểm tra trường bắt buộc trước khi lưu | `validateProfile()`, hiển thị lỗi tại từng trường |
| Lưu thông tin bằng AsyncStorage | `AsyncStorage.setItem()` |
| Đọc thông tin khi mở lại ứng dụng | `loadProfile()` và `useEffect()` |
| Cập nhật hồ sơ | `handleSave()` dùng cùng hàm lưu và giữ ngày tạo |
| Xóa hồ sơ | `AsyncStorage.removeItem()` |
| Xác nhận trước khi xóa | `ConfirmModal` và `confirmAction()` |

### Trải nghiệm nâng cao

| Cá nhân hóa | Quản lý hồ sơ thông minh |
| :--- | :--- |
| Thẻ sinh viên gradient và avatar tự động | Chế độ xem / chỉnh sửa riêng biệt |
| Chọn, bỏ và lưu ảnh đại diện | Chọn nhanh hoặc tự nhập sở thích |
| Bốn màu chủ đề, Light / Dark Mode | Kiểm tra email, giới hạn và đếm ký tự |
| Tiến độ hồ sơ có animation | Sao chép mã sinh viên và email |
| Bố cục thích ứng Web / Mobile | Hủy thay đổi, thông báo Toast, lịch sử hồ sơ |

## Hệ thống thiết kế Studio Pro

Em chọn phong cách Dashboard kết hợp Bento Grid, sử dụng thẻ bo góc, nền sáng dịu và chữ dễ đọc. Trên màn hình rộng, thẻ hồ sơ và thống kê nằm bên trái, còn form hoặc thông tin đã lưu nằm bên phải. Trên màn hình nhỏ, các component được xếp thành một cột.

<div align="center">

![Royal Violet](https://img.shields.io/badge/Royal_Violet-6254B1?style=for-the-badge)
![Ocean Blue](https://img.shields.io/badge/Ocean_Blue-247A9F?style=for-the-badge)
![Emerald](https://img.shields.io/badge/Emerald-207C64?style=for-the-badge)
![Rose Gold](https://img.shields.io/badge/Rose_Gold-B36382?style=for-the-badge)

</div>

| Thành phần | Thiết kế và ý nghĩa |
| :--- | :--- |
| **Identity Card** | Gradient, logo K., ảnh đại diện, tên, lớp và mã sinh viên |
| **Profile Score** | Vòng tròn tiến độ 0–100% dựa trên số trường hợp lệ |
| **Profile Form** | Icon, viền thay đổi theo focus/lỗi, bộ đếm ký tự |
| **Bento Cards** | Hiển thị lưu trữ, sở thích và lịch sử hồ sơ |
| **Theme Controls** | Đổi bảng màu và chế độ sáng/tối trực tiếp tại Header |

### 1. Header, bảng màu và bố cục responsive

**File:** [constants/theme.js](constants/theme.js) · [components/Header.js](components/Header.js) · [App.js](App.js)

Toàn bộ màu sắc được quản lý tập trung. Thay đổi palette hoặc chế độ sáng/tối sẽ cập nhật các component dùng chung `theme`; tùy chọn còn được lưu riêng bằng AsyncStorage.

```js
export const DEFAULT_PREFERENCES = { mode: 'light', palette: 'violet' };
```

```jsx
<Header
  preferences={preferences}
  theme={theme}
  onThemeChange={handleThemeChange}
  compact={compact}
/>
```

Trong `App.js`, ứng dụng xác định kích thước cửa sổ bằng `useWindowDimensions()` và chuyển sang Dashboard hai cột khi chiều rộng từ 850 trở lên.

```js
const { width } = useWindowDimensions();
const desktop = width >= 850;
const compact = width < 550;
```

<div align="center">
  <a href="images/12-custom-theme.png"><img src="images/12-custom-theme.png" alt="Giao diện sau khi đổi bảng màu" width="100%" /></a>
  <p><em>Thay đổi bảng màu — giao diện ứng dụng được cập nhật đồng bộ.</em></p>
</div>

### 2. Thẻ hồ sơ sinh viên — ProfileCard

**File:** [components/ProfileCard.js](components/ProfileCard.js)

Thẻ hồ sơ điện tử dùng `LinearGradient` để tạo chiều sâu. Avatar, họ tên, lớp, mã sinh viên và trạng thái phản ánh thông tin đang nhập hoặc đã lưu.

```jsx
<LinearGradient
  colors={theme.cardGradient}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
  style={styles.card}
>
  {/* Avatar, thông tin sinh viên và trạng thái hồ sơ */}
</LinearGradient>
```

Nếu chưa chọn ảnh đại diện, component tự hiển thị chữ cái đầu của họ tên; sau khi chọn ảnh, hình ảnh thay thế avatar chữ cái.

### 3. Form nhập liệu — ProfileForm & InputField

**File:** [components/ProfileForm.js](components/ProfileForm.js) · [components/InputField.js](components/InputField.js) · [constants/profile.js](constants/profile.js)

Năm trường thông tin được khai báo trong `FIELDS`, sau đó render bằng cùng một component `InputField`. Cách làm này giúp thống nhất giao diện và tránh lặp code.

```jsx
{FIELDS.map(({ key, ...field }) => (
  <InputField
    key={key}
    {...field}
    value={profile[key]}
    theme={theme}
    disabled={busy}
    error={errors[key]}
    onChangeText={text => onChange(key, text)}
  />
))}
```

Viền ô nhập tự thay đổi màu tùy theo trạng thái, còn nội dung lỗi được hiển thị bên dưới trường tương ứng.

```js
borderColor: error
  ? theme.danger
  : focused
    ? theme.primary
    : theme.border
```

| Trường | Giới hạn | Kiểm tra |
| :--- | ---: | :--- |
| Mã sinh viên | 30 ký tự | Bắt buộc |
| Họ và tên | 80 ký tự | Bắt buộc |
| Lớp | 50 ký tự | Bắt buộc |
| Email | 120 ký tự | Bắt buộc và đúng định dạng |
| Sở thích | 250 ký tự | Bắt buộc, ít nhất một sở thích hợp lệ |
| Ảnh đại diện | Tùy chọn | Ảnh JPEG base64 đã xử lý |

### 4. Vòng tròn tiến độ — ProfileStats & ProgressRing

**File:** [utils/validation.js](utils/validation.js) · [components/ProfileStats.js](components/ProfileStats.js) · [components/ProgressRing.js](components/ProgressRing.js)

Tiến độ được tính dựa trên số trường thông tin hợp lệ, không tính trường đang báo lỗi.

```js
export function getCompletion(profile) {
  const errors = validateProfile(profile);
  const total = FIELDS.length;
  const completed = total - Object.keys(errors).length;
  return {
    completed,
    total,
    percentage: Math.round(completed / total * 100)
  };
}
```

```jsx
<ProgressRing percentage={percentage} theme={theme} />
```

`Animated.timing()` giúp tiến độ thay đổi mượt mà; `react-native-svg` vẽ vòng tròn theo phần trăm hiện tại.

### 5. Avatar và sở thích cá nhân

**File:** [components/AvatarPicker.js](components/AvatarPicker.js) · [utils/avatar.js](utils/avatar.js) · [components/ProfileForm.js](components/ProfileForm.js)

Expo ImagePicker mở thư viện ảnh; ImageManipulator thu nhỏ ảnh theo tỷ lệ, chuyển sang JPEG và tạo dữ liệu base64 để lưu cùng hồ sơ. Sở thích có thể nhập trực tiếp hoặc chọn bằng các chip có icon.

```js
export function openImageLibrary() {
  return ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: false,
    quality: 1,
  });
}
```

<div align="center">
  <a href="images/04-create-profile.png"><img src="images/04-create-profile.png" alt="Hồ sơ đã nhập thông tin, avatar và sở thích trước khi lưu" width="100%" /></a>
  <p><em>Nhập đầy đủ hồ sơ — thẻ sinh viên cập nhật trực tiếp, tiến độ hoàn thiện và sở thích được hiển thị trực quan.</em></p>
</div>

## Xử lý dữ liệu bằng AsyncStorage

### 1. Kiểm tra trước khi lưu

**File:** [utils/validation.js](utils/validation.js)

Dữ liệu được chuẩn hóa để loại bỏ khoảng trắng thừa. Hàm kiểm tra các trường bắt buộc, độ dài và định dạng email.

```js
const p = normalizeProfile(profile);
const errors = {};

FIELDS.forEach(({ key, label, maxLength }) => {
  if (!p[key]) errors[key] = 'Vui lòng nhập ' + label.toLowerCase() + '.';
  else if (p[key].length > maxLength)
    errors[key] = 'Tối đa ' + maxLength + ' ký tự.';
});

if (p.email && !errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) {
  errors.email = 'Email không đúng định dạng.';
}
```

Trong `handleSave()`, nếu còn lỗi, ứng dụng hiển thị thông báo và dừng thao tác lưu.

| Kiểm tra các trường bắt buộc | Kiểm tra định dạng email |
| :---: | :---: |
| <a href="images/02-validation.png"><img src="images/02-validation.png" alt="Thông báo lỗi khi bỏ trống thông tin" width="100%" /></a> | <a href="images/03-invalid-email.png"><img src="images/03-invalid-email.png" alt="Thông báo email không đúng định dạng" width="100%" /></a> |
| Dữ liệu còn thiếu không được lưu. | Email không hợp lệ được báo ngay tại trường nhập. |

### 2. Lưu và cập nhật hồ sơ

**File:** [utils/storage.js](utils/storage.js) · [App.js](App.js)

Hồ sơ được lưu dưới một key riêng. Tùy chọn giao diện sử dụng key khác để có thể giữ màu yêu thích ngay cả khi hồ sơ bị xóa.

```js
export const PROFILE_KEY = '@khoi_identity_profile';
export const PREFERENCES_KEY = '@khoi_profileapp_preferences_v2';
```

```js
export async function saveProfile(profile, previous = null) {
  const clean = normalizeProfile(profile);
  if (Object.keys(validateProfile(clean)).length)
    throw new Error('Invalid profile');

  const now = new Date().toISOString();
  const data = {
    ...clean,
    createdAt: previous ? (previous.createdAt || null) : now,
    updatedAt: now,
  };

  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(data));
  return data;
}
```

Khi lưu thành công, ứng dụng chuyển sang chế độ xem, đồng thời cập nhật thẻ sinh viên, lịch sử hồ sơ và trạng thái lưu trữ.

<div align="center">
  <a href="images/05-save-success.png"><img src="images/05-save-success.png" alt="Hồ sơ được lưu thành công" width="100%" /></a>
  <p><em>Lưu hồ sơ — giao diện chuyển từ nhập liệu sang chế độ xem thông tin.</em></p>
</div>

### 3. Tự động đọc dữ liệu khi mở lại ứng dụng

**File:** [utils/storage.js](utils/storage.js) · [App.js](App.js)

`loadProfile()` đọc chuỗi JSON từ AsyncStorage, chuyển đổi về đối tượng và chuẩn hóa dữ liệu.

```js
export async function loadProfile() {
  const raw = await AsyncStorage.getItem(PROFILE_KEY);
  if (raw === null) return null;

  const data = JSON.parse(raw);

  if (!data || typeof data !== 'object' || Array.isArray(data))
    throw new Error('Invalid profile');

  return {
    ...normalizeProfile(data),
    createdAt: validDate(data.createdAt) ? data.createdAt : null,
    updatedAt: validDate(data.updatedAt) ? data.updatedAt : null,
  };
}
```

Khi component khởi động, `useEffect()` gọi đồng thời hai API đọc hồ sơ và tùy chọn giao diện. Đoạn trích xử lý hồ sơ trong effect:

```js
const [profileResult, preferenceResult] = await Promise.allSettled([
  loadProfile(),
  loadPreferences()
]);

// Trích nhánh khôi phục hồ sơ.
if (profileResult.status === 'fulfilled') {
  const data = profileResult.value;
  setSaved(data);
  setDraft(data ? normalizeProfile(data) : { ...EMPTY_PROFILE });
  setEditing(!data);
  setErrors({});
} else {
  setReadFailed(true);
}
```

Nếu mở lại ứng dụng trong cùng môi trường lưu trữ, hồ sơ và ảnh đại diện đã lưu được đọc tự động. Nếu thao tác đọc thất bại, ứng dụng hiển thị lỗi thay vì tự ý ghi đè dữ liệu cũ.

### 4. Chỉnh sửa hồ sơ đã lưu

**File:** [App.js](App.js) · [components/ProfileView.js](components/ProfileView.js) · [components/ProfileForm.js](components/ProfileForm.js)

```js
function startEdit() {
  if (busyRef.current || !saved) return;
  setDraft(normalizeProfile(saved));
  setErrors({});
  setEditing(true);
}
```

Khi chuyển về chế độ chỉnh sửa, dữ liệu đã lưu được đưa vào bản nháp. Người dùng có thể thay đổi, xác nhận lưu hoặc hủy thay đổi. Thời gian tạo giữ nguyên, chỉ thời gian cập nhật thay đổi khi lưu lần tiếp theo.

| Chỉnh sửa hồ sơ | Cập nhật thành công |
| :---: | :---: |
| <a href="images/07-edit-profile.png"><img src="images/07-edit-profile.png" alt="Giao diện chỉnh sửa hồ sơ" width="100%" /></a> | <a href="images/08-update-success.png"><img src="images/08-update-success.png" alt="Hồ sơ sau khi cập nhật" width="100%" /></a> |
| Thay đổi được giữ trong bản nháp. | Dữ liệu mới được lưu và hiển thị. |

### 5. Xác nhận và xóa hồ sơ

**File:** [components/ConfirmModal.js](components/ConfirmModal.js) · [App.js](App.js) · [utils/storage.js](utils/storage.js)

Khi bấm Xóa hồ sơ, ứng dụng chỉ mở hộp thoại xác nhận, chưa thực hiện xóa.

```js
function requestDelete() {
  if (saved && !busyRef.current) {
    Keyboard.dismiss();
    setConfirm('delete');
  }
}
```

```jsx
<Modal
  visible={!!kind}
  transparent
  animationType="fade"
  onRequestClose={loading ? () => {} : onCancel}
>
  {/* Nội dung xác nhận và hai nút Hủy bỏ / Xác nhận xóa */}
</Modal>
```

Sau khi người dùng xác nhận, `confirmAction()` gọi hàm xóa dữ liệu và đưa giao diện về form trống.

```js
export async function deleteProfile() {
  await AsyncStorage.removeItem(PROFILE_KEY);
}
```

| Hộp thoại xác nhận | Xóa hồ sơ thành công |
| :---: | :---: |
| <a href="images/09-delete-confirm.png"><img src="images/09-delete-confirm.png" alt="Hộp thoại xác nhận xóa hồ sơ cá nhân" width="100%" /></a> | <a href="images/10-delete-success.png"><img src="images/10-delete-success.png" alt="Giao diện sau khi xóa hồ sơ" width="100%" /></a> |
| Người dùng có thể hủy thao tác. | Form trở về trạng thái ban đầu, tiến độ 0%. |

### 6. Lưu tùy chọn giao diện

**File:** [utils/storage.js](utils/storage.js)

```js
export async function savePreferences(preferences) {
  await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
}
```

Màu chủ đề và chế độ sáng/tối được lưu riêng khỏi hồ sơ. Việc xóa thông tin cá nhân không làm mất tùy chọn giao diện.

---

## Kiến trúc component

| Component | Trách nhiệm |
| :--- | :--- |
| `Header` | Logo K., nhận diện thương hiệu, chọn màu và chế độ giao diện |
| `ProfileCard` | Thẻ sinh viên điện tử |
| `ProfileStats` | Tiến độ, trạng thái lưu, sở thích và lịch sử |
| `ProgressRing` | Vòng tròn tiến độ có animation |
| `ProfileForm` | Tạo và chỉnh sửa dữ liệu |
| `InputField` | Ô nhập dùng chung, icon, đếm ký tự, lỗi |
| `AvatarPicker` | Chọn và xóa ảnh đại diện |
| `ProfileView` | Xem thông tin và sao chép MSSV/email |
| `ActionButton` | Nút dùng chung, loading và disabled |
| `ConfirmModal` | Xác nhận xóa hoặc bỏ thay đổi |
| `Toast` | Thông báo thành công hoặc lỗi |

```text
React-Native/
└── Bai03/
    └── Bt04/
        ├── App.js
        ├── components/
        │   ├── ActionButton.js
        │   ├── AvatarPicker.js
        │   ├── ConfirmModal.js
        │   ├── Header.js
        │   ├── InputField.js
        │   ├── ProfileCard.js
        │   ├── ProfileForm.js
        │   ├── ProfileStats.js
        │   ├── ProfileView.js
        │   ├── ProgressRing.js
        │   └── Toast.js
        ├── constants/
        │   ├── profile.js
        │   └── theme.js
        ├── utils/
        │   ├── avatar.js
        │   ├── storage.js
        │   └── validation.js
        ├── images/
        ├── package.json
        └── Readme.md
```

## Công nghệ sử dụng

| Công nghệ / thư viện | Mục đích |
| :--- | :--- |
| React Native | Xây dựng giao diện và component |
| Expo Snack | Phát triển và chạy ứng dụng trực tuyến |
| `@react-native-async-storage/async-storage` | Lưu và khôi phục dữ liệu cục bộ |
| `expo-linear-gradient` | Gradient cho thẻ và nền |
| `@expo/vector-icons` | Hệ thống icon |
| `expo-image-picker` | Chọn ảnh đại diện |
| `expo-image-manipulator` | Thu nhỏ và chuyển ảnh sang JPEG |
| `expo-clipboard` | Sao chép thông tin cá nhân |
| `react-native-svg` | Vẽ vòng tròn tiến độ |
| `react-native-safe-area-context` | Hỗ trợ vùng hiển thị an toàn |

## Hướng dẫn chạy ứng dụng

### Chạy trực tuyến — Expo Snack

1. Mở [Khoi ProfileApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/profileapp).
2. Chọn **Web** ở khu vực xem trước.
3. Nhập đầy đủ thông tin và bấm **Lưu hồ sơ**.
4. Thử chỉnh sửa, đổi bảng màu hoặc xóa hồ sơ.
5. Có thể chọn Android/iOS hoặc mở bằng Expo Go để kiểm thử trên thiết bị phù hợp.

### Chạy từ mã nguồn đã export

Mở terminal tại thư mục `Bai03/Bt04`, nơi chứa `package.json` được export từ Snack.

```bash
npm install
npx expo start
```

Sử dụng các phiên bản thư viện tương thích với Expo SDK của dự án.

## Kiểm thử chức năng

Các ảnh minh chứng ở trên thể hiện quá trình tương tác với ứng dụng trên Expo Web. Các trường hợp không có ảnh riêng có thể kiểm tra lại bằng thao tác thực tế và đối chiếu với mã nguồn. Bảng sau mô tả kết quả mong đợi.

| Trường hợp | Kết quả mong đợi |
| :--- | :--- |
| Lưu khi bỏ trống hoặc email sai | Báo lỗi, không lưu |
| Lưu hồ sơ hợp lệ | Chuyển sang chế độ xem, hiển thị hồ sơ và tiến độ 100% |
| Tải lại ứng dụng sau khi lưu | Hồ sơ và ảnh đại diện được khôi phục |
| Sửa hồ sơ và lưu lại | Dữ liệu mới xuất hiện; giữ nguyên ngày tạo |
| Hủy chỉnh sửa | Giữ thông tin đã lưu trước đó |
| Bấm Xóa rồi chọn Hủy bỏ | Hồ sơ vẫn còn |
| Xác nhận xóa | Hồ sơ biến mất; mở lại không khôi phục hồ sơ đã xóa |
| Đổi màu, sau đó tải lại | Màu đã chọn được khôi phục |

> **Phạm vi lưu trữ:** AsyncStorage lưu dữ liệu cục bộ không mã hóa, không sử dụng cơ sở dữ liệu máy chủ. Hồ sơ không tự đồng bộ giữa các thiết bị hoặc các origin trình duyệt khác nhau. Không nên lưu thông tin bí mật vào ứng dụng.

## Tài liệu tham khảo

- [Expo Docs](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [Expo ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
- [Expo ImageManipulator](https://docs.expo.dev/versions/latest/sdk/imagemanipulator/)

---

<div align="center">

![Khoi](https://img.shields.io/badge/K.-51439F?style=for-the-badge)

**Khoi ProfileApp · Studio Pro Ultimate**

Designed & Developed by **Lê Ngọc Khôi**  
MSSV: **CDCNTT18B16**

*Không gian của bạn — hồ sơ của riêng bạn.*

[![ProfileApp](https://img.shields.io/badge/Open_ProfileApp-6254B1?style=for-the-badge&logo=expo&logoColor=white)](https://snack.expo.dev/@lengockhoi0601/profileapp)

</div>
