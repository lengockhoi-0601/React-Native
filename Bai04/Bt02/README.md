<div align="center">

# 📓 KHOI NOTEBOOK
### SIGNATURE EDITION · V2.0

**Sổ tay cá nhân — Digital Paper Edition**

*Mỗi ngày, một câu chuyện mới.*

![React Native](https://img.shields.io/badge/React%20Native-405C78?style=for-the-badge&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-283B50?style=for-the-badge&logo=expo&logoColor=white)
![JSON](https://img.shields.io/badge/JSON%20Storage-487050?style=for-the-badge&logo=json&logoColor=white)
![Version](https://img.shields.io/badge/Signature%20Edition-V2.0-927452?style=for-the-badge)

[![Mở ứng dụng](https://img.shields.io/badge/Tr%E1%BA%A3i%20nghi%E1%BB%87m%20NotebookApp-Expo%20Snack-405C78?style=for-the-badge&logo=expo&logoColor=white)](https://snack.expo.dev/@lengockhoi0601/notebookapp)

**Lê Ngọc Khôi · CDCNTT18B16**

Bài 4 — Cơ sở dữ liệu và lưu trữ trên thiết bị di động  
Bài tập 2 — Ứng dụng sổ tay cá nhân (My Notebook)

</div>

---

<div align="center">
  <img src="images/01.png" width="340" alt="Trang chủ Khoi Notebook với 10 ghi chú"><br>
  <sub><b>Hình 01.</b> Trang chủ — danh sách ghi chú, tìm kiếm và bộ lọc danh mục.</sub>
</div>

---

## 01. Thông tin bài thực hành

| Thông tin | Nội dung |
| :--- | :--- |
| Sinh viên | **Lê Ngọc Khôi** |
| Mã số sinh viên | **CDCNTT18B16** |
| Bài thực hành | **Bài 04 · BT02 — My Notebook** |
| Tên ứng dụng nộp bài | **NotebookApp** |
| Tên thiết kế | Khoi Notebook V2.0 — Signature Edition |
| Công nghệ | React Native, Expo, JavaScript, JSON |
| Thư mục nộp bài | `React-Native/Bai04/Bt02` |
| Link Expo Snack | [Mở NotebookApp](https://snack.expo.dev/@lengockhoi0601/notebookapp) |

**Ý tưởng cá nhân:** Thay vì xây dựng một ứng dụng ghi chú đơn giản, em muốn tạo ra một cuốn sổ tay số dành riêng cho mình. Giao diện lấy cảm hứng từ giấy viết, gáy lò xo và màu mực, giúp việc ghi lại bài học, công việc, kế hoạch và những ý tưởng hằng ngày trở nên gần gũi hơn.

## 02. Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách triển khai | Minh chứng |
| :--- | :--- | :---: |
| Thêm, sửa ghi chú | `NoteForm`, `createNote`, `updateNote` | [02](images/02.png), [03](images/03.png) |
| Xóa ghi chú | Chuyển vào thùng rác, hỗ trợ khôi phục/xóa vĩnh viễn | [04](images/04.png) |
| Tìm kiếm ghi chú | `SearchBar`, `searchNotes`, lọc theo từ khóa | [05](images/05.png) |
| Mã, tiêu đề, nội dung, danh mục, ngày cập nhật | Mô hình ghi chú và hiển thị trong `NoteCard` | [01](images/01.png) |
| Danh sách bằng FlatList | `FlatList` trong `App.js` | [01](images/01.png) |
| Lưu tệp `notes.json` | `expo-file-system/legacy` trên Android/iOS; Local Storage trên Web | Mục 06 |
| Đọc khi khởi động | `loadNotes()` gọi từ `initialize()` | Mục 06 |
| Sao lưu và khôi phục | `backupNotes()`, `restoreNotes()` | [08](images/08.png), [10](images/10.png) |
| Thống kê theo danh mục | `Statistics` và dữ liệu danh mục | [07](images/07.png) |
| Xử lý tệp thiếu/dữ liệu sai | Kiểm tra tồn tại, phân tích JSON và kiểm tra cấu trúc | [11](images/11.png), Mục 06 |
| Kiểm thử 10 ghi chú | Sao lưu → xóa toàn bộ → khôi phục | [08](images/08.png) – [10](images/10.png) |

> **Phạm vi kiểm thử:** Hình ảnh trong README được chuẩn bị cho **Expo Snack Web**. Trên Web, dữ liệu JSON được lưu bằng Local Storage thay cho tệp vật lý. Mã nguồn có triển khai lưu tệp JSON bằng `expo-file-system` cho Android/iOS, nhưng chưa có minh chứng kiểm thử trên thiết bị di động.

### Tính năng mở rộng của Signature Edition

- Ghim ghi chú quan trọng; sắp xếp và lọc theo danh mục.
- Chọn màu giấy, điều chỉnh cỡ chữ và bật/tắt đường kẻ.
- Light Mode / Dark Mode; hỗ trợ hiển thị tiếng Việt.
- Sao chép ghi chú, đọc tiếp/thu gọn nội dung.
- Tự động lưu bản nháp và tiếp tục trang viết.
- Thùng rác, khôi phục ghi chú và xóa vĩnh viễn.
- Thống kê số từ, số ký tự, ghi chú hôm nay và biểu đồ danh mục.
- Nhập/xuất JSON dạng văn bản; hỗ trợ đọc dữ liệu phiên bản cũ.

## 03. Cấu trúc mã nguồn

```text
React-Native/
└── Bai04/
    └── Bt02/
        ├── App.js
        ├── components/
        │   ├── Header.js
        │   ├── SearchBar.js
        │   ├── CategoryFilter.js
        │   ├── SortMenu.js
        │   ├── NoteCard.js
        │   ├── NoteForm.js
        │   ├── PaperColorPicker.js
        │   ├── SpiralBinding.js
        │   ├── LinedPaper.js
        │   ├── EmptyState.js
        │   ├── Statistics.js
        │   ├── DataManager.js
        │   ├── TrashScreen.js
        │   ├── Settings.js
        │   └── BottomNavigation.js
        ├── constants/
        │   ├── categories.js
        │   ├── paperColors.js
        │   └── theme.js
        ├── services/
        │   ├── noteStorage.js
        │   └── settingsStorage.js
        ├── utils/
        │   └── helpers.js
        ├── images/
        │   ├── 01.png
        │   ├── 02.png
        │   ├── 03.png
        │   ├── 04.png
        │   ├── 05.png
        │   ├── 06.png
        │   ├── 07.png
        │   ├── 08.png
        │   ├── 09.png
        │   ├── 10.png
        │   └── 11.png
        ├── package.json
        └── Readme.md
```

| Nhóm | Vai trò |
| :--- | :--- |
| `App.js` | Điều phối màn hình, trạng thái, thao tác CRUD và lưu trữ |
| `components/` | Thành phần giao diện, biểu mẫu, danh sách, thống kê và quản lý dữ liệu |
| `constants/` | Danh mục, màu giấy, bộ màu giao diện sáng/tối |
| `services/` | Đọc/ghi dữ liệu, sao lưu, khôi phục, cài đặt và bản nháp |
| `utils/` | Chuẩn hóa, tìm kiếm, định dạng ngày, thống kê và thao tác ghi chú |
| `images/` | 11 ảnh minh chứng của bài thực hành |

## 04. Mô hình dữ liệu

Mỗi ghi chú có đủ năm thuộc tính bắt buộc của đề bài. Phiên bản V2.0 bổ sung các thuộc tính phục vụ trải nghiệm sổ tay và quản lý vòng đời ghi chú.

| Trường dữ liệu | Ý nghĩa |
| :--- | :--- |
| `id` | Mã định danh duy nhất của ghi chú |
| `title` | Tiêu đề |
| `content` | Nội dung |
| `category` | Mã danh mục |
| `updatedAt` | Thời điểm cập nhật gần nhất |
| `createdAt` | Thời điểm tạo |
| `pinned` | Trạng thái ghim |
| `paperColor` | Màu giấy |
| `deletedAt` | Thời điểm chuyển vào thùng rác, hoặc rỗng khi đang sử dụng |

**Ví dụ minh họa cấu trúc `notes.json`** (dữ liệu mẫu, không phải bản xuất thực tế):

```json
{
  "version": 2,
  "updatedAt": "2026-12-29T04:00:00.000Z",
  "notes": [
    {
      "id": "note-demo-001",
      "title": "Hoàn thành NotebookApp V2.0",
      "content": "Hoàn thiện ứng dụng sổ tay và kiểm thử lưu trữ JSON.",
      "category": "study",
      "createdAt": "2026-12-29T03:00:00.000Z",
      "updatedAt": "2026-12-29T04:00:00.000Z",
      "pinned": false,
      "paperColor": "default",
      "deletedAt": null
    }
  ]
}
```

## 05. Thiết kế giao diện, component và mã nguồn minh chứng

Các đoạn code dưới đây được trích từ phiên bản tích hợp, lược bớt phần không liên quan để tập trung vào chức năng và thành phần giao diện.

### 5.1. Digital Paper — giao diện sổ tay cá nhân

**Component:** `Header.js`, `SpiralBinding.js`, `LinedPaper.js`, `NoteCard.js`

Giao diện sử dụng màu giấy kem, xanh mực, đường kẻ và chi tiết gáy lò xo. Header hiển thị lời chào dành riêng cho Khôi, số trang viết và thông tin ghi chú. Bộ theme cho phép các component thay đổi màu theo chế độ sáng hoặc tối.

**Trích `constants/theme.js` — bộ màu chủ đạo:**

```javascript
export const lightTheme = {
  dark: false, isDark: false,
  background: '#EAE5D9', surface: '#FFFCF2',
  surfaceSecondary: '#F1EBDD', text: '#283B50',
  textSecondary: '#586574', primary: '#405C78',
  // Các thuộc tính màu khác được định nghĩa trong file.
};
```

**Trích `App.js` — chuyển theme:**

```javascript
const theme = settings.darkMode ? darkTheme : lightTheme;
```

**Trích `components/Header.js` — gáy và giấy viết:**

```jsx
<SpiralBinding theme={theme} count={9} />
<LinedPaper theme={theme} lines={18} lineHeight={30}
  style={{ margin: 5 }}>
  <Text style={[styles.greeting, { color: theme.primary }]}>
    {getGreeting()}, Khôi!
  </Text>
  <Text style={[styles.title, { color: theme.text }]}>
    Những trang viết{'\n'}của Khôi.
  </Text>
  <Text style={[styles.quote, { color: theme.textSecondary }]}>
    Mỗi ngày, một câu chuyện mới.
  </Text>
  {/* Khu vực thống kê nhanh */}
</LinedPaper>
```

**Trích `App.js` — sử dụng FlatList:**

```jsx
<FlatList
  style={{ flex: 1 }}
  contentContainerStyle={styles.content}
  data={filteredNotes}
  keyExtractor={(item) => item.id}
  extraData={settings}
  ListHeaderComponent={homeHeader()}
  renderItem={({ item, index }) => (
    <NoteCard
      note={item}
      index={index}
      theme={theme}
      darkMode={settings.darkMode}
      fontSize={settings.fontSize}
      showLines={settings.showLines}
      onEdit={!busy && !loadError ? requestForm : undefined}
      onDelete={!busy && !loadError ? handleDelete : undefined}
      onPin={!busy && !loadError ? handlePin : undefined}
      onDuplicate={!busy && !loadError ? handleDuplicate : undefined}
    />
  )}
/>
```

**Xem [Hình 01](images/01.png):** giao diện trang chủ được tạo bởi các component trên.

### 5.2. Thêm và chỉnh sửa ghi chú

**Component:** `NoteForm.js`, `PaperColorPicker.js`, `NoteCard.js`

Biểu mẫu nhập tiêu đề, nội dung và danh mục; hỗ trợ màu giấy và ghim. Khi lưu, ứng dụng kiểm tra tiêu đề, chuẩn hóa tiếng Việt và ghi dữ liệu xuống bộ lưu trữ. Khi chỉnh sửa, mã ghi chú cũ được giữ nguyên, nội dung được cập nhật.

**Trích `components/NoteForm.js` — ô nhập tiêu đề:**

```jsx
<TextInput
  accessibilityLabel="Tiêu đề ghi chú"
  value={values.title}
  onChangeText={(v) => change('title', v)}
  editable={!saving}
  maxLength={MAX_TITLE}
  multiline
  placeholder="Đặt tên cho trang viết..."
  placeholderTextColor={contrast}
  style={[styles.titleInput, inputStyle, {
    borderColor: paper.lineColor
  }]}
/>
```

**Trích `App.js` — tạo mới hoặc cập nhật:**

```javascript
const nextNote = old ? updateNote(old, changes) : createNote(changes);

await commit(
  old
    ? current.map(n => n.id === old.id ? nextNote : n)
    : [nextNote, ...current]
);
```

<table>
  <tr>
    <td align="center" width="50%"><img src="images/02.png" width="320" alt="Thêm ghi chú"><br><sub><b>Hình 02.</b> Thêm ghi chú mới.</sub></td>
    <td align="center" width="50%"><img src="images/03.png" width="320" alt="Chỉnh sửa ghi chú"><br><sub><b>Hình 03.</b> Cập nhật ghi chú.</sub></td>
  </tr>
</table>

### 5.3. Xóa ghi chú và thùng rác

**Component:** `NoteCard.js`, `TrashScreen.js`

Khi xóa, ghi chú được chuyển vào thùng rác thay vì bị mất ngay. Danh sách chính chỉ hiển thị ghi chú đang hoạt động.

**Trích `components/NoteCard.js` — các nút thao tác:**

```jsx
{action('copy-outline', 'Sao chép ghi chú', onDuplicate)}
{action('create-outline', 'Chỉnh sửa ghi chú', onEdit)}
{action('trash-outline', 'Chuyển vào thùng rác', onDelete, theme.danger)}
```

**Trích `App.js` — thao tác lưu sau khi xóa:**

```javascript
await commit(
  notesRef.current.map(n => n.id === note.id ? moveToTrash(n) : n)
);
setNotice('Đã chuyển ghi chú vào thùng rác.');
```

<div align="center">
  <img src="images/04.png" width="340" alt="Ghi chú chuyển vào thùng rác"><br>
  <sub><b>Hình 04.</b> Xóa ghi chú và quản lý ghi chú trong thùng rác.</sub>
</div>

### 5.4. Tìm kiếm, lọc danh mục và sắp xếp

**Component:** `SearchBar.js`, `CategoryFilter.js`, `SortMenu.js`

Tìm kiếm và lọc cập nhật dữ liệu hiển thị ngay khi người dùng thay đổi từ khóa hoặc danh mục. Ghi chú ghim được ưu tiên ở đầu danh sách.

**Trích `App.js`:**

```javascript
const active = useMemo(() => getActiveNotes(notes), [notes]);

const filteredNotes = useMemo(() => {
  const matches = searchNotes(active, keyword).filter(
    n => category === 'all' || n.category === category
  );
  const sorted = sortNotes(matches, settings.sortBy);

  return [
    ...sorted.filter(n => n.pinned),
    ...sorted.filter(n => !n.pinned)
  ];
}, [active, keyword, category, settings.sortBy]);
```

```jsx
<SearchBar theme={theme} value={keyword} onChange={setKeyword} />
<CategoryFilter
  theme={theme}
  notes={active}
  selected={category}
  onSelect={setCategory}
/>
<SortMenu
  theme={theme}
  sortBy={settings.sortBy}
  onChange={handleSortChange}
  total={filteredNotes.length}
/>
```

<table>
  <tr>
    <td align="center" width="50%"><img src="images/05.png" width="320" alt="Tìm kiếm ghi chú"><br><sub><b>Hình 05.</b> Tìm kiếm theo từ khóa.</sub></td>
    <td align="center" width="50%"><img src="images/06.png" width="320" alt="Lọc ghi chú theo danh mục"><br><sub><b>Hình 06.</b> Lọc theo danh mục.</sub></td>
  </tr>
</table>

### 5.5. Thống kê sổ tay

**Component:** `Statistics.js`

Thống kê cung cấp góc nhìn tổng quan gồm tổng số ghi chú, số từ, số ký tự, số ghi chú viết hôm nay, ghi chú ghim, thùng rác và phân bố theo danh mục.

**Trích `App.js` — tính thống kê và truyền dữ liệu:**

```javascript
const stats = useMemo(() => getNoteStatistics(notes), [notes]);
```

```jsx
<Statistics theme={theme} notes={notes} />
```

<div align="center">
  <img src="images/07.png" width="430" alt="Thống kê 10 ghi chú và phân bố danh mục"><br>
  <sub><b>Hình 07.</b> Thống kê 10 ghi chú, biểu đồ và số lượng theo từng danh mục.</sub>
</div>

Theo ảnh minh chứng thống kê: **10 ghi chú, 7/8 danh mục đang sử dụng, 142 từ, 653 ký tự và 0 ghi chú trong thùng rác**.

| Danh mục | Số lượng |
| :--- | ---: |
| Học tập | 2 |
| Công việc | 1 |
| Cá nhân | 3 |
| Ý tưởng | 1 |
| Tài chính | 1 |
| Kế hoạch | 1 |
| Sức khỏe | 1 |
| Khác | 0 |
| **Tổng cộng** | **10** |

## 06. Cơ chế lưu trữ và xử lý dữ liệu

**File:** `services/noteStorage.js`, `services/settingsStorage.js`, `App.js`

| Nền tảng | Phương thức lưu |
| :--- | :--- |
| Snack Web | Local Storage, lưu chuỗi JSON với khóa `khoi_notebook_notes` và `khoi_notebook_backup` |
| Android / iOS | Sử dụng `expo-file-system/legacy` và thư mục tài liệu ứng dụng; tệp chính `notes.json`, tệp sao lưu `notes_backup.json` |

Dữ liệu Web và điện thoại được lưu độc lập. Đây là ứng dụng lưu trữ cục bộ, không đồng bộ đám mây.

### 6.1. Đọc, ghi tệp JSON và xử lý tệp chưa tồn tại

**Trích `services/noteStorage.js`:**

```javascript
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

const NOTES_FILE = 'notes.json';
const BACKUP_FILE = 'notes_backup.json';
const VERSION = 2;
```

```javascript
async function readFile(filename) {
  if (Platform.OS === 'web') {
    const storage = webStorage();
    const current = storage.getItem(KEYS[filename]);
    return current !== null
      ? current
      : storage.getItem('khoi-notebook:' + filename);
  }

  const path = filePath(filename);
  const info = await FileSystem.getInfoAsync(path);

  if (!info.exists) return null;

  return FileSystem.readAsStringAsync(path);
}

async function writeFile(filename, data) {
  const raw = JSON.stringify(data, null, 2);

  if (Platform.OS === 'web') {
    webStorage().setItem(KEYS[filename], raw);
    return;
  }

  await FileSystem.writeAsStringAsync(filePath(filename), raw);
}
```

```javascript
export async function loadNotes() {
  const raw = await readFile(NOTES_FILE);

  if (raw === null) {
    await saveNotes([]);
    return [];
  }

  return extractNotes(parseJSON(raw, NOTES_FILE));
}

export async function saveNotes(notes) {
  const normalized = checkedNotes(notes);

  await writeFile(NOTES_FILE, {
    version: VERSION,
    updatedAt: new Date().toISOString(),
    notes: normalized
  });

  return normalized;
}
```

Nếu tệp chưa tồn tại, ứng dụng khởi tạo danh sách rỗng. Nếu tệp đã tồn tại nhưng dữ liệu sai định dạng, ứng dụng báo lỗi thay vì tự ghi đè bằng một danh sách rỗng.

### 6.2. Đọc dữ liệu khi khởi động

**Trích `App.js`:**

```javascript
useEffect(() => {
  initialize();
}, [initialize]);
```

Trong hàm `initialize` được ổn định bằng `useCallback`, ứng dụng đọc đồng thời các nguồn dữ liệu:

```javascript
const results = await Promise.allSettled([
  loadNotes(),
  loadSettings(),
  loadDraft(),
  getBackupInfo(),
  readLegacyWebNotes(),
]);
```

Khi mỗi tác vụ hoàn tất, trạng thái tương ứng được cập nhật. Nếu không đọc được ghi chú, ứng dụng hiển thị cảnh báo và cho phép thử đọc lại hoặc mở màn hình quản lý dữ liệu để khôi phục.

### 6.3. Sao lưu, xóa và khôi phục

**Component:** `DataManager.js`  
**File xử lý:** `services/noteStorage.js`

```javascript
export async function backupNotes(notes) {
  const normalized = checkedNotes(notes);

  const data = {
    app: 'Khoi Notebook',
    edition: 'Signature Edition',
    ...backupMetadata(normalized, new Date().toISOString()),
    notes: normalized,
  };

  await writeFile(BACKUP_FILE, data);

  return data;
}

export async function clearNotes() {
  // Chỉ xóa dữ liệu chính, không xóa bản sao lưu.
  return saveNotes([]);
}

export async function restoreNotes() {
  const backup = await readBackup();

  if (!backup) {
    throw new Error('Chưa tìm thấy bản sao lưu.');
  }

  return saveNotes(backup.notes);
}
```

Bản sao lưu chứa cả ghi chú đang sử dụng và ghi chú trong thùng rác. Vì vậy, trước bài kiểm thử 10 ghi chú, cần đảm bảo thùng rác rỗng.

### 6.4. Kiểm tra cấu trúc và dữ liệu JSON không hợp lệ

```javascript
function parseJSON(raw, label) {
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error(label + ' không đúng định dạng JSON.');
  }
}
```

```javascript
function checkedNotes(notes) {
  if (!Array.isArray(notes)) {
    throw new Error('Dữ liệu phải là danh sách ghi chú.');
  }

  for (const note of notes) {
    if (!note || typeof note.content !== 'string' ||
        !isValidCategory(note.category) ||
        !isValidDate(note.updatedAt)) {
      throw new Error(
        'Ghi chú thiếu nội dung, danh mục hoặc ngày cập nhật hợp lệ.'
      );
    }
  }

  return normalizeNotes(notes);
}
```

Ứng dụng kiểm tra cú pháp, cấu trúc, danh mục và ngày cập nhật trước khi lưu dữ liệu nhập. Thao tác gộp dữ liệu sử dụng mã ghi chú để đối chiếu, hạn chế trùng lặp.

## 07. Kiểm thử theo yêu cầu bài thực hành

### 7.1. Quy trình sao lưu → xóa → khôi phục 10 ghi chú

Thực hiện lần lượt trên cùng một phiên ứng dụng, với 10 ghi chú đang sử dụng và không có ghi chú trong thùng rác.

<table>
  <tr>
    <td align="center" width="33%"><img src="images/08.png" width="260" alt="Sao lưu 10 ghi chú"><br><sub><b>Hình 08.</b> Sao lưu.</sub></td>
    <td align="center" width="33%"><img src="images/09.png" width="260" alt="Xóa dữ liệu, bản sao lưu vẫn còn"><br><sub><b>Hình 09.</b> Xóa toàn bộ dữ liệu.</sub></td>
    <td align="center" width="33%"><img src="images/10.png" width="260" alt="Khôi phục 10 ghi chú"><br><sub><b>Hình 10.</b> Khôi phục dữ liệu.</sub></td>
  </tr>
</table>

| Bước | Thao tác | Ghi chú đang sử dụng | Đã sao lưu | Minh chứng |
| :---: | :--- | ---: | ---: | :---: |
| 1 | Sao lưu sổ tay | 10 | 10 | Hình 08 |
| 2 | Xóa toàn bộ dữ liệu | 0 | 10 | Hình 09 |
| 3 | Khôi phục bản sao lưu | 10 | 10 | Hình 10 |

Bảng trên là các giá trị dùng để đối chiếu ảnh kiểm thử. Sau bước 3, cần kiểm tra nội dung và danh mục của các ghi chú đã khôi phục.

> Không thực hiện sao lưu mới trong lúc dữ liệu chính đang trống, vì thao tác này sẽ thay thế bản sao lưu trước đó.

### 7.2. Kiểm thử nhập dữ liệu không hợp lệ

Nhập một chuỗi JSON thiếu dấu đóng và thực hiện **Gộp dữ liệu**. Ứng dụng từ chối dữ liệu sai cú pháp, hiển thị thông báo **“Dữ liệu nhập không đúng định dạng JSON.”**

<div align="center">
  <img src="images/11.png" width="430" alt="Thông báo từ chối JSON không hợp lệ"><br>
  <sub><b>Hình 11.</b> Kiểm tra và xử lý lỗi JSON trong giao diện quản lý dữ liệu.</sub>
</div>

Yêu cầu kiểm tra sau khi đóng cửa sổ lỗi: dữ liệu hợp lệ trước đó không bị thay thế; 10 ghi chú vẫn còn. Kiểm thử này minh chứng việc xử lý dữ liệu nhập sai trên Web; trường hợp tệp lưu trữ không tồn tại hoặc bị hỏng được xử lý trong mã nguồn ở Mục 06.

## 08. Hướng dẫn trải nghiệm ứng dụng

1. Mở [NotebookApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/notebookapp).
2. Chọn chế độ xem Web để trải nghiệm ứng dụng.
3. Nhấn nút `+` để tạo ghi chú, chọn danh mục và nhấn lưu.
4. Thử tìm kiếm, chỉnh sửa, lọc, xem thống kê.
5. Vào màn hình Dữ liệu để thực hiện sao lưu và khôi phục.

Các thư viện chính gồm React Native, `expo-file-system`, `@expo/vector-icons` và `react-native-safe-area-context`. Khi mở bằng Expo Go, sử dụng các phiên bản thư viện tương thích với SDK của dự án và hỗ trợ API `expo-file-system/legacy`.

## 09. Kết luận

Qua bài thực hành này, em đã xây dựng một ứng dụng sổ tay cá nhân theo kiến trúc component, quản lý trạng thái React Hooks, tổ chức dữ liệu JSON, triển khai cơ chế đọc/ghi, sao lưu và phục hồi dữ liệu. Signature Edition còn thể hiện dấu ấn cá nhân qua giao diện Digital Paper, màu giấy, bản nháp và cài đặt linh hoạt.

Hướng phát triển tiếp theo là kiểm thử đầy đủ trên thiết bị Android/iOS và cải thiện trải nghiệm quản lý bản sao lưu trên thiết bị thực.

---

<div align="center">

**KHOI NOTEBOOK · SIGNATURE EDITION**

*Designed by Lê Ngọc Khôi — CDCNTT18B16*

**NotebookApp · React Native · Bài 04 / BT02**

[Trải nghiệm ứng dụng trên Expo](https://snack.expo.dev/@lengockhoi0601/notebookapp)

</div>
