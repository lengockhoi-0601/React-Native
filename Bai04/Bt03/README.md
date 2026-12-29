<div align="center">

# 🎓 KHOI STUDENT

### U N I V E R S I T Y &nbsp; E L I T E &nbsp; · &nbsp; 2.1

**STUDENTAPP — ỨNG DỤNG QUẢN LÝ SINH VIÊN**

*Excellence in Academic Management.*

[![React Native](https://img.shields.io/badge/React_Native-Mobile-142B50?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-Snack-2454C6?style=for-the-badge&logo=expo&logoColor=white)](https://snack.expo.dev/@lengockhoi0601/studentapp)
[![SQLite](https://img.shields.io/badge/SQLite-Local_Database-C6A66B?style=for-the-badge&logo=sqlite&logoColor=142B50)](https://docs.expo.dev/versions/latest/sdk/sqlite/)
![Version](https://img.shields.io/badge/University_Elite-2.1-142B50?style=for-the-badge)

<br>

**LÊ NGỌC KHÔI** · CDCNTT18B16 · CDCNTT18B

Bài 04 — Cơ sở dữ liệu và lưu trữ trên thiết bị di động | BT03

[![Trải nghiệm StudentApp](https://img.shields.io/badge/MỞ_ỨNG_DỤNG-STUDENTAPP-2454C6?style=for-the-badge&logo=expo&logoColor=white)](https://snack.expo.dev/@lengockhoi0601/studentapp)

<img src="images/01.png" alt="Giao diện tổng quan Khoi Student University Elite" width="250">
<img src="images/02.png" alt="Giao diện danh sách sinh viên" width="250">
<img src="images/14.png" alt="Giao diện biểu đồ thống kê học lực" width="250">

</div>

---

## 👋 01. Giới thiệu

**Khoi Student** là ứng dụng quản lý sinh viên được phát triển bằng React Native trên Expo Snack, sử dụng SQLite để lưu trữ dữ liệu cục bộ trên thiết bị di động. Ứng dụng cho phép quản lý lớp học, hồ sơ sinh viên, tìm kiếm, lọc, sắp xếp và theo dõi kết quả học tập một cách trực quan.

Thay vì chỉ xây dựng giao diện CRUD cơ bản, mình lựa chọn phong cách **University Elite** với màu xanh hoàng gia, trắng ngà và vàng champagne nhằm tạo nên trải nghiệm học vụ hiện đại, thanh lịch và mang dấu ấn cá nhân.

| Thông tin bài thực hành | Nội dung |
| :--- | :--- |
| Sinh viên thực hiện | **Lê Ngọc Khôi** |
| Mã số sinh viên | **CDCNTT18B16** |
| Lớp | **CDCNTT18B** |
| Bài thực hành | Bài 04 — BT03: Student Manager |
| Tên bài nộp trên Expo | **StudentApp** |
| Phiên bản | University Elite 2.1 — Final Edition |
| Nền tảng | React Native / Expo |
| Cơ sở dữ liệu | SQLite — `expo-sqlite` |

## 🔗 02. Trải nghiệm ứng dụng

> **Expo Snack:** [https://snack.expo.dev/@lengockhoi0601/studentapp](https://snack.expo.dev/@lengockhoi0601/studentapp)

1. Truy cập đường dẫn StudentApp.
2. Chọn **Android** trong khu vực xem trước, hoặc mở bằng **Expo Go** trên điện thoại Android/iOS khi môi trường tương thích.
3. Chờ ứng dụng khởi tạo SQLite.
4. Trải nghiệm các tab Tổng quan, Sinh viên, Lớp học, Thống kê và Cá nhân.

> **Lưu ý:** Bài thực hành được ưu tiên chạy trên Android/Expo Go. Web Preview có thể không hỗ trợ đầy đủ SQLite do yêu cầu WebAssembly và môi trường trình duyệt. Dữ liệu SQLite được lưu cục bộ trên từng môi trường chạy, không đồng bộ giữa các thiết bị.

## ✨ 03. Tính năng

### Quản lý học vụ

| Chức năng | Mô tả |
| :--- | :--- |
| Tổng quan | Tổng số sinh viên, số lớp, điểm trung bình và thành tích theo lớp |
| Quản lý sinh viên | Thêm, xem chi tiết, sửa, xóa hồ sơ sinh viên |
| Quản lý lớp học | Thêm, sửa, xóa và hiển thị danh sách lớp |
| Tìm kiếm | Theo mã sinh viên hoặc họ tên, hỗ trợ tiếng Việt có dấu và không dấu |
| Lọc | Hiển thị sinh viên theo lớp được chọn |
| Sắp xếp | Họ tên A–Z/Z–A, điểm cao–thấp/thấp–cao hoặc mới nhất |
| Thống kê | Số lượng sinh viên, điểm trung bình từng lớp và phân loại học lực |
| Kiểm tra dữ liệu | Bắt buộc mã, họ tên, lớp và điểm hợp lệ; không cho phép trùng mã |
| Lưu trữ | Dữ liệu sinh viên và lớp học được lưu trong SQLite |

### Điểm nổi bật của University Elite 2.1

- Hồ sơ chi tiết sinh viên dưới dạng bottom sheet.
- Biểu đồ Donut học lực và biểu đồ thanh điểm trung bình theo lớp.
- Hỗ trợ Light Mode, Dark Mode và lưu lựa chọn giao diện trong SQLite.
- Toast thông báo thao tác thành công hoặc thất bại; xác nhận trước khi xóa.
- Kéo xuống để làm mới dữ liệu ở các màn hình quản lý và thống kê.
- Thanh điều hướng nổi, thẻ sinh viên, biểu tượng đồng bộ và giao diện tiếng Việt.
- Xử lý timeout khi khởi tạo hoặc tải dữ liệu, tránh màn hình chờ vô hạn.

## 🎨 04. Thiết kế và minh họa giao diện

### 4.1. Nhận diện University Elite

| Màu sắc | Mã HEX | Vai trò |
| :--- | :---: | :--- |
| ![Royal Navy](https://img.shields.io/badge/Royal_Navy-142B50?style=flat-square) | `#142B50` | Header, thanh điều hướng, thẻ tổng quan |
| ![Royal Blue](https://img.shields.io/badge/Royal_Blue-2454C6?style=flat-square) | `#2454C6` | Nút thao tác, bộ lọc, điểm nhấn |
| ![Champagne](https://img.shields.io/badge/Champagne-C6A66B?style=flat-square) | `#C6A66B` | Viền và chi tiết học thuật |
| ![Ivory](https://img.shields.io/badge/Ivory-F7F5EF?style=flat-square) | `#F7F5EF` | Nền giao diện sáng |
| ![Midnight](https://img.shields.io/badge/Midnight-0D1729?style=flat-square) | `#0D1729` | Nền giao diện tối |

### 4.2. Tổng quan và danh sách sinh viên

<table>
<tr>
<td align="center"><img src="images/01.png" alt="01 - Tổng quan" width="240"><br><b>01 · Tổng quan</b><br>Tối thiểu 3 lớp và 20 sinh viên</td>
<td align="center"><img src="images/02.png" alt="02 - Danh sách sinh viên" width="240"><br><b>02 · Danh sách sinh viên</b><br>Thẻ hồ sơ, điểm và thao tác</td>
<td align="center"><img src="images/18.png" alt="18 - Hồ sơ chi tiết" width="240"><br><b>18 · Hồ sơ chi tiết</b><br>Thông tin và kết quả học tập</td>
</tr>
</table>

### 4.3. Kiểm thử CRUD sinh viên

<table>
<tr>
<td align="center"><img src="images/03.png" alt="03 - Thêm sinh viên" width="240"><br><b>03 · Thêm sinh viên</b></td>
<td align="center"><img src="images/04.png" alt="04 - Cập nhật sinh viên" width="240"><br><b>04 · Cập nhật sinh viên</b></td>
<td align="center"><img src="images/05.png" alt="05 - Xóa sinh viên" width="240"><br><b>05 · Xóa sinh viên</b></td>
</tr>
</table>

### 4.4. Tìm kiếm, lọc và sắp xếp

<table>
<tr>
<td align="center"><img src="images/06.png" alt="06 - Tìm kiếm theo mã" width="240"><br><b>06 · Tìm theo MSSV</b></td>
<td align="center"><img src="images/07.png" alt="07 - Tìm họ tên không dấu" width="240"><br><b>07 · Tìm tên không dấu</b></td>
</tr>
<tr>
<td align="center"><img src="images/08.png" alt="08 - Lọc theo lớp" width="240"><br><b>08 · Lọc theo lớp</b></td>
<td align="center"><img src="images/09.png" alt="09 - Sắp xếp theo điểm" width="240"><br><b>09 · Sắp xếp theo điểm</b></td>
</tr>
</table>

### 4.5. Quản lý lớp học

<table>
<tr>
<td align="center"><img src="images/10.png" alt="10 - Danh sách lớp" width="240"><br><b>10 · Danh sách lớp</b></td>
<td align="center"><img src="images/11.png" alt="11 - Thêm lớp" width="240"><br><b>11 · Thêm lớp</b></td>
</tr>
<tr>
<td align="center"><img src="images/12.png" alt="12 - Sửa lớp" width="240"><br><b>12 · Cập nhật lớp</b></td>
<td align="center"><img src="images/13.png" alt="13 - Xóa lớp" width="240"><br><b>13 · Xóa lớp</b></td>
</tr>
</table>

### 4.6. Kiểm tra dữ liệu đầu vào

<table>
<tr>
<td align="center"><img src="images/15.png" alt="15 - Lỗi trùng mã sinh viên" width="250"><br><b>15 · Không cho phép trùng MSSV</b></td>
<td align="center"><img src="images/16.png" alt="16 - Điểm không hợp lệ" width="250"><br><b>16 · Không cho phép điểm ngoài 0–10</b></td>
</tr>
</table>

### 4.7. Thống kê và trang cá nhân

<table>
<tr>
<td align="center"><img src="images/14.png" alt="14 - Biểu đồ Donut" width="240"><br><b>14 · Phân loại học lực</b></td>
<td align="center"><img src="images/14b.png" alt="14b - Thống kê từng lớp" width="240"><br><b>14b · Kết quả từng lớp</b></td>
<td align="center"><img src="images/20.png" alt="20 - Trang cá nhân Lê Ngọc Khôi" width="240"><br><b>20 · Trang cá nhân</b></td>
</tr>
</table>

## 🗂️ 05. Cấu trúc dự án

```text
React-Native/
└── Bai04/
    └── Bt03/
        ├── App.js
        ├── package.json
        ├── constants/
        │   └── theme.js
        ├── database/
        │   ├── database.js
        │   ├── seedData.js
        │   └── studentTools.js
        ├── components/
        │   ├── UI.js
        │   ├── StudentCard.js
        │   └── ClassCard.js
        ├── screens/
        │   ├── HomeScreen.js
        │   ├── StudentScreen.js
        │   ├── ClassScreen.js
        │   ├── StatisticsScreen.js
        │   └── ProfileScreen.js
        ├── images/
        │   ├── 01.png ... 16.png
        │   ├── 14b.png
        │   ├── 18.png
        │   └── 20.png
        └── Readme.md
```

| Module | Trách nhiệm |
| :--- | :--- |
| `App.js` | Khởi tạo SQLite, điều hướng, quản lý theme, Toast và cập nhật dữ liệu |
| `database/database.js` | Định nghĩa bảng, dữ liệu, CRUD và thống kê bằng SQL |
| `database/seedData.js` | Khởi tạo bộ dữ liệu mẫu |
| `database/studentTools.js` | Tìm kiếm không dấu, sắp xếp tiếng Việt và lưu theme |
| `constants/theme.js` | Màu sắc sáng/tối và phân loại học lực |
| `components/` | Các thành phần giao diện có khả năng tái sử dụng |
| `screens/` | Năm màn hình chính của ứng dụng |
| `images/` | Ảnh minh chứng thực hành |

## 🛠️ 06. Công nghệ và thư viện

| Thư viện | Vai trò |
| :--- | :--- |
| React Native | Xây dựng ứng dụng di động |
| Expo Snack / Expo Go | Soạn thảo và chạy thử ứng dụng |
| `expo-sqlite` | Lưu trữ dữ liệu SQLite trên thiết bị |
| `expo-linear-gradient` | Màu chuyển sắc dashboard và thẻ cá nhân |
| `@expo/vector-icons` | Hệ thống biểu tượng Ionicons |
| `react-native-safe-area-context` | Bố cục an toàn trên màn hình di động |
| `react-native-svg` | Vẽ biểu đồ Donut |

## 🗄️ 07. Thiết kế cơ sở dữ liệu

Hai bảng nghiệp vụ chính có quan hệ **một — nhiều**. Mỗi lớp có thể có nhiều sinh viên; mỗi sinh viên thuộc một lớp học.

```mermaid
erDiagram
    CLASSES ||--o{ STUDENTS : contains
    CLASSES {
        INTEGER id PK
        TEXT name UK
    }
    STUDENTS {
        INTEGER id PK
        INTEGER class_id FK
        TEXT code UK
        TEXT fullname
        TEXT email
        TEXT phone
        REAL score
    }
```

Bảng phụ `app_meta(key, value)` lưu dấu mốc khởi tạo dữ liệu mẫu và lựa chọn giao diện. Bảng này không thay đổi quan hệ giữa hai bảng nghiệp vụ.

### 7.1. Bảng `classes`

| Trường | Kiểu | Ràng buộc |
| :--- | :--- | :--- |
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| name | TEXT | NOT NULL, UNIQUE, COLLATE NOCASE |

### 7.2. Bảng `students`

| Trường | Kiểu | Ràng buộc |
| :--- | :--- | :--- |
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| class_id | INTEGER | NOT NULL, FOREIGN KEY tham chiếu classes(id) |
| code | TEXT | NOT NULL, UNIQUE, COLLATE NOCASE |
| fullname | TEXT | NOT NULL |
| email | TEXT | Không bắt buộc |
| phone | TEXT | Không bắt buộc |
| score | REAL | NOT NULL, CHECK từ 0 đến 10 |

### 7.3. Dữ liệu mẫu

| Lớp | Sinh viên mẫu |
| :--- | ---: |
| CDCNTT18A | 2 |
| CDCNTT18B | 17 |
| CDCNTT18C | 1 |
| **Tổng cộng** | **20** |

Dữ liệu phục vụ kiểm thử; mã DEMO và điểm số mẫu không đại diện cho kết quả học tập thật. Khi công khai dự án, cần sử dụng dữ liệu được phép chia sẻ hoặc ẩn danh thông tin cá nhân.

## 💻 08. Code minh chứng và thay đổi giao diện

Các đoạn dưới đây được trích hoặc rút gọn từ mã nguồn để minh họa từng component và chức năng. Xem các file trong dự án để có nội dung đầy đủ.

<details>
<summary><b>8.1. database/database.js — Khởi tạo SQLite và ràng buộc dữ liệu</b></summary>

```javascript
db = await SQLite.openDatabaseAsync('StudentApp.db');

await db.execAsync(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL,
    code TEXT NOT NULL UNIQUE COLLATE NOCASE,
    fullname TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    score REAL NOT NULL CHECK(score BETWEEN 0 AND 10),
    FOREIGN KEY(class_id)
      REFERENCES classes(id) ON DELETE RESTRICT
  );

  CREATE TABLE IF NOT EXISTS app_meta (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);
```

- `UNIQUE` ngăn mã sinh viên trùng.
- `CHECK` giới hạn điểm hợp lệ ngay tại cơ sở dữ liệu.
- `ON DELETE RESTRICT` ngăn xóa lớp còn sinh viên.
- `app_meta` đánh dấu dữ liệu mẫu đã khởi tạo để không tự nạp lại sau mỗi lần mở ứng dụng.

**Minh chứng giao diện:** [Ảnh 10](images/10.png), [ảnh 15](images/15.png), [ảnh 16](images/16.png).

</details>

<details>
<summary><b>8.2. database/database.js — Truy vấn SQL có tham số và CRUD</b></summary>

```javascript
// Thêm sinh viên
await database.runAsync(
  `INSERT INTO students
   (class_id, code, fullname, email, phone, score)
   VALUES (?, ?, ?, ?, ?, ?)`,
  params
);

// Cập nhật sinh viên
await database.runAsync(
  `UPDATE students SET
    class_id = ?, code = ?, fullname = ?,
    email = ?, phone = ?, score = ?
    WHERE id = ?`,
  [...params, student.id]
);

// Xóa sinh viên
await database.runAsync(
  'DELETE FROM students WHERE id = ?',
  [id]
);
```

Đối với tìm kiếm và lọc, câu lệnh SQL sử dụng các giá trị truyền qua tham số; phần `ORDER BY` chỉ được chọn từ danh sách cố định trong code, không ghép trực tiếp dữ liệu người dùng.

```javascript
const orders = {
  name: 's.fullname COLLATE NOCASE ASC',
  name_desc: 's.fullname COLLATE NOCASE DESC',
  score: 's.score DESC',
  score_asc: 's.score ASC',
  newest: 's.id DESC',
};
const order = orders[sort] || orders.name;
const search = `%${keyword.trim()}%`;

return database.getAllAsync(
  `SELECT s.*, c.name AS class_name
   FROM students s
   JOIN classes c ON s.class_id = c.id
   WHERE (s.code LIKE ? OR s.fullname LIKE ?)
     AND (? IS NULL OR s.class_id = ?)
   ORDER BY ${order}, s.id ASC`,
  [search, search, classId, classId]
);
```

**Minh chứng giao diện:** [Ảnh 03](images/03.png), [04](images/04.png), [05](images/05.png), [06](images/06.png), [08](images/08.png), [09](images/09.png).

</details>

<details>
<summary><b>8.3. database/database.js — Thống kê từng lớp</b></summary>

```sql
SELECT c.*,
       COUNT(s.id) AS student_count,
       COALESCE(AVG(s.score), 0) AS average_score
FROM classes c
LEFT JOIN students s ON c.id = s.class_id
GROUP BY c.id
ORDER BY c.name ASC;
```

Sử dụng `LEFT JOIN` để lớp chưa có sinh viên vẫn xuất hiện; `COUNT` và `AVG` tính số lượng và điểm trung bình trực tiếp trong SQLite.

**Minh chứng:** [Ảnh 10](images/10.png) và [14b](images/14b.png).

</details>

<details>
<summary><b>8.4. constants/theme.js — Hệ thống màu University Elite</b></summary>

```javascript
// Trích các màu chủ đạo từ lightTheme
export const lightTheme = {
  background: '#F7F5EF',
  surface: '#FFFFFF',
  primary: '#2454C6',
  navy: '#142B50',
  secondary: '#C6A66B',
  gold: '#DCC18B',
  gradient: ['#142B50', '#234777'],
  // Các thuộc tính màu khác...
};

// Chọn bảng màu theo chế độ (darkTheme được định nghĩa trong file)
export const getTheme = dark => dark ? darkTheme : lightTheme;
```

Các màn hình sử dụng cùng bảng màu thay vì khai báo lặp lại, giúp giao diện thống nhất và dễ chuyển đổi sáng/tối.

**Minh chứng:** [Ảnh 01](images/01.png), [02](images/02.png), [20](images/20.png).

</details>

<details>
<summary><b>8.5. components/UI.js — Card, Field và Chip dùng chung</b></summary>

```jsx
export function Card({ theme: t, children, style }) {
  return (
    <View style={[{
      backgroundColor: t.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: t.border,
      padding: 16,
      marginBottom: 12,
    }, style]}>
      {children}
    </View>
  );
}
```

```jsx
<Chip
  theme={t}
  title="Tất cả"
  selected={classId === null}
  onPress={() => setClassId(null)}
/>
```

Card tạo bố cục thẻ nhất quán; Chip thay đổi trạng thái màu khi chọn; Field và Sheet được tái sử dụng trong form thêm/sửa.

**Minh chứng:** [Ảnh 02](images/02.png), [08](images/08.png), [16](images/16.png).

</details>

<details>
<summary><b>8.6. components/StudentCard.js và ClassCard.js — Hồ sơ và thẻ lớp</b></summary>

```jsx
const color = gradeColor(student.score, t);

<Progress
  theme={t}
  value={student.score * 10}
  color={color}
/>

<IconButton
  theme={t}
  icon="eye-outline"
  label={'Xem hồ sơ ' + student.fullname}
  onPress={onDetail}
/>
```

Thẻ sinh viên hiển thị thông tin liên hệ, điểm và học lực bằng màu sắc; thẻ lớp hiển thị số lượng sinh viên và điểm trung bình.

**Minh chứng:** [Ảnh 02](images/02.png), [10](images/10.png), [18](images/18.png).

</details>

<details>
<summary><b>8.7. database/studentTools.js — Tìm kiếm tiếng Việt không dấu</b></summary>

```javascript
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .trim()
    .replace(/\s+/g, ' ');
}

const rows = await getStudents('', classId, 'name');
const query = normalizeText(keyword);

const result = rows.filter(s =>
  normalizeText(s.code).includes(query) ||
  normalizeText(s.fullname).includes(query)
);
```

Lọc theo lớp bằng SQL có tham số trước; chuẩn hóa chuỗi và sắp xếp tên bằng `Intl.Collator('vi')` (có phương án thay thế) trong module riêng.

**Minh chứng:** [Ảnh 06](images/06.png), [07](images/07.png), [08](images/08.png), [09](images/09.png).

</details>

<details>
<summary><b>8.8. screens/StudentScreen.js — Quản lý trạng thái và kiểm tra dữ liệu</b></summary>

```javascript
useEffect(() => {
  let active = true;
  setLoading(true);
  setQueryError('');

  searchStudents(keyword, classId, sort)
    .then(data => { if (active) setStudents(data); })
    .catch(e => {
      if (active) {
        setStudents([]);
        setQueryError(e.message);
      }
    })
    .finally(() => { if (active) setLoading(false); });

  return () => { active = false; };
}, [keyword, classId, sort, version, retry]);
```

```jsx
{!!formError && (
  <Text style={{ color: t.danger, marginVertical: 10 }}>
    {formError}
  </Text>
)}
```

Danh sách cập nhật khi từ khóa, lớp, cách sắp xếp hoặc dữ liệu thay đổi. Lỗi nhập liệu từ database được hiển thị ngay trong form.

**Minh chứng:** [Ảnh 07](images/07.png), [08](images/08.png), [15](images/15.png), [16](images/16.png).

</details>

<details>
<summary><b>8.9. screens/HomeScreen.js và StatisticsScreen.js — Dashboard và Donut</b></summary>

```jsx
<RefreshControl
  refreshing={refreshing}
  onRefresh={onRefresh}
  colors={[t.primary]}
  tintColor={t.primary}
/>
```

```javascript
const radius = 51;
const circumference = 2 * Math.PI * radius;
const arcs = grades.map(([label, count, color], i) => {
  const length = total
    ? Number(count) / total * circumference : 0;
  const offset = total
    ? grades.slice(0, i).reduce((n, g) => n + Number(g[1]), 0)
      / total * circumference
    : 0;
  return { label, color, length, offset };
});
```

Dashboard và biểu đồ không sử dụng số liệu hard-code; số lượng và điểm được lấy từ kết quả truy vấn. Các cung tròn tỷ lệ với số sinh viên từng nhóm học lực.

**Minh chứng:** [Ảnh 01](images/01.png), [14](images/14.png), [14b](images/14b.png).

</details>

<details>
<summary><b>8.10. App.js / ProfileScreen.js — Điều hướng, cá nhân hóa và lưu theme</b></summary>

```javascript
const handleNewHandled = useCallback(() => {
  setOpenNew(false);
}, []);

const navigate = useCallback((key, add = false) => {
  setOpenNew(key === 'students' && add === true);
  setTab(key);
}, []);
```

```javascript
// database/studentTools.js
const THEME_KEY = 'university_elite_theme';

export async function writeTheme(dark) {
  const db = await initDatabase();
  await db.runAsync(
    'INSERT OR REPLACE INTO app_meta (key, value) VALUES (?, ?)',
    [THEME_KEY, dark ? 'dark' : 'light']
  );
}
```

Điều hướng 5 tab được quản lý tại App.js; ProfileScreen hiển thị thông tin tác giả và nút chuyển đổi giao diện. Chế độ giao diện được lưu vào SQLite và đọc lại khi khởi tạo ứng dụng.

**Minh chứng giao diện:** [Ảnh 20](images/20.png).

</details>

## 🧪 09. Kiểm thử và đối chiếu yêu cầu đề bài

Dữ liệu kiểm thử sử dụng mã `SVTEST001` với tên Nguyễn Minh Test, điểm ban đầu 8.5, sau cập nhật 9.0; lớp kiểm thử `CDCNTT18D` được đổi thành `CDCNTT18D-TEST` trước khi xóa.

| STT | Yêu cầu / ca kiểm thử | Kết quả mong đợi | Minh chứng |
| :---: | :--- | :--- | :--- |
| 01 | Dữ liệu mẫu | Ít nhất 3 lớp, 20 sinh viên | [01](images/01.png) |
| 02 | Danh sách sinh viên | Hiển thị hồ sơ, lớp, điểm | [02](images/02.png) |
| 03 | Thêm sinh viên | Lưu được SVTEST001 | [03](images/03.png) |
| 04 | Cập nhật sinh viên | Điểm đổi 8.5 → 9.0 | [04](images/04.png) |
| 05 | Xóa sinh viên | Xóa hồ sơ thử nghiệm | [05](images/05.png) |
| 06 | Tìm MSSV | Tìm đúng hồ sơ theo mã | [06](images/06.png) |
| 07 | Tìm họ tên | Tìm được tên không dấu | [07](images/07.png) |
| 08 | Lọc lớp | Chỉ hiển thị sinh viên thuộc lớp chọn | [08](images/08.png) |
| 09 | Sắp xếp | Điểm được sắp xếp giảm dần | [09](images/09.png) |
| 10 | Danh sách lớp | Hiển thị số lượng và điểm TB | [10](images/10.png) |
| 11 | Thêm lớp | Thêm CDCNTT18D | [11](images/11.png) |
| 12 | Sửa lớp | Đổi tên thành CDCNTT18D-TEST | [12](images/12.png) |
| 13 | Xóa lớp | Xóa lớp kiểm thử rỗng | [13](images/13.png) |
| 14 | Thống kê | Hiển thị Donut và điểm TB từng lớp | [14](images/14.png), [14b](images/14b.png) |
| 15 | Trùng MSSV | Từ chối mã sinh viên đã tồn tại | [15](images/15.png) |
| 16 | Điểm không hợp lệ | Từ chối điểm 11 | [16](images/16.png) |
| 17 | Hồ sơ chi tiết | Hiển thị đầy đủ thông tin sinh viên | [18](images/18.png) |
| 18 | Trang cá nhân | Hiển thị Lê Ngọc Khôi và CDCNTT18B16 | [20](images/20.png) |
| 19 | SQL có tham số, khóa ngoại | Không ghép dữ liệu nhập trực tiếp vào SQL; bảo vệ quan hệ lớp–sinh viên | Mục 7, 8 |
| 20 | Lưu trữ sau khởi động lại | Hồ sơ đã lưu vẫn còn sau khi mở lại trên cùng môi trường | Quy trình kiểm thử bên dưới |

### Kiểm thử khả năng lưu trữ SQLite

1. Thêm một hồ sơ thử nghiệm có mã chưa tồn tại và điểm hợp lệ.
2. Ghi nhận thông tin đã lưu.
3. Đóng rồi mở lại ứng dụng trên **cùng thiết bị/môi trường Android**, không xóa dữ liệu ứng dụng.
4. Tìm lại hồ sơ và đối chiếu mã, họ tên, lớp, điểm.
5. Kiểm tra thêm việc lưu Dark Mode nếu bật chế độ tối trước khi khởi động lại.
6. Xóa hồ sơ thử nghiệm sau khi hoàn tất để giữ bộ dữ liệu mẫu.

**Kỳ vọng:** Dữ liệu đã lưu vẫn tồn tại; dữ liệu seed không tự tạo lại. Việc lưu trữ được triển khai bằng tệp `StudentApp.db` và bảng `app_meta`. Kết quả kiểm thử khởi động lại cần được xác nhận trực tiếp trên thiết bị; không có ảnh riêng cho ca kiểm thử này.

## 🏁 10. Kết luận

Qua bài thực hành, mình đã xây dựng một ứng dụng quản lý sinh viên với kiến trúc tách riêng giao diện và module cơ sở dữ liệu, quan hệ một–nhiều, truy vấn SQL có tham số, kiểm tra dữ liệu và các chức năng quản lý học vụ.

Phiên bản **University Elite 2.1** bổ sung tìm kiếm tiếng Việt không dấu, hồ sơ chi tiết, chế độ sáng/tối, Toast và biểu đồ học lực. Mục tiêu của dự án là kết hợp yêu cầu kỹ thuật của bài học với trải nghiệm giao diện có tính cá nhân và dễ sử dụng.

---

<div align="center">

### 🎓 KHOI STUDENT · UNIVERSITY ELITE 2.1

**Designed by Lê Ngọc Khôi**

CDCNTT18B16 · CDCNTT18B · Bài 04 — BT03

[StudentApp on Expo Snack](https://snack.expo.dev/@lengockhoi0601/studentapp)

<sub>2026 · Excellence in Academic Management.</sub>

</div>
