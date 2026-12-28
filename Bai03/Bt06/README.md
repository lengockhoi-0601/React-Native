<div align="center">

# KHOI NOTES

### M O D E R N  E D I T O R I A L  2 . 0

**Write it. Remember it.**

*Không gian ghi chú cá nhân — Lưu giữ ý tưởng, sắp xếp công việc và ghi lại những điều quan trọng.*

![React Native](https://img.shields.io/badge/React_Native-17283E?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-17283E?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F5D77E?style=for-the-badge&logo=javascript&logoColor=17283E)
![Offline First](https://img.shields.io/badge/Offline_First-53794B?style=for-the-badge&logoColor=white)

![Version](https://img.shields.io/badge/Version-2.0-F5D77E?style=flat-square)
![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android%20%7C%20Web-17283E?style=flat-square)
![Status](https://img.shields.io/badge/Status-Completed-53794B?style=flat-square)

<br>

<a href="https://snack.expo.dev/@lengockhoi0601/offlinenoteapp">
  <img src="https://img.shields.io/badge/TRẢI_NGHIỆM_ỨNG_DỤNG-17283E?style=for-the-badge&logo=expo&logoColor=F5D77E" alt="Expo Snack"/>
</a>

<br><br>

**AN EDITION BY LÊ NGỌC KHÔI**

`CDCNTT18B16` · `REACT NATIVE` · `2026`

</div>

---

## 01. Thông tin sinh viên

| Thông tin | Chi tiết |
| :--- | :--- |
| Họ và tên | **Lê Ngọc Khôi** |
| Mã số sinh viên | **CDCNTT18B16** |
| Môn học | Lập trình React Native |
| Nội dung | Bài 3 — API |
| Bài tập | Bài 6 — OfflineNoteApp |
| Tên ứng dụng | Khoi Notes |
| Phiên bản | Modern Editorial 2.0 |
| Ngôn ngữ | JavaScript |
| Nền tảng phát triển | React Native & Expo Snack |

---

## 02. Giới thiệu dự án

**Khoi Notes** là ứng dụng quản lý ghi chú cá nhân được xây dựng bằng React Native, hướng đến trải nghiệm sử dụng đơn giản, hiện đại và có khả năng hoạt động ngoại tuyến.

Ứng dụng cho phép người dùng tạo, chỉnh sửa, tìm kiếm, phân loại và quản lý các ghi chú quan trọng mà không cần phụ thuộc vào kết nối Internet trong quá trình sử dụng sau khi ứng dụng đã được tải.

Dữ liệu được lưu trữ cục bộ bằng AsyncStorage, giúp người dùng duy trì các ghi chú sau khi đóng và mở lại ứng dụng.

Bên cạnh những chức năng cơ bản, Khoi Notes còn hỗ trợ tự động lưu bản nháp, khôi phục nội dung đang soạn thảo, sao chép và dán văn bản, thao tác vuốt ghi chú và chuyển đổi giao diện sáng/tối.

> Một ứng dụng ghi chú không chỉ là nơi lưu trữ thông tin,
> mà còn là không gian để mỗi ý tưởng được ghi lại,
> sắp xếp và phát triển theo cách riêng.

---

## 03. Trải nghiệm ứng dụng

<div align="center">

### OFFLINENOTEAPP — LIVE DEMO

[![Open in Expo Snack](https://img.shields.io/badge/OPEN_IN_EXPO_SNACK-F5D77E?style=for-the-badge&logo=expo&logoColor=17283E)](https://snack.expo.dev/@lengockhoi0601/offlinenoteapp)

**[Truy cập OfflineNoteApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/offlinenoteapp)**

<br>

<img src="images/01.png" width="290" alt="Giao diện chính Khoi Notes"/>

<br>

*Khoi Notes — Your personal archive.*

</div>

### Hướng dẫn trải nghiệm

**Trên máy tính:**

1. Truy cập đường dẫn Expo Snack phía trên.
2. Chọn chế độ Web để xem ứng dụng.
3. Chờ hệ thống tải mã nguồn và thư viện.
4. Trải nghiệm các chức năng quản lý ghi chú.

**Trên điện thoại:**

1. Cài đặt ứng dụng Expo Go từ App Store hoặc Google Play.
2. Mở dự án OfflineNoteApp trên Expo Snack.
3. Chọn My Device để hiển thị mã QR.
4. Quét mã QR bằng điện thoại.
5. Chờ ứng dụng tải hoàn tất và bắt đầu sử dụng.

> Khuyến khích sử dụng Expo Go trên thiết bị thật để trải nghiệm đầy đủ Keyboard, AppState, Clipboard, PanResponder và Alert.

---

## 04. Ý tưởng thiết kế

### Modern Editorial 2.0

Khoi Notes được thiết kế theo phong cách Modern Editorial, lấy cảm hứng từ những cuốn sổ tay cá nhân, tạp chí hiện đại và không gian làm việc tối giản.

Giao diện tập trung vào sự cân bằng giữa tính thẩm mỹ và khả năng sử dụng, tạo cảm giác nhẹ nhàng nhưng vẫn có dấu ấn cá nhân.

### Bảng màu chủ đạo

| Màu sắc | Mã màu | Vai trò |
| :--- | :---: | :--- |
| ![Navy](https://img.shields.io/badge/-%20-17283E?style=flat-square) Midnight Navy | `#17283E` | Màu thương hiệu |
| ![Ivory](https://img.shields.io/badge/-%20-F7F5EF?style=flat-square) Ivory Paper | `#F7F5EF` | Nền giao diện |
| ![Yellow](https://img.shields.io/badge/-%20-F5D77E?style=flat-square) Butter Yellow | `#F5D77E` | Điểm nhấn |
| ![Green](https://img.shields.io/badge/-%20-53794B?style=flat-square) Sage Green | `#53794B` | Trạng thái thành công |
| ![Red](https://img.shields.io/badge/-%20-C94C4C?style=flat-square) Soft Red | `#C94C4C` | Cảnh báo và xóa |
| ![Dark](https://img.shields.io/badge/-%20-101C2B?style=flat-square) Midnight | `#101C2B` | Nền giao diện tối |

### Đặc điểm giao diện

- Phong cách thiết kế Modern Editorial.
- Tiêu đề sử dụng kiểu chữ Serif.
- Thẻ ghi chú sử dụng màu pastel theo danh mục.
- Hỗ trợ bố cục Grid và List.
- Thanh điều hướng trực quan.
- Thông báo Toast cho các thao tác.
- Hỗ trợ Light Mode và Dark Mode.
- Hiển thị thông tin cá nhân và nhận diện thương hiệu.
- Tối ưu bố cục theo kích thước màn hình.

---

## 05. Các chức năng của ứng dụng

### Chức năng chính

| STT | Chức năng | Trạng thái |
| :---: | :--- | :---: |
| 01 | Tạo ghi chú mới | Hoàn thành |
| 02 | Chỉnh sửa ghi chú | Hoàn thành |
| 03 | Xóa ghi chú | Hoàn thành |
| 04 | Tìm kiếm ghi chú | Hoàn thành |
| 05 | Phân loại theo danh mục | Hoàn thành |
| 06 | Đánh dấu ghi chú quan trọng | Hoàn thành |
| 07 | Lưu dữ liệu bằng AsyncStorage | Hoàn thành |
| 08 | Tự động lưu bản nháp | Hoàn thành |
| 09 | Khôi phục bản nháp | Hoàn thành |
| 10 | Sao chép nội dung | Hoàn thành |
| 11 | Dán nội dung | Hoàn thành |
| 12 | Hiển thị và ẩn bàn phím | Hoàn thành |
| 13 | Vuốt phải đánh dấu quan trọng | Hoàn thành |
| 14 | Vuốt trái để xóa | Hoàn thành |
| 15 | Xác nhận trước khi xóa | Hoàn thành |
| 16 | Quản lý ghi chú khi Offline | Hoàn thành |

### Chức năng mở rộng

Ngoài các yêu cầu của đề bài, ứng dụng còn được phát triển thêm:

- [x] Chuyển đổi giao diện sáng và tối.
- [x] Chuyển đổi bố cục Grid và List.
- [x] Sắp xếp ghi chú mới nhất.
- [x] Sắp xếp ghi chú cũ nhất.
- [x] Sắp xếp tiêu đề từ A đến Z.
- [x] Sắp xếp tiêu đề từ Z đến A.
- [x] Thống kê tổng số ghi chú.
- [x] Thống kê ghi chú quan trọng.
- [x] Hoàn tác thao tác xóa trong 5 giây.
- [x] Thông báo Toast tùy chỉnh.
- [x] Hiển thị thời gian cập nhật ghi chú.
- [x] Tìm kiếm tiếng Việt không dấu.
- [x] Lưu lại tùy chọn giao diện.
- [x] Trang thông tin cá nhân.

---

## 06. Công nghệ và API sử dụng

### Công nghệ phát triển

| Công nghệ | Vai trò |
| :--- | :--- |
| React Native | Xây dựng ứng dụng đa nền tảng |
| Expo | Môi trường phát triển và kiểm thử |
| Expo Snack | Phát triển và chia sẻ ứng dụng trực tuyến |
| JavaScript | Xử lý logic ứng dụng |
| React Hooks | Quản lý trạng thái và vòng đời |
| Expo Vector Icons | Hiển thị biểu tượng |
| StyleSheet | Thiết kế giao diện |

### Các API theo yêu cầu đề bài

| API / Thư viện | Mục đích sử dụng |
| :--- | :--- |
| AsyncStorage | Lưu ghi chú, bản nháp và giao diện |
| AppState | Theo dõi trạng thái hoạt động của ứng dụng |
| Clipboard | Sao chép và dán nội dung |
| Keyboard | Điều khiển bàn phím |
| PanResponder | Xử lý thao tác vuốt |
| Alert | Hiển thị hộp thoại xác nhận |

### 6.1. AsyncStorage

Sử dụng thư viện:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
```

AsyncStorage được sử dụng để lưu trữ dữ liệu cục bộ dưới dạng key-value.

Các khóa lưu trữ:

| Key | Dữ liệu |
| :--- | :--- |
| `@khoi_notes/notes` | Danh sách ghi chú |
| `@khoi_notes/draft` | Bản nháp đang soạn thảo |
| `@khoi_notes/theme` | Giao diện sáng hoặc tối |

Ví dụ lưu và đọc dữ liệu:

```javascript
export const saveNotes = async (notes) => {
  await AsyncStorage.setItem(
    '@khoi_notes/notes',
    JSON.stringify(notes)
  );
};

export const loadNotes = async () => {
  const data = await AsyncStorage.getItem(
    '@khoi_notes/notes'
  );

  return data ? JSON.parse(data) : [];
};
```

Dữ liệu được duy trì sau khi đóng và mở lại ứng dụng trên cùng môi trường lưu trữ.

### 6.2. AppState

```javascript
import { AppState } from 'react-native';
```

AppState giúp theo dõi trạng thái của ứng dụng:

| Trạng thái | Ý nghĩa |
| :--- | :--- |
| `active` | Ứng dụng đang hoạt động |
| `background` | Ứng dụng chuyển xuống nền |
| `inactive` | Ứng dụng tạm thời không hoạt động |

Khi người dùng đang soạn thảo ghi chú và chuyển ứng dụng xuống nền, hệ thống thực hiện lưu bản nháp vào AsyncStorage.

Ứng dụng cũng hỗ trợ tự động lưu trong quá trình soạn thảo nhằm hạn chế mất nội dung.

Khi mở lại ứng dụng, bản nháp được đọc và khôi phục để người dùng tiếp tục công việc.

### 6.3. Clipboard

```javascript
import * as Clipboard from 'expo-clipboard';
```

Clipboard hỗ trợ:

- Sao chép nội dung ghi chú.
- Dán nội dung từ bộ nhớ tạm.
- Hiển thị thông báo sau khi thực hiện.

Ví dụ sử dụng:

```javascript
await Clipboard.setStringAsync(content);

const text = await Clipboard.getStringAsync();
```

Trên môi trường Web, ứng dụng có cơ chế bộ nhớ tạm nội bộ dự phòng khi trình duyệt hạn chế quyền truy cập Clipboard.

Cơ chế dự phòng chỉ hoạt động trong phiên chạy ứng dụng và không thay thế hoàn toàn Clipboard của hệ điều hành.

### 6.4. Keyboard

```javascript
import { Keyboard } from 'react-native';
```

Keyboard được sử dụng để điều khiển bàn phím trong quá trình nhập nội dung.

```javascript
Keyboard.dismiss();
```

Ứng dụng hỗ trợ ẩn bàn phím khi người dùng nhấn nút tương ứng hoặc thực hiện các thao tác điều hướng.

### 6.5. PanResponder

```javascript
import { PanResponder } from 'react-native';
```

PanResponder được sử dụng để nhận diện thao tác vuốt ngang trên thẻ ghi chú.

| Thao tác | Chức năng |
| :--- | :--- |
| Vuốt sang phải | Đánh dấu hoặc bỏ đánh dấu quan trọng |
| Vuốt sang trái | Kích hoạt chức năng xóa ghi chú |
| Thả tay | Xử lý thao tác theo khoảng cách vuốt |

Việc kết hợp PanResponder và hiệu ứng chuyển động giúp thao tác quản lý ghi chú trở nên trực quan hơn.

### 6.6. Alert

```javascript
import { Alert } from 'react-native';
```

Alert được sử dụng để xác nhận các thao tác có khả năng làm mất dữ liệu.

Ví dụ:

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

Trên thiết bị di động, ứng dụng sử dụng hộp thoại Alert của React Native. Trên Web, ứng dụng sử dụng hộp thoại xác nhận tương thích với trình duyệt.

---

## 07. Cấu trúc thư mục

```text
Bt06/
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

### Vai trò của từng thành phần

| Tệp tin | Chức năng |
| :--- | :--- |
| `App.js` | Quản lý trạng thái và điều phối toàn bộ ứng dụng |
| `Header.js` | Tiêu đề, thương hiệu và điều khiển giao diện |
| `Statistics.js` | Thống kê ghi chú |
| `SearchBar.js` | Tìm kiếm nội dung |
| `CategoryFilter.js` | Lọc theo danh mục |
| `NoteCard.js` | Hiển thị ghi chú và xử lý thao tác vuốt |
| `NoteEditor.js` | Tạo, sửa, lưu nháp, Clipboard và Keyboard |
| `BottomNavigation.js` | Điều hướng giữa các chức năng |
| `Profile.js` | Thông tin cá nhân và ứng dụng |
| `Toast.js` | Hiển thị thông báo tùy chỉnh |
| `SortMenu.js` | Sắp xếp danh sách ghi chú |
| `theme.js` | Quản lý màu sắc, danh mục và thông tin thương hiệu |
| `storage.js` | Đọc, ghi và xóa dữ liệu cục bộ |
| `package.json` | Khai báo thư viện phụ thuộc |

---

## 08. Mô hình dữ liệu

Mỗi ghi chú được biểu diễn dưới dạng một đối tượng JavaScript.

```javascript
{
  id: "note-001",
  title: "Hoàn thành bài tập React Native",
  content: "Xây dựng ứng dụng ghi chú offline.",
  category: "Học tập",
  important: true,
  createdAt: "2026-12-28T08:00:00.000Z",
  updatedAt: "2026-12-28T08:00:00.000Z"
}
```

*Dữ liệu trên là ví dụ minh họa.*

| Thuộc tính | Kiểu dữ liệu | Ý nghĩa |
| :--- | :--- | :--- |
| `id` | String | Mã định danh ghi chú |
| `title` | String | Tiêu đề |
| `content` | String | Nội dung |
| `category` | String | Danh mục |
| `important` | Boolean | Trạng thái quan trọng |
| `createdAt` | String | Thời gian tạo |
| `updatedAt` | String | Thời gian cập nhật |

### Danh mục ghi chú

| Danh mục | Màu nhận diện | Mục đích |
| :--- | :---: | :--- |
| Học tập | ![Yellow](https://img.shields.io/badge/-%20-F5D77E) | Bài tập, kiến thức, tài liệu |
| Cá nhân | ![Blue](https://img.shields.io/badge/-%20-B5C9DF) | Kế hoạch và ghi chú cá nhân |
| Công việc | ![Green](https://img.shields.io/badge/-%20-B5C9A4) | Công việc và nhiệm vụ |
| Ý tưởng | ![Brown](https://img.shields.io/badge/-%20-D9B9A3) | Ý tưởng và dự án mới |

---

## 09. Sơ đồ hoạt động

### Kiến trúc tổng quan

```mermaid
flowchart TD
    A[Khoi Notes] --> B[App.js]
    B --> C[Components]
    B --> D[Storage Service]
    B --> E[Theme Configuration]

    C --> F[NoteCard]
    C --> G[NoteEditor]
    C --> H[Search and Filter]
    C --> I[Profile and Navigation]

    F --> J[PanResponder]
    F --> K[Alert]

    G --> L[AppState]
    G --> M[Clipboard]
    G --> N[Keyboard]

    D --> O[AsyncStorage]

    O --> P[Notes]
    O --> Q[Draft]
    O --> R[Theme]
```

### Quy trình tự động lưu và khôi phục bản nháp

```mermaid
flowchart TD
    A[Người dùng soạn ghi chú] --> B[Theo dõi nội dung]
    B --> C[AppState thay đổi hoặc tự động lưu]
    C --> D[Lưu bản nháp]
    D --> E[AsyncStorage]
    E --> F[Đóng ứng dụng]
    F --> G[Mở lại ứng dụng]
    G --> H[Đọc dữ liệu bản nháp]
    H --> I{Có bản nháp?}
    I -->|Có| J[Khôi phục nội dung]
    I -->|Không| K[Hiển thị trang chủ]
    J --> L[Tiếp tục soạn thảo]
    L --> M[Lưu ghi chú]
    M --> N[Xóa bản nháp]
```

### Quy trình xử lý thao tác vuốt

```mermaid
flowchart TD
    A[Thao tác trên NoteCard] --> B[PanResponder]
    B --> C{Hướng vuốt}

    C -->|Sang phải| D[Thay đổi trạng thái quan trọng]
    C -->|Sang trái| E[Hiển thị Alert]

    E --> F{Xác nhận xóa?}
    F -->|Hủy| G[Giữ nguyên ghi chú]
    F -->|Đồng ý| H[Xóa ghi chú]

    D --> I[Cập nhật AsyncStorage]
    H --> I
    I --> J[Cập nhật giao diện]
    J --> K[Hiển thị Toast]
```

---

## 10. Hình ảnh minh chứng

Toàn bộ hình ảnh được ghi lại trong quá trình kiểm thử ứng dụng trên Expo Snack và Expo Go.

### 10.1. Giao diện và tạo ghi chú

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/01.png" width="280" alt="Trang chủ"/>
      <br>
      <b>Hình 01. Giao diện trang chủ</b>
    </td>
    <td align="center">
      <img src="images/02.png" width="280" alt="Tạo ghi chú"/>
      <br>
      <b>Hình 02. Nhập ghi chú mới</b>
    </td>
  </tr>
</table>

</div>

Giao diện chính hiển thị danh sách ghi chú, thống kê, thanh tìm kiếm, danh mục và các chức năng điều hướng.

Người dùng có thể tạo ghi chú mới bằng cách nhập tiêu đề, nội dung và lựa chọn danh mục.

### 10.2. Thêm và cập nhật ghi chú

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/03.png" width="280" alt="Thêm ghi chú thành công"/>
      <br>
      <b>Hình 03. Thêm ghi chú thành công</b>
    </td>
    <td align="center">
      <img src="images/04.png" width="280" alt="Cập nhật ghi chú"/>
      <br>
      <b>Hình 04. Cập nhật ghi chú thành công</b>
    </td>
  </tr>
</table>

</div>

Sau khi thêm hoặc cập nhật, ứng dụng lưu dữ liệu vào AsyncStorage và hiển thị thông báo Toast tương ứng.

### 10.3. Tìm kiếm và phân loại

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/05.png" width="280" alt="Tìm kiếm"/>
      <br>
      <b>Hình 05. Tìm kiếm ghi chú</b>
    </td>
    <td align="center">
      <img src="images/06.png" width="280" alt="Phân loại"/>
      <br>
      <b>Hình 06. Lọc danh mục Học tập</b>
    </td>
  </tr>
</table>

</div>

Ứng dụng hỗ trợ tìm kiếm theo tiêu đề và nội dung, đồng thời cho phép lọc ghi chú theo danh mục.

### 10.4. Kiểm thử Clipboard

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/07.png" width="280" alt="Clipboard Copy"/>
      <br>
      <b>Hình 07. Sao chép nội dung</b>
    </td>
    <td align="center">
      <img src="images/08.png" width="280" alt="Clipboard Paste"/>
      <br>
      <b>Hình 08. Dán nội dung</b>
    </td>
  </tr>
</table>

</div>

Người dùng có thể sao chép và dán nội dung ghi chú. Trên Web, bộ nhớ tạm nội bộ được sử dụng dự phòng khi quyền Clipboard bị hạn chế.

### 10.5. Kiểm thử Keyboard

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/09.png" width="280" alt="Hiển thị bàn phím"/>
      <br>
      <b>Hình 09. Hiển thị bàn phím</b>
    </td>
    <td align="center">
      <img src="images/10.png" width="280" alt="Ẩn bàn phím"/>
      <br>
      <b>Hình 10. Ẩn bàn phím</b>
    </td>
  </tr>
</table>

</div>

Kiểm thử khả năng hiển thị bàn phím khi nhập liệu và chủ động ẩn bàn phím bằng API Keyboard trên iPhone.

### 10.6. Kiểm thử PanResponder

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/11.png" width="280" alt="Vuốt phải"/>
      <br>
      <b>Hình 11. Vuốt phải đánh dấu quan trọng</b>
    </td>
    <td align="center">
      <img src="images/12.png" width="280" alt="Vuốt trái"/>
      <br>
      <b>Hình 12. Vuốt trái để xóa</b>
    </td>
  </tr>
</table>

</div>

PanResponder giúp nhận diện hướng vuốt trên thẻ ghi chú để thực hiện các thao tác tương ứng.

### 10.7. Kiểm thử Alert và xóa ghi chú

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/13.png" width="280" alt="Alert xác nhận xóa"/>
      <br>
      <b>Hình 13. Hộp thoại xác nhận xóa</b>
    </td>
    <td align="center">
      <img src="images/14.png" width="280" alt="Xóa thành công"/>
      <br>
      <b>Hình 14. Xóa ghi chú thành công</b>
    </td>
  </tr>
</table>

</div>

Trước khi xóa, ứng dụng yêu cầu người dùng xác nhận nhằm hạn chế thao tác nhầm.

Sau khi xóa, người dùng có thể hoàn tác trong khoảng thời gian thông báo còn hiệu lực.

### 10.8. Kiểm thử AppState và bản nháp

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/15.png" width="280" alt="Tự động lưu bản nháp"/>
      <br>
      <b>Hình 15. Tự động lưu bản nháp</b>
    </td>
    <td align="center">
      <img src="images/16.png" width="280" alt="Khôi phục bản nháp"/>
      <br>
      <b>Hình 16. Khôi phục bản nháp</b>
    </td>
  </tr>
</table>

</div>

Khi người dùng chuyển ứng dụng xuống nền, nội dung đang soạn thảo được lưu lại.

Sau khi đóng và mở lại ứng dụng, hệ thống tự động khôi phục bản nháp để tiếp tục soạn thảo.

### 10.9. Kiểm thử Offline và Profile

<div align="center">

<table>
  <tr>
    <td align="center">
      <img src="images/17.png" width="280" alt="AsyncStorage và Offline"/>
      <br>
      <b>Hình 17. Lưu trữ và hoạt động Offline</b>
    </td>
    <td align="center">
      <img src="images/18.png" width="280" alt="Trang cá nhân"/>
      <br>
      <b>Hình 18. Trang thông tin cá nhân</b>
    </td>
  </tr>
</table>

</div>

Ứng dụng hỗ trợ quản lý ghi chú khi không có kết nối Internet sau khi mã nguồn đã được tải.

Trang Profile thể hiện thông tin sinh viên, thương hiệu cá nhân và phiên bản ứng dụng.

---

## 11. Kết quả kiểm thử

### Bảng tổng hợp

| STT | Nội dung kiểm thử | Kết quả | Minh chứng |
| :---: | :--- | :---: | :---: |
| 01 | Hiển thị giao diện chính | PASS | [Ảnh 01](images/01.png) |
| 02 | Nhập ghi chú mới | PASS | [Ảnh 02](images/02.png) |
| 03 | Thêm ghi chú | PASS | [Ảnh 03](images/03.png) |
| 04 | Cập nhật ghi chú | PASS | [Ảnh 04](images/04.png) |
| 05 | Tìm kiếm ghi chú | PASS | [Ảnh 05](images/05.png) |
| 06 | Lọc danh mục | PASS | [Ảnh 06](images/06.png) |
| 07 | Sao chép nội dung | PASS | [Ảnh 07](images/07.png) |
| 08 | Dán nội dung | PASS | [Ảnh 08](images/08.png) |
| 09 | Hiển thị bàn phím | PASS | [Ảnh 09](images/09.png) |
| 10 | Ẩn bàn phím | PASS | [Ảnh 10](images/10.png) |
| 11 | Vuốt phải | PASS | [Ảnh 11](images/11.png) |
| 12 | Vuốt trái | PASS | [Ảnh 12](images/12.png) |
| 13 | Alert xác nhận xóa | PASS | [Ảnh 13](images/13.png) |
| 14 | Xóa ghi chú | PASS | [Ảnh 14](images/14.png) |
| 15 | Tự động lưu bản nháp | PASS | [Ảnh 15](images/15.png) |
| 16 | Khôi phục bản nháp | PASS | [Ảnh 16](images/16.png) |
| 17 | Lưu trữ và Offline | PASS | [Ảnh 17](images/17.png) |
| 18 | Trang thông tin cá nhân | PASS | [Ảnh 18](images/18.png) |

<div align="center">

![Test Cases](https://img.shields.io/badge/Test_Cases-18-17283E?style=for-the-badge)
![Passed](https://img.shields.io/badge/Passed-18-53794B?style=for-the-badge)
![Progress](https://img.shields.io/badge/Progress-100%25-F5D77E?style=for-the-badge)

</div>

*Kết quả dựa trên quá trình kiểm thử thủ công của sinh viên.*

### Môi trường kiểm thử

- Expo Snack trên trình duyệt máy tính.
- Expo Go trên thiết bị iPhone.
- Kiểm thử thao tác cảm ứng thực tế.
- Kiểm thử chuyển ứng dụng xuống nền.
- Kiểm thử đóng và mở lại ứng dụng.
- Kiểm thử sử dụng khi tắt kết nối Internet.

---

## 12. Những cải tiến trong quá trình phát triển

### Giai đoạn 1 — Xây dựng chức năng cơ bản

- Xây dựng cấu trúc ứng dụng React Native.
- Tạo giao diện quản lý ghi chú.
- Hoàn thiện chức năng thêm, sửa và xóa.
- Tích hợp AsyncStorage.

### Giai đoạn 2 — Tích hợp API

- Tích hợp AppState để theo dõi trạng thái ứng dụng.
- Xây dựng chức năng lưu và khôi phục bản nháp.
- Tích hợp Clipboard.
- Điều khiển bàn phím bằng Keyboard.
- Xử lý thao tác vuốt bằng PanResponder.
- Sử dụng Alert để xác nhận thao tác xóa.

### Giai đoạn 3 — Nâng cấp giao diện

- Phát triển phong cách Modern Editorial.
- Xây dựng hệ thống màu sắc đồng nhất.
- Bổ sung chế độ sáng và tối.
- Thiết kế bố cục Grid và List.
- Thêm thông báo Toast.
- Bổ sung thống kê và sắp xếp ghi chú.
- Cá nhân hóa trang Profile.

### Giai đoạn 4 — Kiểm thử và hoàn thiện

- Kiểm thử chức năng trên Expo Snack.
- Xử lý giới hạn Clipboard trên Web.
- Bổ sung cơ chế tự động lưu bản nháp.
- Kiểm thử các API trên iPhone.
- Kiểm tra khả năng lưu trữ dữ liệu cục bộ.
- Hoàn thiện 18 hình ảnh minh chứng.
- Hoàn thiện tài liệu README.

---

## 13. Ưu điểm và hạn chế

### Ưu điểm

- Giao diện hiện đại, có nhận diện cá nhân.
- Đáp ứng các chức năng quản lý ghi chú theo đề bài.
- Hỗ trợ lưu trữ dữ liệu cục bộ.
- Có khả năng tự động lưu và khôi phục bản nháp.
- Thao tác vuốt trực quan.
- Có cơ chế xác nhận và hoàn tác khi xóa.
- Mã nguồn được chia thành các component riêng biệt.
- Không yêu cầu tài khoản đăng nhập.
- Không cần máy chủ backend để quản lý ghi chú.

### Hạn chế

- Chưa hỗ trợ đồng bộ dữ liệu giữa nhiều thiết bị.
- Chưa hỗ trợ đính kèm hình ảnh và tài liệu.
- Chưa có chức năng sao lưu dữ liệu lên Cloud.
- Clipboard trên Web phụ thuộc vào quyền của trình duyệt.
- Expo Snack có thể cần Internet để tải mã nguồn ban đầu.
- Việc lưu bản nháp khi ứng dụng bị hệ điều hành kết thúc đột ngột phụ thuộc vào thời điểm dữ liệu được ghi xuống bộ nhớ.

---

## 14. Định hướng phát triển

Trong tương lai, Khoi Notes có thể được mở rộng với các chức năng:

- [ ] Đồng bộ dữ liệu bằng Firebase.
- [ ] Đăng nhập và quản lý tài khoản.
- [ ] Sao lưu và khôi phục dữ liệu.
- [ ] Ghi chú bằng hình ảnh.
- [ ] Ghi chú bằng giọng nói.
- [ ] Đặt lịch nhắc nhở.
- [ ] Hỗ trợ Markdown.
- [ ] Xuất ghi chú sang PDF.
- [ ] Khóa ghi chú bằng mật khẩu hoặc sinh trắc học.
- [ ] Đóng gói thành ứng dụng độc lập.

---

## 15. Tài liệu tham khảo

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [Expo Snack](https://snack.expo.dev/)
- [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)
- [React Native AppState](https://reactnative.dev/docs/appstate)
- [Expo Clipboard](https://docs.expo.dev/versions/latest/sdk/clipboard/)
- [React Native Keyboard](https://reactnative.dev/docs/keyboard)
- [React Native PanResponder](https://reactnative.dev/docs/panresponder)
- [React Native Alert](https://reactnative.dev/docs/alert)
- [Shields.io](https://shields.io/)

---

## 16. Tổng kết

Thông qua bài tập OfflineNoteApp, em đã vận dụng các kiến thức về React Native và các API hỗ trợ tương tác với thiết bị để xây dựng một ứng dụng ghi chú cá nhân.

Quá trình thực hiện giúp em hiểu rõ hơn về quản lý trạng thái, lưu trữ dữ liệu cục bộ, vòng đời ứng dụng, xử lý thao tác cảm ứng và tổ chức mã nguồn theo component.

Bên cạnh việc thực hiện các yêu cầu của đề bài, em còn tập trung cải thiện trải nghiệm người dùng, xây dựng giao diện có tính thẩm mỹ và phát triển những chức năng mở rộng phù hợp với nhu cầu ghi chú hằng ngày.

Khoi Notes không chỉ là sản phẩm thực hành của môn học mà còn là một dự án cá nhân, thể hiện quá trình học tập, sáng tạo và phát triển kỹ năng lập trình ứng dụng di động của em.

---

## 17. Tác giả

<div align="center">

### LÊ NGỌC KHÔI

**Student Developer**

`CDCNTT18B16`

*Learning by building. Growing by creating.*

<br>

![React Native](https://img.shields.io/badge/React_Native-17283E?style=flat-square&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F5D77E?style=flat-square&logo=javascript&logoColor=17283E)
![Mobile Development](https://img.shields.io/badge/Mobile_Development-53794B?style=flat-square)

<br>

[![OfflineNoteApp](https://img.shields.io/badge/MY_PROJECT-OFFLINENOTEAPP-17283E?style=for-the-badge&logo=expo)](https://snack.expo.dev/@lengockhoi0601/offlinenoteapp)

---

# khoi.

**MODERN EDITORIAL — VOL. 02**

*Every idea deserves a place.*

*Write it. Remember it.*

© 2026 Lê Ngọc Khôi

Developed for educational purposes.

**THANK YOU FOR VISITING MY PROJECT**

</div>