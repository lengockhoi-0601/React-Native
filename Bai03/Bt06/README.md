<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=17283E&height=200&section=header&text=KHOI%20NOTES&fontSize=55&fontColor=F5D77E&animation=fadeIn&fontAlignY=38&desc=MODERN%20EDITORIAL%202.0&descAlignY=60&descSize=17" width="100%"/>

### PERSONAL JOURNAL — VOL. 02

# Write it. Remember it.

*Ghi lại ý tưởng — Lưu giữ khoảnh khắc — Sắp xếp cuộc sống.*

![React Native](https://img.shields.io/badge/React_Native-17283E?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-17283E?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F5D77E?style=for-the-badge&logo=javascript&logoColor=17283E)
![AsyncStorage](https://img.shields.io/badge/AsyncStorage-53794B?style=for-the-badge&logoColor=white)

![Version](https://img.shields.io/badge/Version-2.0-F5D77E?style=flat-square)
![Architecture](https://img.shields.io/badge/Architecture-Offline_First-53794B?style=flat-square)
![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20iOS%20%7C%20Android-17283E?style=flat-square)
![Project](https://img.shields.io/badge/Project-OfflineNoteApp-17283E?style=flat-square)

<br>

[![Live Demo](https://img.shields.io/badge/OPEN_LIVE_DEMO-F5D77E?style=for-the-badge&logo=expo&logoColor=17283E)](https://snack.expo.dev/@lengockhoi0601/offlinenoteapp)

**[TRẢI NGHIỆM OFFLINENOTEAPP](https://snack.expo.dev/@lengockhoi0601/offlinenoteapp)**

<br>

**DESIGNED & DEVELOPED BY LÊ NGỌC KHÔI**

`CDCNTT18B16` · `REACT NATIVE` · `2026`

</div>

---

## Mục lục

- [01. Thông tin bài thực hành](#01-thông-tin-bài-thực-hành)
- [02. Giới thiệu dự án](#02-giới-thiệu-dự-án)
- [03. Trải nghiệm ứng dụng](#03-trải-nghiệm-ứng-dụng)
- [04. Yêu cầu và chức năng](#04-yêu-cầu-và-chức-năng)
- [05. Phong cách thiết kế](#05-phong-cách-thiết-kế)
- [06. Công nghệ sử dụng](#06-công-nghệ-sử-dụng)
- [07. Cấu trúc mã nguồn](#07-cấu-trúc-mã-nguồn)
- [08. Mô hình dữ liệu](#08-mô-hình-dữ-liệu)
- [09. Triển khai các API](#09-triển-khai-các-api)
- [10. Xây dựng các Component](#10-xây-dựng-các-component)
- [11. Kiến trúc và luồng hoạt động](#11-kiến-trúc-và-luồng-hoạt-động)
- [12. Hình ảnh minh chứng](#12-hình-ảnh-minh-chứng)
- [13. Kết quả kiểm thử](#13-kết-quả-kiểm-thử)
- [14. Quá trình cải tiến](#14-quá-trình-cải-tiến)
- [15. Ưu điểm và hạn chế](#15-ưu-điểm-và-hạn-chế)
- [16. Định hướng phát triển](#16-định-hướng-phát-triển)
- [17. Tài liệu tham khảo](#17-tài-liệu-tham-khảo)
- [18. Tổng kết](#18-tổng-kết)
- [19. Tác giả](#19-tác-giả)

---

## 01. Thông tin bài thực hành

| Thông tin | Chi tiết |
| :--- | :--- |
| Sinh viên thực hiện | **Lê Ngọc Khôi** |
| Mã số sinh viên | **CDCNTT18B16** |
| Môn học | Lập trình React Native |
| Chương | Bài 3 — Sử dụng các API |
| Bài thực hành | Bài 6 — Xây dựng ứng dụng quản lý ghi chú Offline |
| Điểm tối đa | 10.0 điểm |
| Tên bài nộp | **OfflineNoteApp** |
| Tên thương hiệu | **Khoi Notes** |
| Phiên bản | Modern Editorial 2.0 |
| Nền tảng | React Native & Expo Snack |
| Ngôn ngữ | JavaScript |
| Thư mục bài nộp | `React-Native/Bai03/Bt06` |

---

## 02. Giới thiệu dự án

**Khoi Notes** là ứng dụng quản lý ghi chú cá nhân được xây dựng bằng React Native, hướng đến trải nghiệm sử dụng hiện đại, trực quan và hỗ trợ lưu trữ dữ liệu ngoại tuyến.

Ứng dụng cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú theo từng chủ đề.

Toàn bộ dữ liệu ghi chú được lưu trữ cục bộ bằng AsyncStorage, giúp duy trì nội dung sau khi đóng và mở lại ứng dụng mà không cần sử dụng máy chủ backend.

Khoi Notes còn hỗ trợ tự động lưu bản nháp, khôi phục nội dung đang soạn thảo, sao chép và dán văn bản, thao tác vuốt ghi chú và xác nhận trước khi xóa.

Bên cạnh việc đáp ứng các yêu cầu của bài thực hành, ứng dụng được phát triển theo phong cách thiết kế riêng nhằm nâng cao trải nghiệm người dùng và thể hiện dấu ấn cá nhân của sinh viên.

> Every idea deserves a place.
>
> Mỗi ý tưởng đều xứng đáng có một nơi để được lưu giữ.

<div align="center">

<img src="images/01.png" width="420" alt="Khoi Notes Homepage"/>

*Khoi Notes — Không gian ghi chú của riêng bạn.*

</div>

---

## 03. Trải nghiệm ứng dụng

<div align="center">

### OFFLINENOTEAPP — LIVE EXPERIENCE

[![Expo Snack](https://img.shields.io/badge/LAUNCH_OFFLINENOTEAPP-17283E?style=for-the-badge&logo=expo&logoColor=F5D77E)](https://snack.expo.dev/@lengockhoi0601/offlinenoteapp)

**Link ứng dụng:**

https://snack.expo.dev/@lengockhoi0601/offlinenoteapp

</div>

### 3.1. Trải nghiệm trên máy tính

1. Truy cập đường dẫn Expo Snack.
2. Chọn chế độ **Web**.
3. Chờ ứng dụng tải mã nguồn và các thư viện.
4. Bắt đầu sử dụng các chức năng quản lý ghi chú.

### 3.2. Trải nghiệm trên điện thoại

1. Cài đặt ứng dụng Expo Go.
2. Mở đường dẫn OfflineNoteApp trên máy tính.
3. Chọn My Device để hiển thị mã QR.
4. Quét mã QR bằng thiết bị di động.
5. Chờ ứng dụng tải hoàn tất.

> [!TIP]
> Khuyến khích sử dụng Expo Go trên thiết bị thật để trải nghiệm các API liên quan đến bàn phím, vòng đời ứng dụng, Clipboard và thao tác cảm ứng.

### 3.3. Lưu ý về hoạt động Offline

Ứng dụng lưu dữ liệu trực tiếp trên thiết bị và không yêu cầu kết nối đến máy chủ backend để thực hiện các thao tác quản lý ghi chú.

Expo Snack có thể cần Internet để tải mã nguồn ban đầu. Dữ liệu trên Web và thiết bị di động được lưu trong các môi trường riêng biệt, không tự động đồng bộ với nhau.

---

## 04. Yêu cầu và chức năng

### 4.1. Đối chiếu yêu cầu chính thức

| STT | Yêu cầu của đề bài | Giải pháp triển khai | Minh chứng |
| :---: | :--- | :--- | :---: |
| 01 | Thêm ghi chú | NoteEditor | [02](images/02.png), [03](images/03.png) |
| 02 | Sửa ghi chú | NoteEditor | [04](images/04.png) |
| 03 | Xóa ghi chú | NoteCard, Alert | [14](images/14.png) |
| 04 | Tìm kiếm ghi chú | SearchBar | [05](images/05.png) |
| 05 | Phân loại ghi chú | CategoryFilter | [06](images/06.png) |
| 06 | Tự động lưu khi xuống background | AppState, AsyncStorage | [15](images/15.png) |
| 07 | Khôi phục nội dung đang soạn | AsyncStorage | [16](images/16.png) |
| 08 | Sao chép nội dung | Clipboard | [07](images/07.png) |
| 09 | Dán nội dung | Clipboard | [08](images/08.png) |
| 10 | Vuốt trái để xóa | PanResponder | [12](images/12.png) |
| 11 | Vuốt phải đánh dấu quan trọng | PanResponder | [11](images/11.png) |
| 12 | Xác nhận trước khi xóa | Alert | [13](images/13.png) |
| 13 | Dữ liệu không mất khi đóng ứng dụng | AsyncStorage | [17](images/17.png) |
| 14 | Điều khiển bàn phím | Keyboard | [09](images/09.png), [10](images/10.png) |

### 4.2. Các chức năng mở rộng

Ngoài những yêu cầu chính thức, ứng dụng được bổ sung các chức năng:

- [x] Giao diện Modern Editorial 2.0.
- [x] Chế độ Light Mode.
- [x] Chế độ Dark Mode.
- [x] Bố cục Grid View.
- [x] Bố cục List View.
- [x] Sắp xếp ghi chú mới nhất.
- [x] Sắp xếp ghi chú cũ nhất.
- [x] Sắp xếp tiêu đề A–Z.
- [x] Sắp xếp tiêu đề Z–A.
- [x] Thống kê tổng số ghi chú.
- [x] Thống kê ghi chú quan trọng.
- [x] Trang danh mục ghi chú.
- [x] Trang ghi chú quan trọng.
- [x] Tìm kiếm tiếng Việt không dấu.
- [x] Thông báo Toast tùy chỉnh.
- [x] Hoàn tác thao tác xóa trong 5 giây.
- [x] Tự động lưu tùy chọn giao diện.
- [x] Trang thông tin cá nhân.
- [x] Hiển thị thời gian cập nhật ghi chú.

---

## 05. Phong cách thiết kế

### Modern Editorial 2.0

Khoi Notes lấy cảm hứng từ phong cách thiết kế tạp chí hiện đại, sổ tay cá nhân và không gian làm việc tối giản.

Thay vì sử dụng giao diện ghi chú truyền thống, ứng dụng tập trung vào:

- Kiểu chữ Serif mang tính editorial.
- Màu sắc nhẹ nhàng, tinh tế.
- Khoảng trắng hợp lý.
- Thẻ ghi chú pastel.
- Phân cấp nội dung rõ ràng.
- Biểu tượng và thao tác trực quan.
- Nhận diện thương hiệu cá nhân.

### 5.1. Hệ thống màu sắc

| Màu sắc | Mã HEX | Vai trò |
| :--- | :---: | :--- |
| ![Navy](https://img.shields.io/badge/-%20-17283E?style=for-the-badge) Midnight Navy | `#17283E` | Màu thương hiệu |
| ![Ivory](https://img.shields.io/badge/-%20-F7F5EF?style=for-the-badge) Ivory Paper | `#F7F5EF` | Nền giao diện |
| ![Yellow](https://img.shields.io/badge/-%20-F5D77E?style=for-the-badge) Butter Yellow | `#F5D77E` | Màu nhấn |
| ![Green](https://img.shields.io/badge/-%20-53794B?style=for-the-badge) Sage Green | `#53794B` | Thành công |
| ![Red](https://img.shields.io/badge/-%20-C94C4C?style=for-the-badge) Soft Red | `#C94C4C` | Cảnh báo |
| ![Dark](https://img.shields.io/badge/-%20-101C2B?style=for-the-badge) Midnight | `#101C2B` | Giao diện tối |

### 5.2. Màu sắc theo danh mục

| Danh mục | Màu nhận diện | Mục đích |
| :--- | :---: | :--- |
| Học tập | ![Yellow](https://img.shields.io/badge/-%20-F5D77E?style=flat-square) | Bài tập và kiến thức |
| Cá nhân | ![Blue](https://img.shields.io/badge/-%20-B5C9DF?style=flat-square) | Kế hoạch cá nhân |
| Công việc | ![Green](https://img.shields.io/badge/-%20-B5C9A4?style=flat-square) | Công việc và nhiệm vụ |
| Ý tưởng | ![Brown](https://img.shields.io/badge/-%20-D9B9A3?style=flat-square) | Ý tưởng sáng tạo |

### 5.3. Cấu hình giao diện

File: `constants/theme.js`

Đoạn cấu hình màu sắc tiêu biểu:

```javascript
export const COLORS = {
  light: {
    background: '#F7F5EF',
    surface: '#FFFFFF',
    surfaceAlt: '#EAE7DF',
    text: '#17283E',
    secondary: '#657184',
    border: '#D7D7D0',
    primary: '#17283E',
    accent: '#F5D77E',
    success: '#53794B',
    danger: '#C94C4C',
    onPrimary: '#FFFFFF',
  },

  dark: {
    background: '#101C2B',
    surface: '#1C2D42',
    surfaceAlt: '#26394F',
    text: '#F7F5EF',
    secondary: '#A8B5C6',
    border: '#35465C',
    primary: '#F5D77E',
    accent: '#F5D77E',
    success: '#A5C69C',
    danger: '#FF7777',
    onPrimary: '#17283E',
  },
};
```

Việc tập trung cấu hình màu sắc trong một file giúp các component sử dụng chung hệ thống thiết kế, thuận tiện cho việc bảo trì và chuyển đổi giao diện.

---

## 06. Công nghệ sử dụng

### 6.1. Nền tảng phát triển

| Công nghệ | Vai trò |
| :--- | :--- |
| React Native | Xây dựng giao diện đa nền tảng |
| Expo | Môi trường phát triển ứng dụng |
| Expo Snack | Chia sẻ và chạy thử trực tuyến |
| JavaScript | Xử lý logic nghiệp vụ |
| React Hooks | Quản lý trạng thái và vòng đời |
| StyleSheet | Định dạng giao diện |
| Expo Vector Icons | Hệ thống biểu tượng |
| Mermaid | Minh họa kiến trúc trong README |

### 6.2. Các API bắt buộc

| API | Chức năng |
| :--- | :--- |
| `AsyncStorage` | Lưu trữ dữ liệu cục bộ |
| `AppState` | Theo dõi trạng thái ứng dụng |
| `Clipboard` | Sao chép và dán nội dung |
| `Keyboard` | Điều khiển bàn phím |
| `PanResponder` | Nhận diện thao tác vuốt |
| `Alert` | Hiển thị hộp thoại xác nhận |

### 6.3. Thư viện chính

```text
react
react-native
@react-native-async-storage/async-storage
expo-clipboard
@expo/vector-icons
```

---

## 07. Cấu trúc mã nguồn

```text
React-Native/
└── Bai03/
    └── Bt06/
        │
        ├── App.js
        ├── package.json
        ├── Readme.md
        │
        ├── components/
        │   ├── Header.js
        │   ├── Statistics.js
        │   ├── SearchBar.js
        │   ├── CategoryFilter.js
        │   ├── NoteCard.js
        │   ├── NoteEditor.js
        │   ├── BottomNavigation.js
        │   ├── Profile.js
        │   ├── Toast.js
        │   └── SortMenu.js
        │
        ├── constants/
        │   └── theme.js
        │
        ├── utils/
        │   └── storage.js
        │
        └── images/
            ├── 01.png
            ├── 02.png
            ├── 03.png
            ├── 04.png
            ├── 05.png
            ├── 06.png
            ├── 07.png
            ├── 08.png
            ├── 09.png
            ├── 10.png
            ├── 11.png
            ├── 12.png
            ├── 13.png
            ├── 14.png
            ├── 15.png
            ├── 16.png
            ├── 17.png
            └── 18.png
```

### 7.1. Chức năng của từng file

| File | Vai trò |
| :--- | :--- |
| [App.js](App.js) | Điều phối và quản lý trạng thái ứng dụng |
| [Header.js](components/Header.js) | Tiêu đề và nhận diện thương hiệu |
| [Statistics.js](components/Statistics.js) | Thống kê ghi chú |
| [SearchBar.js](components/SearchBar.js) | Tìm kiếm ghi chú |
| [CategoryFilter.js](components/CategoryFilter.js) | Lọc theo danh mục |
| [NoteCard.js](components/NoteCard.js) | Hiển thị ghi chú và xử lý vuốt |
| [NoteEditor.js](components/NoteEditor.js) | Soạn thảo, Clipboard và lưu nháp |
| [BottomNavigation.js](components/BottomNavigation.js) | Thanh điều hướng |
| [Profile.js](components/Profile.js) | Thông tin cá nhân |
| [Toast.js](components/Toast.js) | Thông báo trạng thái |
| [SortMenu.js](components/SortMenu.js) | Sắp xếp ghi chú |
| [theme.js](constants/theme.js) | Cấu hình giao diện |
| [storage.js](utils/storage.js) | Quản lý lưu trữ cục bộ |
| [package.json](package.json) | Khai báo thư viện |

---

## 08. Mô hình dữ liệu

Mỗi ghi chú được biểu diễn dưới dạng một đối tượng JavaScript.

Ví dụ minh họa:

```javascript
{
  id: "note-001",
  title: "Hoàn thành bài tập React Native",
  content: "Xây dựng ứng dụng ghi chú Offline.",
  category: "Học tập",
  important: true,
  createdAt: "2026-12-28T08:00:00.000Z",
  updatedAt: "2026-12-28T08:00:00.000Z"
}
```

| Thuộc tính | Kiểu dữ liệu | Ý nghĩa |
| :--- | :--- | :--- |
| `id` | String | Mã định danh |
| `title` | String | Tiêu đề ghi chú |
| `content` | String | Nội dung ghi chú |
| `category` | String | Danh mục |
| `important` | Boolean | Trạng thái quan trọng |
| `createdAt` | String | Thời gian tạo |
| `updatedAt` | String | Thời gian cập nhật |

### Các khóa lưu trữ

```javascript
const KEYS = {
  NOTES: '@khoi_notes/notes',
  DRAFT: '@khoi_notes/draft',
  THEME: '@khoi_notes/theme',
};
```

| Storage Key | Dữ liệu |
| :--- | :--- |
| `@khoi_notes/notes` | Danh sách ghi chú |
| `@khoi_notes/draft` | Nội dung đang soạn thảo |
| `@khoi_notes/theme` | Tùy chọn giao diện |

---

## 09. Triển khai các API

Các đoạn code dưới đây trình bày phần logic tiêu biểu hoặc được rút gọn để giải thích cách sử dụng API. Mã nguồn đầy đủ được lưu trong các file tương ứng của dự án.

### 9.1. AsyncStorage — Lưu trữ dữ liệu

**File:** [utils/storage.js](utils/storage.js)

AsyncStorage được sử dụng để lưu trữ dữ liệu dưới dạng key-value.

```javascript
import AsyncStorage from
  '@react-native-async-storage/async-storage';

const KEYS = {
  NOTES: '@khoi_notes/notes',
  DRAFT: '@khoi_notes/draft',
  THEME: '@khoi_notes/theme',
};

export const saveNotes = async (notes) => {
  await AsyncStorage.setItem(
    KEYS.NOTES,
    JSON.stringify(notes)
  );
};

export const loadNotes = async () => {
  const data = await AsyncStorage.getItem(KEYS.NOTES);

  return data ? JSON.parse(data) : [];
};

export const saveDraft = async (draft) => {
  await AsyncStorage.setItem(
    KEYS.DRAFT,
    JSON.stringify(draft)
  );
};

export const loadDraft = async () => {
  const data = await AsyncStorage.getItem(KEYS.DRAFT);

  return data ? JSON.parse(data) : null;
};

export const clearDraft = async () => {
  await AsyncStorage.removeItem(KEYS.DRAFT);
};

export const saveTheme = async (theme) => {
  await AsyncStorage.setItem(KEYS.THEME, theme);
};

export const loadTheme = async () => {
  const theme = await AsyncStorage.getItem(KEYS.THEME);

  return theme === 'dark' ? 'dark' : 'light';
};
```

**Kết quả:**

- Lưu danh sách ghi chú.
- Lưu bản nháp.
- Lưu tùy chọn giao diện.
- Đọc lại dữ liệu khi mở ứng dụng.
- Không cần máy chủ backend để lưu ghi chú.

<div align="center">

<img src="images/17.png" width="400" alt="AsyncStorage"/>

*Hình 17 — Kiểm thử khả năng duy trì dữ liệu.*

</div>

---

### 9.2. AppState — Tự động lưu bản nháp

**File:** [components/NoteEditor.js](components/NoteEditor.js)

AppState giúp theo dõi sự thay đổi trạng thái của ứng dụng.

```javascript
import { AppState } from 'react-native';
```

Các trạng thái chính:

| Trạng thái | Ý nghĩa |
| :--- | :--- |
| `active` | Ứng dụng đang hoạt động |
| `background` | Ứng dụng chuyển xuống nền |
| `inactive` | Ứng dụng tạm thời không hoạt động |

Minh họa cơ chế lắng nghe trạng thái:

```javascript
useEffect(() => {
  const subscription = AppState.addEventListener(
    'change',
    (nextAppState) => {
      if (
        nextAppState === 'background' ||
        nextAppState === 'inactive'
      ) {
        persistDraft();
      }
    }
  );

  return () => subscription.remove();
}, []);
```

Ứng dụng kết hợp AppState với cơ chế tự động lưu trong quá trình soạn thảo nhằm giảm nguy cơ mất nội dung.

Khi mở lại ứng dụng, dữ liệu bản nháp được đọc từ AsyncStorage.

```javascript
const storedDraft = await loadDraft();

if (storedDraft) {
  openEditor(storedDraft);
}
```

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/15.png" width="300"/>
<br><b>Tự động lưu bản nháp</b>
</td>
<td align="center">
<img src="images/16.png" width="300"/>
<br><b>Khôi phục bản nháp</b>
</td>
</tr>
</table>

</div>

---

### 9.3. Clipboard — Sao chép và dán nội dung

**File:** [components/NoteEditor.js](components/NoteEditor.js)

```javascript
import * as Clipboard from 'expo-clipboard';
```

Sao chép nội dung:

```javascript
await Clipboard.setStringAsync(content);
```

Đọc nội dung từ Clipboard:

```javascript
const clipboardText = await Clipboard.getStringAsync();
```

Ứng dụng sử dụng Clipboard để hỗ trợ người dùng sao chép và dán văn bản trong trình soạn thảo.

Trên môi trường Web, khi trình duyệt hạn chế quyền Clipboard, ứng dụng có cơ chế bộ nhớ tạm nội bộ dự phòng.

Cơ chế dự phòng không thay thế hoàn toàn Clipboard của hệ điều hành và chỉ tồn tại trong phiên chạy ứng dụng.

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/07.png" width="300"/>
<br><b>Sao chép nội dung</b>
</td>
<td align="center">
<img src="images/08.png" width="300"/>
<br><b>Dán nội dung</b>
</td>
</tr>
</table>

</div>

---

### 9.4. Keyboard — Điều khiển bàn phím

**File:** [components/NoteEditor.js](components/NoteEditor.js)

```javascript
import { Keyboard } from 'react-native';
```

Ẩn bàn phím:

```javascript
Keyboard.dismiss();
```

API Keyboard được sử dụng khi người dùng muốn kết thúc nhập liệu hoặc chủ động ẩn bàn phím để xem nội dung ghi chú.

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/09.png" width="280"/>
<br><b>Hiển thị bàn phím</b>
</td>
<td align="center">
<img src="images/10.png" width="280"/>
<br><b>Ẩn bàn phím</b>
</td>
</tr>
</table>

</div>

---

### 9.5. PanResponder — Xử lý thao tác vuốt

**File:** [components/NoteCard.js](components/NoteCard.js)

```javascript
import {
  PanResponder,
  Animated,
} from 'react-native';
```

PanResponder nhận diện hướng di chuyển của ngón tay trên thẻ ghi chú.

Minh họa logic xử lý hướng vuốt:

```javascript
const handleSwipe = (gestureState) => {
  if (gestureState.dx > 80) {
    // Vuốt phải: thay đổi trạng thái quan trọng.
  } else if (gestureState.dx < -80) {
    // Vuốt trái: yêu cầu xác nhận xóa.
  }
};
```

*Ngưỡng vuốt trên là ví dụ minh họa nguyên lý xử lý.*

| Hướng vuốt | Hành động |
| :--- | :--- |
| Sang phải | Đánh dấu hoặc bỏ đánh dấu quan trọng |
| Sang trái | Kích hoạt xác nhận xóa |

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/11.png" width="300"/>
<br><b>Vuốt phải</b>
</td>
<td align="center">
<img src="images/12.png" width="300"/>
<br><b>Vuốt trái</b>
</td>
</tr>
</table>

</div>

---

### 9.6. Alert — Xác nhận trước khi xóa

**File:** [components/NoteCard.js](components/NoteCard.js)

```javascript
import { Alert } from 'react-native';
```

Minh họa hộp thoại xác nhận:

```javascript
Alert.alert(
  'Xóa ghi chú',
  'Bạn có chắc chắn muốn xóa ghi chú này không?',
  [
    {
      text: 'Hủy',
      style: 'cancel',
    },
    {
      text: 'Xóa',
      style: 'destructive',
      onPress: () => onDelete(note.id),
    },
  ]
);
```

Trên thiết bị di động, ứng dụng sử dụng Alert của React Native.

Trên Web, ứng dụng sử dụng cơ chế xác nhận tương thích với trình duyệt.

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/13.png" width="280"/>
<br><b>Hộp thoại xác nhận</b>
</td>
<td align="center">
<img src="images/14.png" width="300"/>
<br><b>Xóa ghi chú thành công</b>
</td>
</tr>
</table>

</div>

---

## 10. Xây dựng các Component

Ứng dụng được chia thành các component riêng biệt để tăng khả năng tái sử dụng, bảo trì và mở rộng.

Phần này mô tả các thành phần giao diện, những thay đổi trong quá trình thiết kế, đoạn code minh họa và hình ảnh kết quả.

Các đoạn JSX được rút gọn để trình bày nguyên lý xây dựng giao diện. Có thể xem code triển khai đầy đủ thông qua liên kết mã nguồn của từng component.

---

### 10.1. Header Component

**Mã nguồn:** [Header.js](components/Header.js)

#### Chức năng

- Hiển thị thương hiệu Khoi Notes.
- Hiển thị tiêu đề và slogan.
- Cung cấp các thao tác điều khiển giao diện.

#### Thay đổi giao diện

| Thành phần | Cải tiến |
| :--- | :--- |
| Tiêu đề | Sử dụng kiểu chữ Serif |
| Thương hiệu | Bổ sung nhận diện `khoi.` |
| Màu sắc | Áp dụng Midnight Navy |
| Bố cục | Tăng khoảng trắng |
| Điều khiển | Sử dụng biểu tượng trực quan |

#### Code minh họa

```jsx
<View>
  <Text style={{ color: colors.text }}>
    khoi.
  </Text>

  <Text
    style={{
      fontFamily: 'serif',
      fontSize: 32,
      color: colors.text,
    }}
  >
    Write it.
  </Text>

  <Text style={{ color: colors.secondary }}>
    Remember it.
  </Text>
</View>
```

<div align="center">

<img src="images/01.png" width="380"/>

*Header với nhận diện thương hiệu cá nhân.*

</div>

---

### 10.2. Statistics Component

**Mã nguồn:** [Statistics.js](components/Statistics.js)

#### Chức năng

- Thống kê tổng số ghi chú.
- Thống kê ghi chú quan trọng.
- Cập nhật theo trạng thái dữ liệu.

#### Thay đổi giao diện

Thay vì chỉ hiển thị số lượng bằng văn bản, ứng dụng sử dụng khối thống kê có màu nền thương hiệu và số liệu nổi bật.

#### Code minh họa

```javascript
const totalNotes = notes.length;

const importantNotes = notes.filter(
  (note) => note.important
).length;
```

```jsx
<View style={{ backgroundColor: colors.primary }}>
  <Text>Tổng ghi chú</Text>
  <Text>{totalNotes}</Text>

  <Text>Quan trọng</Text>
  <Text>{importantNotes}</Text>
</View>
```

<div align="center">

<img src="images/01.png" width="380"/>

*Khối thống kê The Collection.*

</div>

---

### 10.3. SearchBar Component

**Mã nguồn:** [SearchBar.js](components/SearchBar.js)

#### Chức năng

- Tìm kiếm theo tiêu đề.
- Tìm kiếm theo nội dung.
- Hỗ trợ tìm kiếm tiếng Việt không dấu.

#### Thay đổi giao diện

- Bổ sung biểu tượng tìm kiếm.
- Sử dụng ô nhập liệu bo góc.
- Màu nền đồng bộ với giao diện.
- Cập nhật kết quả khi nhập từ khóa.

#### Code minh họa

```jsx
<TextInput
  value={search}
  onChangeText={setSearch}
  placeholder="Tìm kiếm trong sổ tay..."
  placeholderTextColor={colors.secondary}
/>
```

Chuẩn hóa tiếng Việt:

```javascript
const normalizeText = (text) =>
  String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
```

Minh họa xử lý tìm kiếm:

```javascript
const filteredNotes = notes.filter((note) => {
  const keyword = normalizeText(search);

  return (
    normalizeText(note.title).includes(keyword) ||
    normalizeText(note.content).includes(keyword)
  );
});
```

<div align="center">

<img src="images/05.png" width="400"/>

*Giao diện thay đổi khi người dùng tìm kiếm ghi chú.*

</div>

---

### 10.4. CategoryFilter Component

**Mã nguồn:** [CategoryFilter.js](components/CategoryFilter.js)

#### Chức năng

Phân loại ghi chú theo:

- Tất cả.
- Học tập.
- Cá nhân.
- Công việc.
- Ý tưởng.

#### Thay đổi giao diện

Danh mục được hiển thị dưới dạng các nút lựa chọn bo góc, có màu nhận diện và trạng thái đang chọn.

#### Code minh họa

```jsx
<TouchableOpacity
  onPress={() => setCategory('Học tập')}
  style={{
    backgroundColor:
      category === 'Học tập'
        ? colors.primary
        : colors.surfaceAlt,
  }}
>
  <Text>Học tập</Text>
</TouchableOpacity>
```

Minh họa lọc danh sách:

```javascript
const categoryNotes = notes.filter((note) => {
  return (
    category === 'Tất cả' ||
    note.category === category
  );
});
```

<div align="center">

<img src="images/06.png" width="400"/>

*Danh sách thay đổi khi chọn danh mục Học tập.*

</div>

---

### 10.5. NoteCard Component

**Mã nguồn:** [NoteCard.js](components/NoteCard.js)

#### Chức năng

- Hiển thị tiêu đề và nội dung.
- Hiển thị danh mục.
- Hiển thị trạng thái quan trọng.
- Hỗ trợ chỉnh sửa và xóa.
- Xử lý thao tác vuốt bằng PanResponder.

#### Thay đổi giao diện

| Thành phần | Cải tiến |
| :--- | :--- |
| Nền thẻ | Màu pastel theo danh mục |
| Tiêu đề | Kiểu chữ nổi bật |
| Quan trọng | Biểu tượng ngôi sao |
| Thời gian | Hiển thị thời gian cập nhật |
| Tương tác | Bổ sung thao tác vuốt |
| Bố cục | Hỗ trợ Grid và List |

#### Code minh họa

```jsx
<TouchableOpacity
  onPress={() => onEdit(note)}
>
  <Text>{note.category}</Text>

  <Text>{note.title}</Text>

  <Text numberOfLines={3}>
    {note.content}
  </Text>

  {note.important && (
    <Ionicons
      name="star"
      size={18}
      color="#17283E"
    />
  )}
</TouchableOpacity>
```

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/11.png" width="300"/>
<br><b>Thay đổi trạng thái quan trọng</b>
</td>
<td align="center">
<img src="images/12.png" width="300"/>
<br><b>Thay đổi trạng thái khi vuốt trái</b>
</td>
</tr>
</table>

</div>

---

### 10.6. NoteEditor Component

**Mã nguồn:** [NoteEditor.js](components/NoteEditor.js)

#### Chức năng

- Tạo ghi chú mới.
- Chỉnh sửa ghi chú.
- Nhập tiêu đề và nội dung.
- Lựa chọn danh mục.
- Đánh dấu quan trọng.
- Sao chép và dán nội dung.
- Điều khiển bàn phím.
- Tự động lưu bản nháp.

#### Thay đổi giao diện

Trình soạn thảo được thiết kế theo phong cách sổ tay editorial với các khu vực:

- The Editor.
- Personal Journal.
- Collection.
- The Story.
- Thanh công cụ Clipboard và Keyboard.
- Trạng thái lưu bản nháp.

#### Code minh họa

```jsx
<TextInput
  value={title}
  onChangeText={setTitle}
  placeholder="Tiêu đề ghi chú"
/>

<TextInput
  value={content}
  onChangeText={setContent}
  multiline
  placeholder="Viết câu chuyện của bạn..."
/>
```

Minh họa các thao tác điều khiển:

```jsx
<TouchableOpacity onPress={handleCopy}>
  <Text>Sao chép</Text>
</TouchableOpacity>

<TouchableOpacity onPress={handlePaste}>
  <Text>Dán</Text>
</TouchableOpacity>

<TouchableOpacity onPress={() => Keyboard.dismiss()}>
  <Text>Ẩn bàn phím</Text>
</TouchableOpacity>
```

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/02.png" width="300"/>
<br><b>Giao diện tạo ghi chú</b>
</td>
<td align="center">
<img src="images/08.png" width="300"/>
<br><b>Giao diện sau khi dán nội dung</b>
</td>
</tr>
<tr>
<td align="center">
<img src="images/09.png" width="280"/>
<br><b>Trạng thái nhập liệu</b>
</td>
<td align="center">
<img src="images/10.png" width="280"/>
<br><b>Trạng thái ẩn bàn phím</b>
</td>
</tr>
</table>

</div>

---

### 10.7. BottomNavigation Component

**Mã nguồn:** [BottomNavigation.js](components/BottomNavigation.js)

#### Chức năng

Điều hướng giữa các khu vực:

- Trang chủ.
- Ghi chú quan trọng.
- Tạo ghi chú.
- Danh mục.
- Trang cá nhân.

#### Thay đổi giao diện

- Sử dụng biểu tượng Ionicons.
- Nút tạo ghi chú được làm nổi bật.
- Phân biệt trạng thái đang chọn.
- Bố trí thanh điều hướng cố định.

#### Code minh họa

```jsx
<TouchableOpacity
  onPress={() => setActiveTab('home')}
>
  <Ionicons
    name="home-outline"
    size={24}
    color={colors.text}
  />

  <Text>Trang chủ</Text>
</TouchableOpacity>
```

<div align="center">

<img src="images/01.png" width="380"/>

*Thanh điều hướng bên dưới giao diện.*

</div>

---

### 10.8. Profile Component

**Mã nguồn:** [Profile.js](components/Profile.js)

#### Chức năng

- Hiển thị thông tin sinh viên.
- Hiển thị phiên bản ứng dụng.
- Thống kê thông tin sử dụng.
- Điều khiển chế độ giao diện.

#### Thay đổi giao diện

Trang Profile được cá nhân hóa bằng avatar chữ LK, họ tên sinh viên, mã số sinh viên và thương hiệu Khoi Notes.

#### Code minh họa

```jsx
<View>
  <Text>LK</Text>

  <Text>Lê Ngọc Khôi</Text>

  <Text>CDCNTT18B16</Text>

  <Text>Khoi Notes</Text>

  <Text>Modern Editorial 2.0</Text>
</View>
```

<div align="center">

<img src="images/18.png" width="380"/>

*Trang thông tin cá nhân của sinh viên.*

</div>

---

### 10.9. Toast Component

**Mã nguồn:** [Toast.js](components/Toast.js)

#### Chức năng

Hiển thị thông báo khi:

- Tạo ghi chú thành công.
- Cập nhật ghi chú.
- Xóa ghi chú.
- Sao chép và dán nội dung.
- Khôi phục bản nháp.
- Xảy ra lỗi.

#### Thay đổi giao diện

Thay vì sử dụng hộp thoại cho mọi thao tác, ứng dụng sử dụng Toast tùy chỉnh nhằm hạn chế gián đoạn trải nghiệm.

#### Code minh họa

```jsx
{toast && (
  <View
    style={{
      backgroundColor: '#17283E',
      borderRadius: 16,
      padding: 16,
    }}
  >
    <Text style={{ color: '#FFFFFF' }}>
      {toast.title}
    </Text>

    <Text style={{ color: '#D7D7D0' }}>
      {toast.message}
    </Text>
  </View>
)}
```

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/03.png" width="300"/>
<br><b>Toast thêm ghi chú</b>
</td>
<td align="center">
<img src="images/04.png" width="300"/>
<br><b>Toast cập nhật ghi chú</b>
</td>
</tr>
<tr>
<td colspan="2" align="center">
<img src="images/14.png" width="300"/>
<br><b>Toast xóa và hoàn tác</b>
</td>
</tr>
</table>

</div>

---

### 10.10. SortMenu Component

**Mã nguồn:** [SortMenu.js](components/SortMenu.js)

#### Chức năng

Sắp xếp danh sách ghi chú theo các tiêu chí:

| Tiêu chí | Mô tả |
| :--- | :--- |
| Mới nhất | Ưu tiên ghi chú cập nhật gần đây |
| Cũ nhất | Ưu tiên ghi chú cũ |
| A–Z | Tiêu đề tăng dần |
| Z–A | Tiêu đề giảm dần |

#### Thay đổi giao diện

Bổ sung menu lựa chọn tiêu chí sắp xếp bên cạnh các nút chuyển đổi bố cục Grid và List.

#### Code minh họa

```javascript
const sortedNotes = [...notes];

switch (sortBy) {
  case 'newest':
    sortedNotes.sort(
      (a, b) =>
        new Date(b.updatedAt) -
        new Date(a.updatedAt)
    );
    break;

  case 'oldest':
    sortedNotes.sort(
      (a, b) =>
        new Date(a.updatedAt) -
        new Date(b.updatedAt)
    );
    break;

  case 'az':
    sortedNotes.sort(
      (a, b) =>
        a.title.localeCompare(b.title, 'vi')
    );
    break;

  case 'za':
    sortedNotes.sort(
      (a, b) =>
        b.title.localeCompare(a.title, 'vi')
    );
    break;
}
```

<div align="center">

<img src="images/01.png" width="380"/>

*Vị trí điều khiển sắp xếp trong giao diện chính.*

</div>

---

### 10.11. Tổng hợp các Component

| Component | Thành phần giao diện | Hình minh chứng |
| :--- | :--- | :--- |
| Header | Thương hiệu và tiêu đề | [01](images/01.png) |
| Statistics | Khối thống kê | [01](images/01.png) |
| SearchBar | Ô tìm kiếm | [05](images/05.png) |
| CategoryFilter | Danh mục | [06](images/06.png) |
| NoteCard | Thẻ ghi chú | [11](images/11.png), [12](images/12.png) |
| NoteEditor | Trình soạn thảo | [02](images/02.png), [08](images/08.png) |
| BottomNavigation | Thanh điều hướng | [01](images/01.png) |
| Profile | Trang cá nhân | [18](images/18.png) |
| Toast | Thông báo | [03](images/03.png), [04](images/04.png), [14](images/14.png) |
| SortMenu | Điều khiển sắp xếp | [01](images/01.png) |

---

## 11. Kiến trúc và luồng hoạt động

### 11.1. Kiến trúc tổng quan

```mermaid
flowchart TD
    A[Khoi Notes] --> B[App.js]

    B --> C[UI Components]
    B --> D[Storage Service]
    B --> E[Theme Configuration]

    C --> F[Header and Statistics]
    C --> G[Search and Category]
    C --> H[NoteCard]
    C --> I[NoteEditor]
    C --> J[Navigation and Profile]
    C --> K[Toast and SortMenu]

    H --> L[PanResponder]
    H --> M[Alert]

    I --> N[AppState]
    I --> O[Clipboard]
    I --> P[Keyboard]

    D --> Q[AsyncStorage]

    Q --> R[Notes]
    Q --> S[Draft]
    Q --> T[Theme]
```

### 11.2. Luồng tạo và chỉnh sửa ghi chú

```mermaid
flowchart TD
    A[Người dùng] --> B[Mở NoteEditor]
    B --> C[Nhập tiêu đề và nội dung]
    C --> D[Chọn danh mục]
    D --> E[Nhấn Lưu]
    E --> F[Kiểm tra dữ liệu]
    F --> G{Hợp lệ?}
    G -->|Không| H[Hiển thị thông báo]
    G -->|Có| I[Cập nhật danh sách]
    I --> J[Lưu AsyncStorage]
    J --> K[Cập nhật giao diện]
    K --> L[Hiển thị Toast]
```

### 11.3. Luồng tự động lưu bản nháp

```mermaid
flowchart TD
    A[Soạn thảo ghi chú] --> B[Theo dõi nội dung]
    B --> C[Tự động lưu hoặc xuống background]
    C --> D[Lưu bản nháp]
    D --> E[AsyncStorage]
    E --> F[Đóng ứng dụng]
    F --> G[Mở lại ứng dụng]
    G --> H[Đọc bản nháp]
    H --> I{Có bản nháp?}
    I -->|Có| J[Khôi phục NoteEditor]
    I -->|Không| K[Trang chủ]
    J --> L[Tiếp tục soạn thảo]
```

### 11.4. Luồng xử lý thao tác vuốt

```mermaid
flowchart TD
    A[NoteCard] --> B[PanResponder]
    B --> C{Hướng vuốt}
    C -->|Sang phải| D[Đánh dấu quan trọng]
    C -->|Sang trái| E[Alert xác nhận]
    E --> F{Đồng ý xóa?}
    F -->|Không| G[Giữ nguyên ghi chú]
    F -->|Có| H[Xóa ghi chú]
    D --> I[Lưu AsyncStorage]
    H --> I
    I --> J[Cập nhật giao diện]
    J --> K[Hiển thị Toast]
```

---

## 12. Hình ảnh minh chứng

Bộ hình ảnh ghi lại quá trình kiểm thử ứng dụng trên Expo Snack Web và Expo Go.

<div align="center">

![Screenshots](https://img.shields.io/badge/Screenshots-18-17283E?style=for-the-badge)
![API](https://img.shields.io/badge/API-06-F5D77E?style=for-the-badge)
![Components](https://img.shields.io/badge/Components-10-53794B?style=for-the-badge)

</div>

### 12.1. Giao diện chính và tạo ghi chú

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/01.png" width="300"/>
<br><b>Hình 01 — Trang chủ</b>
</td>
<td align="center">
<img src="images/02.png" width="300"/>
<br><b>Hình 02 — Tạo ghi chú</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Hiển thị giao diện quản lý ghi chú và trình soạn thảo với đầy đủ trường nhập liệu.

---

### 12.2. Thêm và chỉnh sửa ghi chú

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/03.png" width="300"/>
<br><b>Hình 03 — Thêm thành công</b>
</td>
<td align="center">
<img src="images/04.png" width="300"/>
<br><b>Hình 04 — Cập nhật thành công</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Ứng dụng cập nhật danh sách và hiển thị thông báo tương ứng sau khi lưu.

---

### 12.3. Tìm kiếm và phân loại

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/05.png" width="300"/>
<br><b>Hình 05 — Tìm kiếm ghi chú</b>
</td>
<td align="center">
<img src="images/06.png" width="300"/>
<br><b>Hình 06 — Lọc danh mục</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Danh sách ghi chú thay đổi theo từ khóa và danh mục được lựa chọn.

---

### 12.4. Kiểm thử Clipboard

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/07.png" width="300"/>
<br><b>Hình 07 — Sao chép nội dung</b>
</td>
<td align="center">
<img src="images/08.png" width="300"/>
<br><b>Hình 08 — Dán nội dung</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Kiểm thử thao tác sao chép và dán trong trình soạn thảo. Việc truy cập Clipboard hệ thống trên Web phụ thuộc quyền của trình duyệt.

---

### 12.5. Kiểm thử Keyboard

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/09.png" width="280"/>
<br><b>Hình 09 — Hiển thị bàn phím</b>
</td>
<td align="center">
<img src="images/10.png" width="280"/>
<br><b>Hình 10 — Ẩn bàn phím</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Người dùng có thể nhập liệu và chủ động ẩn bàn phím thông qua nút điều khiển.

---

### 12.6. Kiểm thử PanResponder

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/11.png" width="300"/>
<br><b>Hình 11 — Vuốt phải</b>
</td>
<td align="center">
<img src="images/12.png" width="300"/>
<br><b>Hình 12 — Vuốt trái</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Nhận diện thao tác vuốt phải để đánh dấu quan trọng và vuốt trái để kích hoạt chức năng xóa.

---

### 12.7. Kiểm thử Alert và xóa ghi chú

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/13.png" width="280"/>
<br><b>Hình 13 — Xác nhận xóa</b>
</td>
<td align="center">
<img src="images/14.png" width="300"/>
<br><b>Hình 14 — Xóa thành công</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Hộp thoại xác nhận được hiển thị trước khi xóa. Ứng dụng hỗ trợ hoàn tác thao tác xóa trong thời gian Toast còn hiệu lực.

---

### 12.8. Kiểm thử AppState và bản nháp

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/15.png" width="280"/>
<br><b>Hình 15 — Tự động lưu bản nháp</b>
</td>
<td align="center">
<img src="images/16.png" width="300"/>
<br><b>Hình 16 — Khôi phục bản nháp</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Nội dung đang soạn thảo được lưu và khôi phục khi người dùng mở lại ứng dụng.

---

### 12.9. Kiểm thử AsyncStorage và Profile

<div align="center">

<table>
<tr>
<td align="center">
<img src="images/17.png" width="300"/>
<br><b>Hình 17 — Duy trì dữ liệu</b>
</td>
<td align="center">
<img src="images/18.png" width="300"/>
<br><b>Hình 18 — Trang cá nhân</b>
</td>
</tr>
</table>

</div>

**Kết quả:** Danh sách ghi chú được kiểm tra sau khi đóng và mở lại ứng dụng. Trang Profile hiển thị thông tin sinh viên và thương hiệu cá nhân.

---

## 13. Kết quả kiểm thử

### 13.1. Bảng kiểm thử chức năng

| ID | Nội dung kiểm thử | Kết quả mong đợi | Minh chứng |
| :---: | :--- | :--- | :---: |
| TC01 | Mở ứng dụng | Hiển thị trang chủ | [01](images/01.png) |
| TC02 | Tạo ghi chú | Hiển thị trình soạn thảo | [02](images/02.png) |
| TC03 | Lưu ghi chú mới | Thêm vào danh sách | [03](images/03.png) |
| TC04 | Chỉnh sửa | Cập nhật nội dung | [04](images/04.png) |
| TC05 | Tìm kiếm | Hiển thị kết quả phù hợp | [05](images/05.png) |
| TC06 | Chọn danh mục | Lọc đúng ghi chú | [06](images/06.png) |
| TC07 | Sao chép | Sao chép nội dung | [07](images/07.png) |
| TC08 | Dán | Hiển thị nội dung đã dán | [08](images/08.png) |
| TC09 | Nhập liệu | Hiển thị bàn phím | [09](images/09.png) |
| TC10 | Ẩn bàn phím | Bàn phím được đóng | [10](images/10.png) |
| TC11 | Vuốt phải | Thay đổi trạng thái quan trọng | [11](images/11.png) |
| TC12 | Vuốt trái | Kích hoạt yêu cầu xóa | [12](images/12.png) |
| TC13 | Xác nhận xóa | Hiển thị hộp thoại | [13](images/13.png) |
| TC14 | Đồng ý xóa | Xóa khỏi danh sách | [14](images/14.png) |
| TC15 | Chuyển xuống nền | Lưu nội dung đang soạn | [15](images/15.png) |
| TC16 | Mở lại ứng dụng | Khôi phục bản nháp | [16](images/16.png) |
| TC17 | Đóng và mở lại | Duy trì dữ liệu | [17](images/17.png) |
| TC18 | Mở Profile | Hiển thị thông tin sinh viên | [18](images/18.png) |

### 13.2. Môi trường kiểm thử

| Môi trường | Nội dung |
| :--- | :--- |
| Expo Snack Web | Giao diện, CRUD, tìm kiếm, lọc và lưu trữ |
| Trình duyệt Chrome | Kiểm thử Clipboard và lưu trữ Web |
| Expo Go | Kiểm thử API trên thiết bị di động |
| iPhone | Keyboard, PanResponder, Alert và AppState |

Các hình ảnh minh chứng được ghi lại trong quá trình kiểm thử thủ công, không phải kết quả kiểm thử tự động.

---

## 14. Quá trình cải tiến

### Giai đoạn 01 — Foundation

- Xây dựng cấu trúc ứng dụng.
- Thiết kế mô hình dữ liệu.
- Hoàn thiện thêm, sửa và xóa ghi chú.
- Tích hợp AsyncStorage.

### Giai đoạn 02 — API Integration

- Tích hợp AppState.
- Tích hợp Clipboard.
- Tích hợp Keyboard.
- Tích hợp PanResponder.
- Tích hợp Alert.
- Xây dựng chức năng khôi phục bản nháp.

### Giai đoạn 03 — Modern Editorial

- Xây dựng nhận diện Khoi Notes.
- Thiết kế bảng màu Midnight Navy và Ivory Paper.
- Sử dụng kiểu chữ Serif.
- Thiết kế thẻ ghi chú pastel.
- Chia giao diện thành các component.

### Giai đoạn 04 — Experience Upgrade

- Bổ sung Light Mode và Dark Mode.
- Bổ sung Grid View và List View.
- Bổ sung thống kê ghi chú.
- Bổ sung sắp xếp ghi chú.
- Bổ sung Toast và hoàn tác.
- Cá nhân hóa trang Profile.

### Giai đoạn 05 — Testing & Documentation

- Kiểm thử trên Expo Snack Web.
- Kiểm thử trên Expo Go.
- Xử lý giới hạn Clipboard trên trình duyệt.
- Cải thiện cơ chế tự động lưu bản nháp.
- Kiểm tra khả năng duy trì dữ liệu.
- Hoàn thiện 18 ảnh minh chứng.
- Hoàn thiện tài liệu README.

---

## 15. Ưu điểm và hạn chế

### Ưu điểm

- Đáp ứng các chức năng quản lý ghi chú theo đề bài.
- Tích hợp đầy đủ 6 API được yêu cầu.
- Không cần máy chủ backend để lưu ghi chú.
- Có khả năng lưu trữ dữ liệu cục bộ.
- Hỗ trợ lưu và khôi phục bản nháp.
- Giao diện hiện đại và mang tính cá nhân.
- Thao tác cảm ứng trực quan.
- Mã nguồn được tổ chức thành các component.
- Hỗ trợ xác nhận và hoàn tác khi xóa.
- Có tài liệu mô tả mã nguồn và hình ảnh minh chứng.

### Hạn chế

- Chưa hỗ trợ đồng bộ dữ liệu giữa các thiết bị.
- Chưa hỗ trợ ghi chú bằng hình ảnh hoặc âm thanh.
- Chưa có cơ chế sao lưu dữ liệu lên Cloud.
- Clipboard trên Web phụ thuộc quyền của trình duyệt.
- Bộ nhớ tạm nội bộ chỉ là giải pháp dự phòng.
- Expo Snack có thể cần Internet để tải mã nguồn ban đầu.
- Việc lưu bản nháp khi ứng dụng bị kết thúc đột ngột phụ thuộc thời điểm dữ liệu được ghi vào bộ nhớ.
- Dữ liệu có thể bị mất nếu người dùng xóa dữ liệu ứng dụng hoặc bộ nhớ lưu trữ của trình duyệt.

---

## 16. Định hướng phát triển

Trong tương lai, Khoi Notes có thể được mở rộng thành ứng dụng quản lý ghi chú hoàn chỉnh hơn.

- [ ] Đồng bộ dữ liệu bằng Firebase.
- [ ] Đăng nhập và quản lý tài khoản.
- [ ] Sao lưu và khôi phục dữ liệu.
- [ ] Đính kèm hình ảnh.
- [ ] Ghi chú bằng giọng nói.
- [ ] Đặt lịch nhắc nhở.
- [ ] Hỗ trợ Markdown.
- [ ] Xuất ghi chú sang PDF.
- [ ] Khóa ghi chú bằng mật khẩu.
- [ ] Bảo mật bằng sinh trắc học.
- [ ] Đóng gói ứng dụng Android và iOS độc lập.

---

## 17. Tài liệu tham khảo

| Tài liệu | Đường dẫn |
| :--- | :--- |
| React Native | [Documentation](https://reactnative.dev/docs/getting-started) |
| Expo | [Documentation](https://docs.expo.dev/) |
| Expo Snack | [Website](https://snack.expo.dev/) |
| AsyncStorage | [Documentation](https://react-native-async-storage.github.io/async-storage/) |
| AppState | [Documentation](https://reactnative.dev/docs/appstate) |
| Clipboard | [Documentation](https://docs.expo.dev/versions/latest/sdk/clipboard/) |
| Keyboard | [Documentation](https://reactnative.dev/docs/keyboard) |
| PanResponder | [Documentation](https://reactnative.dev/docs/panresponder) |
| Alert | [Documentation](https://reactnative.dev/docs/alert) |
| Expo Icons | [Website](https://icons.expo.fyi/) |
| Mermaid | [Documentation](https://mermaid.js.org/) |
| Shields.io | [Website](https://shields.io/) |

---

## 18. Tổng kết

Thông qua bài thực hành **Xây dựng ứng dụng quản lý ghi chú Offline**, em đã vận dụng các kiến thức về React Native và các API hỗ trợ tương tác với thiết bị để xây dựng ứng dụng Khoi Notes.

Quá trình thực hiện giúp em hiểu rõ hơn về:

- Quản lý trạng thái trong React Native.
- Lưu trữ dữ liệu cục bộ bằng AsyncStorage.
- Theo dõi vòng đời ứng dụng bằng AppState.
- Sử dụng Clipboard để sao chép và dán nội dung.
- Điều khiển bàn phím bằng Keyboard.
- Xử lý thao tác cảm ứng bằng PanResponder.
- Hiển thị hộp thoại xác nhận bằng Alert.
- Tổ chức mã nguồn theo component.
- Thiết kế giao diện và trải nghiệm người dùng.
- Kiểm thử và xây dựng tài liệu dự án.

Bên cạnh các yêu cầu bắt buộc, em đã phát triển thêm nhiều chức năng mở rộng nhằm nâng cao tính tiện dụng và tạo sự khác biệt cho ứng dụng.

Khoi Notes không chỉ là sản phẩm thực hành của môn học mà còn là một dự án cá nhân, thể hiện quá trình học tập, sáng tạo và phát triển kỹ năng lập trình ứng dụng di động của em.

---

## 19. Tác giả

<div align="center">

<img src="https://img.shields.io/badge/LK-17283E?style=for-the-badge" alt="LK"/>

# LÊ NGỌC KHÔI

### STUDENT DEVELOPER

**CDCNTT18B16**

*Learning by building. Growing by creating.*

<br>

![React Native](https://img.shields.io/badge/React_Native-17283E?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F5D77E?style=for-the-badge&logo=javascript&logoColor=17283E)
![Expo](https://img.shields.io/badge/Expo-17283E?style=for-the-badge&logo=expo)

<br>

[![My Project](https://img.shields.io/badge/MY_PROJECT-OFFLINENOTEAPP-53794B?style=for-the-badge&logo=expo)](https://snack.expo.dev/@lengockhoi0601/offlinenoteapp)

<br>

---

# khoi.

### MODERN EDITORIAL — VOL. 02

*Every idea deserves a place.*

**Write it. Remember it.**

<br>

© 2026 Lê Ngọc Khôi

Developed for educational purposes.

**THANK YOU FOR VISITING MY PROJECT**

<img src="https://capsule-render.vercel.app/api?type=waving&color=17283E&height=120&section=footer" width="100%"/>

</div>
