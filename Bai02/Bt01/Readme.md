# BÀI 02 - BÀI TẬP 01
## THIẾT KẾ GIAO DIỆN REACT NATIVE

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 1. Thông tin sinh viên

| Thông tin | Nội dung |
|---|---|
| Họ và tên | Lê Ngọc Khôi |
| MSSV | CDCNTT18B16 |
| Môn học | React Native |
| Bài thực hành | Bài 02 - Bài tập 01 |
| Tên ứng dụng | MyApp_V2 |

## 2. Giới thiệu ứng dụng

### KHOI.DEV — Personal Workspace

MyApp_V2 là ứng dụng giới thiệu bản thân được xây dựng bằng React Native trên nền tảng Expo.

Giao diện được thiết kế theo phong cách Developer Aesthetic Light Mode, lấy cảm hứng từ GitHub, VS Code và Terminal.

Thiết kế hướng đến sự tối giản, hiện đại và thể hiện dấu ấn cá nhân của sinh viên công nghệ thông tin.

### Link ứng dụng Expo

[![Open in Expo](https://img.shields.io/badge/OPEN_IN_EXPO-000020?style=for-the-badge&logo=expo&logoColor=white)](https://snack.expo.dev/@lengockhoi0601/myapp_v2)

- Expo: https://snack.expo.dev/@lengockhoi0601/myapp_v2
- Mã nguồn: [App.js](./App.js)

## 3. Mục tiêu bài thực hành

- Làm quen với các component trong React Native.
- Sử dụng StyleSheet để định dạng giao diện.
- Thay đổi màu sắc, kích thước và kiểu chữ.
- Sử dụng Flexbox để xây dựng bố cục.
- Xây dựng component có khả năng tái sử dụng.
- Tạo tương tác bằng TouchableOpacity và useState.

## 4. Quá trình thiết kế giao diện

### 4.1. Giao diện ban đầu

Sử dụng View và Text để hiển thị các thông tin cơ bản.

```jsx
<View style={{ padding: 30, paddingTop: 60 }}>
  <Text>khoi.dev</Text>
  <Text>Lê Ngọc Khôi</Text>
  <Text>Student & Future Developer</Text>
  <Text>About me</Text>
  <Text>Tech stack</Text>
  <Text>React Native - JavaScript - Expo</Text>
  <Text>MyApp_V2</Text>
</View>
```

**Hình ảnh kết quả:**

<img src="./images/01-original.png" width="300" alt="Giao diện ban đầu">

### 4.2. Thay đổi màu nền và bố cục View

Sử dụng các thuộc tính flex, backgroundColor, padding và gap để cải thiện bố cục giao diện.

```jsx
<View style={{
  flex: 1,
  backgroundColor: '#F6F8FA',
  padding: 24,
  paddingTop: 60,
  gap: 12
}}>
```

| Thuộc tính | Giá trị | Tác dụng |
|---|---|---|
| flex | 1 | Chiếm không gian màn hình |
| backgroundColor | #F6F8FA | Thay đổi màu nền |
| padding | 24 | Tạo khoảng cách bên trong |
| paddingTop | 60 | Tạo khoảng cách phía trên |
| gap | 12 | Tạo khoảng cách giữa các phần tử |

**Hình ảnh kết quả:**

<img src="./images/02-layout.png" width="300" alt="Thay đổi bố cục">

### 4.3. Thay đổi giao diện Text

Điều chỉnh kích thước, độ đậm, kiểu chữ và màu sắc để tạo điểm nhấn cho thông tin cá nhân.

```jsx
<Text style={{
  fontSize: 22,
  fontWeight: 'bold',
  fontFamily: 'monospace',
  color: '#16834B'
}}>
  khoi.dev
</Text>

<Text style={{
  fontSize: 28,
  fontWeight: 'bold',
  color: '#24292F'
}}>
  Lê Ngọc Khôi
</Text>
```

**Hình ảnh kết quả:**

<img src="./images/03-typography.png" width="300" alt="Thay đổi kiểu chữ">

### 4.4. Hoàn thiện giao diện Developer Aesthetic

Các thành phần chính của giao diện:

- Logo khoi.dev.
- Cửa sổ mã nguồn profile.js.
- Avatar cá nhân NK_.
- Thông tin giới thiệu bản thân.
- Danh sách công nghệ.
- Thẻ dự án MyApp_V2.
- Thanh Terminal cuối trang.

Sử dụng StyleSheet để định dạng các thẻ nội dung:

```jsx
card: {
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#D0D7DE',
  borderRadius: 9,
  padding: 15,
}
```

**Hình ảnh kết quả:**

<img src="./images/04-final.png" width="300" alt="Giao diện hoàn chỉnh">

### 4.5. Xây dựng chức năng tương tác

Sử dụng useState để quản lý trạng thái hiển thị thông tin dự án.

```jsx
const [expanded, setExpanded] = useState(false);
```

Sử dụng TouchableOpacity để xử lý sự kiện nhấn.

```jsx
<TouchableOpacity
  style={styles.card}
  activeOpacity={0.7}
  onPress={() => setExpanded(!expanded)}
>
  <Text>MyApp_V2</Text>
</TouchableOpacity>
```

Khi người dùng nhấn vào thẻ dự án, giao diện sẽ hiển thị thông báo mô phỏng Terminal.

```jsx
{expanded && (
  <View style={styles.terminal}>
    <Text style={styles.terminalText}>
      $ project.open()
    </Text>

    <Text style={styles.terminalText}>
      ✓ MyApp_V2 loaded successfully.
    </Text>
  </View>
)}
```

**Hình ảnh kết quả:**

<img src="./images/05-interaction.png" width="300" alt="Tương tác với dự án">

## 5. Các component được sử dụng

| Component | Chức năng |
|---|---|
| View | Xây dựng bố cục giao diện |
| Text | Hiển thị và định dạng văn bản |
| ScrollView | Cho phép cuộn nội dung |
| TouchableOpacity | Xử lý sự kiện nhấn |
| StatusBar | Điều chỉnh thanh trạng thái |

### Các component tự xây dựng

| Component | Chức năng |
|---|---|
| Header | Hiển thị logo và trạng thái |
| CodeEditor | Mô phỏng trình soạn thảo code |
| Profile | Hiển thị thông tin cá nhân |
| SectionTitle | Tiêu đề có thể tái sử dụng |
| About | Giới thiệu bản thân |
| SkillCard | Hiển thị thẻ công nghệ |
| Skills | Hiển thị danh sách công nghệ |
| Projects | Hiển thị thông tin dự án |
| Footer | Hiển thị Terminal cuối trang |

## 6. Bảng màu thiết kế

| Màu sắc | Mã HEX | Mục đích |
|---|---|---|
| Background | #F6F8FA | Màu nền |
| Surface | #FFFFFF | Màu thẻ nội dung |
| Terminal Green | #16834B | Màu chủ đạo |
| GitHub Blue | #0969DA | Tên dự án |
| Syntax Purple | #8250DF | Tô màu cú pháp |
| Ink Black | #24292F | Văn bản chính |

## 7. So sánh giao diện trước và sau

| Before | After |
|---|---|
| <img src="./images/01-original.png" width="280"> | <img src="./images/04-final.png" width="280"> |
| Giao diện ban đầu | Giao diện Developer Aesthetic |

## 8. Cấu trúc thư mục

```text
React-Native/
└── Bai02/
    └── Bt01/
        ├── App.js
        ├── Readme.md
        └── images/
            ├── 01-original.png
            ├── 02-layout.png
            ├── 03-typography.png
            ├── 04-final.png
            └── 05-interaction.png
```

## 9. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- GitHub

## 10. Kết luận

Qua bài thực hành, em đã tìm hiểu cách xây dựng và tùy chỉnh giao diện bằng các component trong React Native.

Em đã áp dụng StyleSheet, Flexbox, Props và useState để xây dựng ứng dụng giới thiệu bản thân theo phong cách Developer Aesthetic.

Bài thực hành giúp em nâng cao kỹ năng thiết kế giao diện, tổ chức component và xây dựng ứng dụng có tính tương tác.

---

<div align="center">

**KHOI.DEV — Personal Workspace**

Designed & Developed by **Lê Ngọc Khôi**

CDCNTT18B16

`$ keep_learning --everyday`

</div>
