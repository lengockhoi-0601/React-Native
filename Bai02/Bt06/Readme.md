<div align="center">

# 🎓 ScheduleApp

### ACADEMIC ELITE · PERSONAL TIMETABLE

**ỨNG DỤNG QUẢN LÝ THỜI KHÓA BIỂU CÁ NHÂN**

![Academic Elite](https://img.shields.io/badge/ACADEMIC_ELITE-4.0-142B65?style=for-the-badge)
![React Native](https://img.shields.io/badge/REACT_NATIVE-2345A6?style=for-the-badge&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/EXPO-C7A66A?style=for-the-badge&logo=expo&logoColor=142B65)

**LÊ NGỌC KHÔI · CDCNTT18B16**

*Chủ động thời gian, kiến tạo tương lai.*

Bài 2 — Xây dựng giao diện ứng dụng với React Native  
Bài tập 6 — Ứng dụng quản lý thời khóa biểu cá nhân

<a href="https://snack.expo.dev/@lengockhoi0601/scheduleapp">
  <img src="https://img.shields.io/badge/OPEN_SCHEDULEAPP-EXPO_SNACK-142B65?style=for-the-badge&logo=expo&logoColor=white&labelColor=2345A6" alt="Mở ScheduleApp trên Expo Snack">
</a>

[Tổng quan](#tong-quan) · [Yêu cầu đề bài](#yeu-cau) · [Thiết kế](#thiet-ke) · [Component & mã nguồn](#components) · [Kiểm thử](#kiem-thu) · [Cách chạy](#cach-chay)

</div>

---

<p align="center">
  <a href="images/01_TrangChu.png"><img src="images/01_TrangChu.png" alt="Giao diện ScheduleApp Academic Elite" width="100%"></a>
  <br>
  <sub><b>Ảnh 01.</b> Dashboard lịch học — Header, 7 ngày, danh sách môn, buổi học tiếp theo và biểu đồ.</sub>
</p>

| Môn trong lịch mẫu | Buổi học / tuần | Thời lượng / tuần | Ngày nghỉ / tuần |
| :---: | :---: | :---: | :---: |
| **08** | **10** | **24h15** | **02** |

<a id="tong-quan"></a>
## 01. Tổng quan dự án

ScheduleApp là ứng dụng được xây dựng bằng **React Native và Expo**, giúp sinh viên theo dõi lịch học theo ngày, tra cứu môn học và chủ động sắp xếp thời gian. Giao diện mang dấu ấn cá nhân của Lê Ngọc Khôi theo phong cách **Academic Elite**, kết hợp xanh hoàng gia, vàng champagne và nền sáng cùng bố cục dashboard hiện đại.

### Thông tin sinh viên

| Thông tin | Nội dung |
| :--- | :--- |
| **Họ và tên** | Lê Ngọc Khôi |
| **Mã sinh viên** | CDCNTT18B16 |
| **Chuyên ngành** | Công nghệ thông tin |
| **Bài thực hành** | Bài 2 · Bt06 |
| **Tên ứng dụng** | ScheduleApp |
| **Phong cách** | Academic Elite 4.0 |
| **Nền tảng** | React Native · Expo Snack Web |
| **Link ứng dụng** | [ScheduleApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/scheduleapp) |

> **Lưu ý:** Danh mục 38 môn được xây dựng từ bảng chương trình đào tạo đã cung cấp. Thời khóa biểu 10 buổi/tuần, tên giảng viên, phòng học và giờ học là dữ liệu minh họa phục vụ bài thực hành, không phải thời khóa biểu chính thức của nhà trường.

<a id="yeu-cau"></a>
## 02. Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách thực hiện | Minh chứng |
| :--- | :--- | :--- |
| Header chứa tên ứng dụng và tên sinh viên | Header đọc thông tin từ hằng số STUDENT | [Ảnh 01](images/01_TrangChu.png) |
| Hiển thị 7 ngày theo hàng ngang | WeekSelector render 7 ngày, Thứ Hai đến Chủ nhật | [Ảnh 01](images/01_TrangChu.png) |
| Có ít nhất 5 lịch học | 10 buổi/tuần, thuộc 8 môn; riêng T2–T4 có 6 buổi | [Ảnh 02](images/02_LichHocThuHai.png), [03](images/03_LichHocThuBa.png), [04](images/04_LichHocThuTu.png) |
| Hiển thị tên môn, phòng, giờ, giảng viên | ScheduleCard trình bày đầy đủ thông tin từng buổi | [Ảnh 02–06](#lich-hoc) |
| Dùng màu sắc phân biệt môn học | Mỗi môn có màu, màu nền nhạt và biểu tượng riêng | [Ảnh 02–06](#lich-hoc) |
| Nhấn chọn ngày, cập nhật danh sách | useState, callback và getSchedulesByDay | [Ảnh 02](images/02_LichHocThuHai.png), [03](images/03_LichHocThuBa.png) |
| Thông báo ngày không có lịch | Render EmptyState nếu danh sách rỗng | [Ảnh 07](images/07_EmptyState.png) |
| Link Expo, code và hình ảnh component | Liên kết ở đầu README, chi tiết bên dưới | [Phần component](#components) |

<a id="thiet-ke"></a>
## 03. Thiết kế giao diện — Academic Elite

### Hệ màu chủ đạo

| Vai trò | Màu sắc | Sử dụng |
| :--- | :---: | :--- |
| Navy | ![Navy](https://img.shields.io/badge/142B65-142B65?style=flat-square) | Tiêu đề, hồ sơ, tab/ngày được chọn |
| Royal Blue | ![Royal Blue](https://img.shields.io/badge/2345A6-2345A6?style=flat-square) | Nút tương tác, biểu đồ, tiến độ |
| Champagne Gold | ![Champagne Gold](https://img.shields.io/badge/C7A66A-C7A66A?style=flat-square) | Điểm nhấn, ngày có lịch, thẻ buổi học tiếp theo |
| Soft Background | ![Soft Background](https://img.shields.io/badge/F5F7FC-F5F7FC?style=flat-square&labelColor=52637B) | Nền ứng dụng |
| White | ![White](https://img.shields.io/badge/FFFFFF-FFFFFF?style=flat-square&labelColor=52637B) | Thẻ nội dung |

**Bố cục:** Header cố định, lịch tuần nằm đầu màn hình; trên Web rộng từ 850 px, danh sách lịch học nằm bên trái, thẻ buổi học tiếp theo và biểu đồ nằm bên phải. Thanh điều hướng chuyển xuống dưới khi vùng hiển thị hẹp.

**Đoạn code bố cục thích ứng** — `screens/ScheduleScreen.js`:

```jsx
const { width } = useWindowDimensions();
const wide = width >= 850;

// StyleSheet của dashboard
wide: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
mainWide: { flex: 1.55 },
sideWide: { flex: 1 },
```

### Công nghệ

| Công nghệ | Vai trò |
| :--- | :--- |
| JavaScript / JSX | Viết logic và component giao diện |
| React Native | View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated |
| Expo Snack | Chạy và chia sẻ ứng dụng |
| @expo/vector-icons | Icon Ionicons |
| react-native-safe-area-context | Bố cục vùng hiển thị an toàn |
| React Hooks | useState, useEffect, useRef, useMemo |

### Cấu trúc mã nguồn

```text
Bt06/
├── App.js
├── components/
│   ├── AcademicBackground.js
│   ├── EliteCard.js
│   ├── Header.js
│   ├── BottomNavigation.js
│   ├── WeekSelector.js
│   ├── ScheduleList.js
│   ├── ScheduleCard.js
│   ├── EmptyState.js
│   ├── StudentOverview.js
│   ├── NextClass.js
│   ├── WeeklyChart.js
│   ├── SemesterSelector.js
│   ├── SubjectCard.js
│   └── Footer.js
├── screens/
│   ├── HomeScreen.js
│   ├── ScheduleScreen.js
│   ├── CurriculumScreen.js
│   └── ProfileScreen.js
├── constants/
│   └── theme.js
├── data/
│   ├── curriculumData.js
│   └── scheduleData.js
├── utils/
│   └── dateUtils.js
├── images/
│   └── 17 ảnh minh chứng giao diện
└── Readme.md
```

<a id="components"></a>
## 04. Component, mã nguồn và hình ảnh minh chứng

Các đoạn JSX/JavaScript dưới đây được trích từ mã nguồn ScheduleApp; một số đoạn được lược bớt để tập trung vào phần xử lý hoặc giao diện chính. Mã nguồn đầy đủ nằm trong các file tương ứng.

### 4.1. Nền giao diện và thẻ dùng chung

**File:** `constants/theme.js`, `components/AcademicBackground.js`, `components/EliteCard.js`.

Sử dụng hệ màu tập trung, viền bo góc 18 px và bóng đổ nhẹ giúp các nhóm nội dung đồng nhất. EliteCard nhận children, style và contentStyle để tái sử dụng ở các màn hình.

```jsx
// AcademicBackground.js
return <View style={styles.root}><View style={styles.accent}/>{children}</View>;

// EliteCard.js
return <View style={[styles.card,style]}><View style={[styles.content,contentStyle]}>{children}</View>;
```

*Kết quả:* Nền sáng, đường nhấn vàng và hệ thống thẻ trắng thống nhất trên [Ảnh 01](images/01_TrangChu.png).

### 4.2. Header và thanh điều hướng

**File:** `components/Header.js`, `components/BottomNavigation.js`, `App.js`.

Header hiển thị ScheduleApp, Lê Ngọc Khôi, phong cách Academic Elite và ngày hiện tại. Bốn tab được tạo từ mảng TABS, sử dụng màu navy cho tab đang chọn.

```jsx
// Header.js
<View style={s.info}>
  <Text style={s.title}>{STUDENT.appName}</Text>
  <Text style={s.subtitle}>{STUDENT.name} · {STUDENT.edition}</Text>
</View>
```

```jsx
// BottomNavigation.js
export const TABS = [
  { id: 'home', label: 'Tổng quan', icon: 'home-outline' },
  { id: 'schedule', label: 'Lịch học', icon: 'calendar-outline' },
  { id: 'curriculum', label: 'Môn học', icon: 'library-outline' },
  { id: 'profile', label: 'Cá nhân', icon: 'person-circle-outline' },
];
```

```jsx
// BottomNavigation.js — thuộc tính tương tác
onPress={() => onChange(item.id)}
style={[s.tab, desktop && s.desktopTab, selected && s.active]}
```

Trong App, trạng thái `tab` được khởi tạo bằng `'schedule'` và truyền `setTab` xuống BottomNavigation. Khi bấm một tab, màn hình tương ứng được render. Kết quả: [Ảnh 01](images/01_TrangChu.png), [Ảnh 10](images/10_TongQuan.png), [Ảnh 13](images/13_DanhMucMonHoc.png), [Ảnh 17](images/17_HoSoCaNhan.png).

### 4.3. Thanh chọn 7 ngày trong tuần — WeekSelector

**File:** `components/WeekSelector.js`, `utils/dateUtils.js`.

Hàm getCurrentWeek dựng đúng 7 ngày kể từ thứ Hai. Tuần được điều chỉnh theo offset, còn ngày đang chọn nhận style active.

```javascript
// dateUtils.js
export function getCurrentWeek(now=new Date(), offset=0) {
  const monday=new Date(now);
  monday.setDate(monday.getDate()-(monday.getDay()+6)%7+offset*7);
  monday.setHours(0,0,0,0);
  return Array.from({length:7},(_,i)=>{
    const fullDate=new Date(monday); fullDate.setDate(monday.getDate()+i);
    return {id:fullDate.getDay(),date:fullDate.getDate(),fullDate,
      isToday:fullDate.toDateString()===now.toDateString()};
  });
}
```

```jsx
// WeekSelector.js — trích thuộc tính của mỗi ô ngày
onPress={() => onSelectDay(item.id)}
style={[s.day, item.isToday && s.current, active && s.active]}
```

```jsx
// WeekSelector.js — StyleSheet
week: { flexDirection: 'row', gap: 4 },
```

Chấm vàng biểu thị ngày có lịch, chấm xám biểu thị ngày nghỉ. Bố cục flexDirection: 'row' đảm bảo 7 ngày hiển thị theo hàng ngang. Xem [Ảnh 01](images/01_TrangChu.png).

<a id="lich-hoc"></a>
### 4.4. Chọn ngày và cập nhật danh sách lịch học

**File:** `App.js`, `data/scheduleData.js`, `components/ScheduleList.js`.

Khi chọn ngày trên thanh lịch, callback onSelectDay cập nhật selectedDay. Ứng dụng lọc lịch theo ngày, sắp xếp theo giờ bắt đầu rồi render các thẻ ScheduleCard. Không phải tải lại trang.

```jsx
// App.js
const [selectedDay, setSelectedDay] = useState(() => new Date().getDay());
const [offset, setOffset] = useState(0);

// Dữ liệu theo ngày được chọn
const week = getCurrentWeek(now, offset);
const selectedDate = week.find(item => item.id === selectedDay).fullDate;
const schedules = getSchedulesByDay(selectedDay);
```

```javascript
// scheduleData.js
export function getSchedulesByDay(day) {
  return SCHEDULES.filter(item => item.day===day).sort((a,b)=>a.startTime.localeCompare(b.startTime));
}
```

```jsx
// ScheduleList.js
{schedules.map(item => (
  <ScheduleCard
    key={item.id}
    item={item}
    selectedDate={selectedDate}
    now={now}
  />
))}
```

### 4.5. Thẻ thông tin môn học — ScheduleCard

**File:** `components/ScheduleCard.js`, `components/ScheduleList.js`, `data/scheduleData.js`, `utils/dateUtils.js`.

Mỗi thẻ chứa tên và mã môn, công nghệ liên quan, loại buổi học, trạng thái, thời gian, phòng học và giảng viên. Màu nhận diện được truyền từ dữ liệu, không gán giống nhau cho mọi môn.

```jsx
// ScheduleCard.js — tiêu đề và màu môn
<EliteCard
  style={[s.card, { borderLeftColor: item.color }]}
  contentStyle={s.content}
>
  {/* Nội dung thẻ */}
</EliteCard>
```

```jsx
<Text style={[s.code, { color: item.color }]}>{item.code}</Text>
<Text style={s.title}>{item.subject}</Text>
{item.technology && <Text style={s.technology}>{item.technology}</Text>}
```

```jsx
// Thời gian và phòng học
<Info
  icon="time-outline"
  label={formatDuration(getDuration(item))}
  value={`${item.startTime} – ${item.endTime}`}
  color={item.color}
/>
<Info icon="location-outline" label="Phòng học" value={item.room} color={item.color} />

// Giảng viên
<Text style={s.teacherLabel}>Giảng viên</Text>
<Text style={s.teacherName}>{item.teacher}</Text>
```

```javascript
// dateUtils.js — trạng thái dựa trên giờ hiện tại
export function getClassStatus(item,date,now=new Date()) {
  if(now>=getClassDate(date,item.endTime)) return {label:'Đã kết thúc',color:'#52637B',background:'#EDF2FA',icon:'checkmark-done-outline'};
  if(now>=getClassDate(date,item.startTime)) return {label:'Đang diễn ra',color:'#137158',background:'#E6F5EF',icon:'radio-button-on-outline'};
  return {label:'Sắp diễn ra',color:'#805811',background:'#FBF3E2',icon:'time-outline'};
}
```

Danh sách còn tính tổng thời lượng và số buổi đã kết thúc để hiển thị thanh tiến độ. Trạng thái được xác định từ thời gian; không phải trạng thái điểm danh.

#### Kết quả giao diện từng ngày

<p align="center">
  <a href="images/02_LichHocThuHai.png"><img src="images/02_LichHocThuHai.png" alt="Lịch học thứ Hai" width="72%"></a>
  <br>
  <sub><b>Ảnh 02.</b> Thứ Hai — Lập trình thiết bị di động và phát triển web hướng máy chủ.</sub>
</p>

<table>
  <tr>
    <th width="50%">Ảnh 03 · Thứ Ba</th>
    <th width="50%">Ảnh 04 · Thứ Tư</th>
  </tr>
  <tr>
    <td><a href="images/03_LichHocThuBa.png"><img src="images/03_LichHocThuBa.png" alt="Lịch học thứ Ba" width="100%"></a></td>
    <td><a href="images/04_LichHocThuTu.png"><img src="images/04_LichHocThuTu.png" alt="Lịch học thứ Tư" width="100%"></a></td>
  </tr>
  <tr>
    <td>Windows Server · Thiết bị văn phòng</td>
    <td>Windows C# · React và Redux</td>
  </tr>
  <tr>
    <th>Ảnh 05 · Thứ Năm</th>
    <th>Ảnh 06 · Thứ Sáu</th>
  </tr>
  <tr>
    <td><a href="images/05_LichHocThuNam.png"><img src="images/05_LichHocThuNam.png" alt="Lịch học thứ Năm" width="100%"></a></td>
    <td><a href="images/06_LichHocThuSau.png"><img src="images/06_LichHocThuSau.png" alt="Lịch học thứ Sáu" width="100%"></a></td>
  </tr>
  <tr>
    <td>SQL Server · Photoshop</td>
    <td>NodeJS, Express, MongoDB · React Native</td>
  </tr>
</table>

> Chọn ba ngày T2, T3 và T4 đã cung cấp 6 lịch học khác nhau; toàn bộ tuần có 10 buổi, đáp ứng yêu cầu ít nhất 5 lịch học.

### 4.6. Trạng thái ngày nghỉ — EmptyState

**File:** `components/EmptyState.js`, `components/ScheduleList.js`.

Nếu ngày được chọn không có buổi học, danh sách chuyển sang thông báo cá nhân hóa. Đây là cách sử dụng conditional rendering trong React Native.

```jsx
// ScheduleList.js — nhánh kiểm tra danh sách trống
{schedules.length === 0 ? (
  <EmptyState onToday={today ? undefined : onToday} />
) : (
  <>
    {/* Hiển thị thống kê và danh sách ScheduleCard */}
  </>
)}
```

```jsx
// EmptyState.js
<Text style={s.title}>Không có lịch học</Text>
<Text style={s.subtitle}>{STUDENT.firstName} ơi, ngày được chọn không có buổi học trong lịch mẫu. Bạn có thể nghỉ ngơi, ôn tập hoặc chuẩn bị bài cho ngày tiếp theo.</Text>
```

<p align="center">
  <a href="images/07_EmptyState.png"><img src="images/07_EmptyState.png" alt="Chủ nhật không có lịch học" width="85%"></a>
  <br><sub><b>Ảnh 07.</b> Ngày Chủ nhật — không có lịch học.</sub>
</p>

### 4.7. Chuyển tuần và trở về hôm nay

**File:** `App.js`, `components/WeekSelector.js`.

Offset lưu độ lệch so với tuần hiện tại; nhấn mũi tên trái giảm offset, nhấn mũi tên phải tăng offset. Nút Hôm nay đưa offset về 0 và chọn ngày hiện tại.

```jsx
// App.js
const onToday = () => {
  setOffset(0);
  setSelectedDay(now.getDay());
};

// Thuộc tính truyền vào ScheduleScreen
onShiftWeek={step => setOffset(v => v + step)}
```

<table>
  <tr>
    <th width="50%">Ảnh 08 · Tuần trước</th>
    <th width="50%">Ảnh 09 · Tuần sau</th>
  </tr>
  <tr>
    <td><a href="images/08_TuanTruoc.png"><img src="images/08_TuanTruoc.png" alt="Chuyển sang tuần trước" width="100%"></a></td>
    <td><a href="images/09_TuanSau.png"><img src="images/09_TuanSau.png" alt="Chuyển sang tuần sau" width="100%"></a></td>
  </tr>
</table>

*Lịch mẫu lặp lại hằng tuần; chuyển tuần thay đổi ngày tháng và trạng thái theo thời gian, không tự tạo dữ liệu lịch chính thức.*

### 4.8. Tổng quan học tập — StudentOverview / HomeScreen

**File:** `components/StudentOverview.js`, `screens/HomeScreen.js`, `data/scheduleData.js`.

Màn hình tổng quan cá nhân hóa lời chào, hồ sơ sinh viên, 4 chỉ số học tập và thống kê môn theo học kỳ. Dữ liệu được tính từ SCHEDULES thay vì nhập cứng các con số.

```javascript
// scheduleData.js
export function getStatistics() {
  return {
    subjects: new Set(SCHEDULES.map(item=>item.code)).size,
    lessons: SCHEDULES.length,
    freeDays: 7-new Set(SCHEDULES.map(item=>item.day)).size,
    totalMinutes: SCHEDULES.reduce((sum,item)=>sum+getDuration(item),0),
  };
}
```

```jsx
// StudentOverview.js — thẻ thống kê tái sử dụng
<Text style={s.value}>{value}</Text><Text style={s.statLabel}>{label}</Text>
```

<p align="center">
  <a href="images/10_TongQuan.png"><img src="images/10_TongQuan.png" alt="Tổng quan sinh viên và thống kê học tập" width="100%"></a>
  <br><sub><b>Ảnh 10.</b> Dashboard Tổng quan — hồ sơ sinh viên, chỉ số học tập và chương trình đào tạo.</sub>
</p>

### 4.9. Buổi học tiếp theo — NextClass

**File:** `components/NextClass.js`, `utils/dateUtils.js`, `App.js`.

Ứng dụng tìm buổi học gần nhất chưa bắt đầu, tính thời gian còn lại và cho phép mở đúng ngày có buổi học. Đồng hồ được cập nhật mỗi 15 giây.

```javascript
// dateUtils.js
export function getNextClass(now=new Date()) {
  for(let offset=0;offset<=7;offset++){
    const fullDate=new Date(now); fullDate.setDate(now.getDate()+offset);
    for(const item of getSchedulesByDay(fullDate.getDay())){
      const startDate=getClassDate(fullDate,item.startTime);
      if(startDate>now) return {...item,fullDate,startDate,
        dayName:WEEKDAYS.find(d=>d.id===fullDate.getDay()).name,
        minutesLeft:Math.ceil((startDate-now)/60000)};
    }
  }
  return null;
}
```

```jsx
// NextClass.js — hiển thị đếm ngược
<Text style={s.count}>{formatCountdown(next.minutesLeft)}</Text>
// Thuộc tính của nút Xem lịch buổi học
onPress={()=>onOpen(next.day,next.fullDate)}
```

<p align="center">
  <a href="images/11_NextClass.png"><img src="images/11_NextClass.png" alt="Buổi học tiếp theo và đếm ngược" width="65%"></a>
  <br><sub><b>Ảnh 11.</b> Buổi học tiếp theo, thời gian còn lại, phòng học và truy cập nhanh.</sub>
</p>

### 4.10. Biểu đồ nhịp độ học tập — WeeklyChart

**File:** `components/WeeklyChart.js`, `data/scheduleData.js`.

Biểu đồ gồm 7 cột tính từ tổng số phút học của từng ngày; ngày đang chọn hiển thị màu vàng. Nhấn vào một cột sẽ xem lịch của ngày đó.

```javascript
// scheduleData.js
export const getDailyMinutes = day => getSchedulesByDay(day).reduce((sum,item)=>sum+getDuration(item),0);
export const getWeeklyChart = () => WEEKDAYS.map(day=>({...day,minutes:getDailyMinutes(day.id),lessons:getSchedulesByDay(day.id).length}));
```

```jsx
// WeeklyChart.js — chiều cao và màu cột
<View style={s.track}><View style={[s.bar,{height:Math.round(item.minutes/max*88),backgroundColor:active?COLORS.gold:COLORS.primary}]}/></View>
```

<p align="center">
  <a href="images/12_WeeklyChart.png"><img src="images/12_WeeklyChart.png" alt="Biểu đồ thời lượng học tập trong tuần" width="65%"></a>
  <br><sub><b>Ảnh 12.</b> Biểu đồ nhịp độ học tập — 24 giờ 15 phút mỗi tuần.</sub>
</p>

### 4.11. Danh mục môn học — CurriculumScreen / SemesterSelector / SubjectCard

**File:** `screens/CurriculumScreen.js`, `components/SemesterSelector.js`, `components/SubjectCard.js`, `data/curriculumData.js`.

Danh mục hiển thị 38 môn, mã môn, nhóm năm học – học kỳ, tín chỉ và thông tin lý thuyết/thực hành khi có dữ liệu. Môn có lịch mẫu được liên kết tới lịch học.

```jsx
// CurriculumScreen.js — các trạng thái bộ lọc
const [group,setGroup]=useState('all');
const [query,setQuery]=useState('');
const [scheduledOnly,setScheduledOnly]=useState(false);
const scheduledCodes=useMemo(()=>new Set(SCHEDULES.map(item=>item.code)),[]);
const items=useMemo(()=>filterSubjects(group,query).filter(item=>!scheduledOnly||scheduledCodes.has(item.code)),[group,query,scheduledOnly,scheduledCodes]);
```

```jsx
// SemesterSelector.js — cập nhật bộ lọc khi chọn học kỳ
<TouchableOpacity key={item.id} onPress={()=>onChange(item.id)} accessibilityRole="button" accessibilityState={{selected:active}} style={[s.button,active&&s.active]}>
  <Text style={[s.label,active&&s.activeText]}>{item.label}</Text>
</TouchableOpacity>
```

```javascript
// curriculumData.js — tìm kiếm không phân biệt dấu tiếng Việt
export function normalizeText(value = '') {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}
export function filterSubjects(group = 'all', query = '') {
  const needle = normalizeText(query.trim());
  return CURRICULUM.filter(item =>
    (group === 'all' || item.group === group) &&
    normalizeText(`${item.subject} ${item.code || ''}`).includes(needle)
  );
}
```

```jsx
// SubjectCard.js — tìm các buổi học của môn hiện tại
const lessons=item.code?SCHEDULES.filter(lesson=>lesson.code===item.code):[];
const first=lessons[0];
```

Khi môn có lịch mẫu, nút xem lịch gọi `onOpenSchedule(first.day)`. Nếu môn chưa có lịch, thẻ hiển thị thông báo tương ứng.

<p align="center">
  <a href="images/13_DanhMucMonHoc.png"><img src="images/13_DanhMucMonHoc.png" alt="Danh mục 38 môn học" width="100%"></a>
  <br><sub><b>Ảnh 13.</b> Danh mục chương trình đào tạo — 38 môn.</sub>
</p>

<table>
  <tr>
    <th width="50%">Ảnh 14 · Lọc học kỳ</th>
    <th width="50%">Ảnh 15 · Tìm kiếm</th>
  </tr>
  <tr>
    <td><a href="images/14_LocHocKy.png"><img src="images/14_LocHocKy.png" alt="Lọc môn học theo năm và học kỳ" width="100%"></a></td>
    <td><a href="images/15_TimKiemMonHoc.png"><img src="images/15_TimKiemMonHoc.png" alt="Kết quả tìm kiếm môn học" width="100%"></a></td>
  </tr>
  <tr>
    <td>Năm 2 · HK1 — 10 môn theo dữ liệu.</td>
    <td>Nhập từ khóa để tìm tên hoặc mã môn.</td>
  </tr>
</table>

<p align="center">
  <a href="images/16_MonCoLichHoc.png"><img src="images/16_MonCoLichHoc.png" alt="Bộ lọc chỉ môn có lịch mẫu" width="85%"></a>
  <br><sub><b>Ảnh 16.</b> Chỉ hiển thị các môn có lịch mẫu — 8 môn khi không lọc thêm điều kiện.</sub>
</p>

### 4.12. Hồ sơ cá nhân và Footer

**File:** `screens/ProfileScreen.js`, `components/StudentOverview.js`, `components/Footer.js`, `constants/theme.js`.

Tái sử dụng StudentOverview ở chế độ identityOnly để hiển thị hồ sơ; cung cấp truy cập nhanh lịch hôm nay và danh mục môn. Footer hiển thị phiên bản ứng dụng và năm hiện tại.

```jsx
// ProfileScreen.js
<StudentOverview now={now} identityOnly/>
```

```javascript
// theme.js
export const STUDENT = {
  name: 'Lê Ngọc Khôi', firstName: 'Khôi', studentId: 'CDCNTT18B16',
  major: 'Công nghệ thông tin', appName: 'ScheduleApp', version: '4.0',
  edition: 'Academic Elite', slogan: 'Chủ động thời gian, kiến tạo tương lai.',
};
```

```jsx
// Footer.js
<Text style={s.text}>ScheduleApp {STUDENT.version} · React Native & Expo</Text>
<Text style={s.text}>© {now.getFullYear()} {STUDENT.name}</Text>
```

<p align="center">
  <a href="images/17_HoSoCaNhan.png"><img src="images/17_HoSoCaNhan.png" alt="Hồ sơ cá nhân Lê Ngọc Khôi" width="85%"></a>
  <br><sub><b>Ảnh 17.</b> Hồ sơ cá nhân, thông tin học tập và truy cập nhanh.</sub>
</p>

<a id="kiem-thu"></a>
## 05. Kiểm tra chức năng

### Lịch học minh họa

| Ngày | Số buổi | Thời lượng | Minh chứng |
| :--- | :---: | :---: | :--- |
| Thứ Hai | 2 | 5 giờ | [Ảnh 02](images/02_LichHocThuHai.png) |
| Thứ Ba | 2 | 4 giờ 15 phút | [Ảnh 03](images/03_LichHocThuBa.png) |
| Thứ Tư | 2 | 5 giờ | [Ảnh 04](images/04_LichHocThuTu.png) |
| Thứ Năm | 2 | 5 giờ | [Ảnh 05](images/05_LichHocThuNam.png) |
| Thứ Sáu | 2 | 5 giờ | [Ảnh 06](images/06_LichHocThuSau.png) |
| Thứ Bảy | 0 | 0 phút | Kiểm tra bằng tab T7 |
| Chủ nhật | 0 | 0 phút | [Ảnh 07](images/07_EmptyState.png) |
| **Tổng cộng** | **10** | **24 giờ 15 phút** | **8 môn khác nhau** |

### Kịch bản kiểm tra

| Thao tác | Kết quả mong đợi |
| :--- | :--- |
| Chọn T2 rồi T3 | Nội dung thẻ môn học đổi theo ngày |
| Chọn CN hoặc T7 | Hiển thị 0 buổi và thông báo không có lịch học |
| Chuyển tuần trước / tuần sau | Khoảng ngày và trạng thái thời gian thay đổi |
| Nhấn Hôm nay | Trở về tuần và ngày hiện tại |
| Nhấn một cột biểu đồ | Mở lịch của ngày tương ứng |
| Nhấn Xem lịch buổi học | Mở ngày và tuần chứa buổi học sắp tới |
| Chọn Năm 2 · HK1 | Hiển thị 10 môn thuộc nhóm này |
| Tìm kiếm React | Hiển thị môn có tên hoặc mã chứa từ khóa phù hợp |
| Bỏ lọc học kỳ, xóa từ khóa, bật Chỉ môn có lịch mẫu | Hiển thị 8 môn |
| Mở tab Cá nhân | Hiển thị hồ sơ và truy cập nhanh |

Các thao tác chọn ngày T2/T3/T4 và ngày Chủ nhật đã được kiểm tra trực tiếp trên bản Web của Expo Snack. Các mục còn lại có thể đối chiếu bằng giao diện minh chứng và kịch bản trên.

<a id="cach-chay"></a>
## 06. Cách chạy và nộp bài

### Trải nghiệm trực tiếp

1. Mở [ScheduleApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/scheduleapp).
2. Chọn chế độ **Web** và chờ ứng dụng tải.
3. Chọn **Lịch học**, thử T2, T3, T4 và CN.
4. Mở Tổng quan, Môn học, Cá nhân để trải nghiệm các chức năng bổ sung.

Không cần cài đặt thêm thư viện khi mở dự án Snack đã lưu. Nếu tạo dự án mới từ mã nguồn, thêm `@expo/vector-icons` và `react-native-safe-area-context` với phiên bản tương thích SDK của Snack.

### Cấu trúc bài nộp GitHub

```text
React-Native/
└── Bai02/
    └── Bt06/
        ├── App.js
        ├── components/
        ├── screens/
        ├── constants/
        ├── data/
        ├── utils/
        ├── images/
        │   ├── 01_TrangChu.png
        │   ├── 02_LichHocThuHai.png
        │   ├── 03_LichHocThuBa.png
        │   ├── 04_LichHocThuTu.png
        │   ├── 05_LichHocThuNam.png
        │   ├── 06_LichHocThuSau.png
        │   ├── 07_EmptyState.png
        │   ├── 08_TuanTruoc.png
        │   ├── 09_TuanSau.png
        │   ├── 10_TongQuan.png
        │   ├── 11_NextClass.png
        │   ├── 12_WeeklyChart.png
        │   ├── 13_DanhMucMonHoc.png
        │   ├── 14_LocHocKy.png
        │   ├── 15_TimKiemMonHoc.png
        │   ├── 16_MonCoLichHoc.png
        │   └── 17_HoSoCaNhan.png
        └── Readme.md
```

Nộp đường dẫn GitHub của thư mục `React-Native/Bai02/Bt06`. Lưu các ảnh bên cạnh README trong thư mục `images/` với đúng tên và đuôi PNG để các đường dẫn hiển thị đúng.

## 07. Kết luận

ScheduleApp hoàn thành mục tiêu xây dựng giao diện thời khóa biểu cá nhân bằng React Native: hiển thị lịch theo 7 ngày, phân biệt môn học bằng màu sắc, cập nhật lịch khi chọn ngày và thông báo khi không có lịch. Các tính năng tổng quan, biểu đồ, danh mục môn học và hồ sơ cá nhân bổ sung trải nghiệm học tập có tổ chức.

---

<div align="center">

![ScheduleApp](https://img.shields.io/badge/SCHEDULEAPP-ACADEMIC_ELITE-C7A66A?style=for-the-badge&labelColor=142B65)

**LÊ NGỌC KHÔI · CDCNTT18B16**

*Chủ động thời gian, kiến tạo tương lai.*

Bài 2 · Bt06 · React Native & Expo

[**Mở ScheduleApp**](https://snack.expo.dev/@lengockhoi0601/scheduleapp)

</div>
