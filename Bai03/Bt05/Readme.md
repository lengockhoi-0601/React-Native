<div align="center">

# 🛰️ KHOI DEVICESTATEAPP

### MISSION CONTROL PREMIUM · BT05

**Monitor. Connect. Control.**

*Ứng dụng giám sát trạng thái thiết bị theo thời gian thực*

![React Native](https://img.shields.io/badge/React_Native-0D1C2C?style=for-the-badge&logo=react&logoColor=38BDF8)
![Expo](https://img.shields.io/badge/Expo-060D19?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-FBBF24?style=for-the-badge&logo=javascript&logoColor=black)
![Version](https://img.shields.io/badge/Version-1.1.0-38BDF8?style=for-the-badge)

[![Open in Expo Snack](https://img.shields.io/badge/OPEN_IN_EXPO_SNACK-38BDF8?style=for-the-badge&logo=expo&logoColor=black)](https://snack.expo.dev/@lengockhoi0601/devicestateapp)

**Lê Ngọc Khôi · CDCNTT18B16**

</div>

---

## 01 / MISSION BRIEF — Giới thiệu

Khoi DeviceStateApp là ứng dụng React Native được xây dựng cho **Bài 3: Sử dụng các API — Bài tập 05: Ứng dụng giám sát trạng thái thiết bị**. Ứng dụng sử dụng AppState và NetInfo để theo dõi vòng đời ứng dụng, kết nối mạng và ghi nhận các sự kiện gần nhất.

Giao diện Mission Control Premium lấy cảm hứng từ trung tâm điều khiển, sử dụng nền xanh navy, radar chuyển động và màu trạng thái trực quan. Radar là hiệu ứng minh họa trạng thái kết nối, không phải công cụ đo cường độ tín hiệu.

| Thông tin | Chi tiết |
|---|---|
| Sinh viên | Lê Ngọc Khôi |
| MSSV | CDCNTT18B16 |
| Môn học | React Native |
| Bài thực hành | Bài 03 / BT05 |
| Tên dự án Expo | DeviceStateApp |
| Phiên bản | 1.1.0 |
| Thư mục bài nộp | `React-Native/Bai03/Bt05` |

## 02 / LIVE DEMO — Trải nghiệm ứng dụng

**[Mở DeviceStateApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/devicestateapp)**

- Trên máy tính: mở liên kết và chọn Web Preview.
- Trên điện thoại: mở dự án bằng Expo Go qua mã QR nếu SDK và thiết bị tương thích.
- Nên sử dụng điện thoại để kiểm tra loại mạng Wi-Fi/4G/5G và vòng đời ứng dụng thực tế.

## 03 / REQUIREMENTS — Đối chiếu đề bài

| STT | Yêu cầu | Giải pháp triển khai |
|---|---|---|
| 01 | Hiển thị trạng thái ứng dụng | AppState: active, background, inactive |
| 02 | Hiển thị kết nối và loại mạng | NetInfo: isConnected, type |
| 03 | Xanh khi kết nối, đỏ khi mất kết nối | NetworkRadar và NetworkTypeCard |
| 04 | Ghi nhận thời điểm chạy nền | lastBackground |
| 05 | Ghi nhận thời điểm trở lại ứng dụng | lastForeground |
| 06 | Hiển thị 5 sự kiện gần nhất | MissionLog, giới hạn bằng slice(0, 5) |
| 07 | Tự động cập nhật | Listener của AppState và NetInfo |
| 08 | Hủy listener khi unmount | Hàm cleanup trong useEffect |

**Tính năng mở rộng:** đồng hồ thời gian thực, thời gian chạy nền, trạng thái truy cập Internet riêng biệt, nút dừng/bắt đầu giám sát, bố cục thích ứng màn hình và nhận diện cá nhân.

## 04 / VISUAL TELEMETRY — Hình ảnh minh chứng

### 4.1. Giao diện chính

<div align="center"><img src="images/01-home.png" width="360" alt="Giao diện chính"></div>

### 4.2. Trạng thái kết nối mạng

| 🟢 Online | 🔴 Offline |
|:---:|:---:|
| <img src="images/02-online.png" width="340" alt="Online"> | <img src="images/03-offline.png" width="340" alt="Offline"> |

Radar đổi màu theo trạng thái kết nối thiết bị. Trong ảnh Online trên Web, loại mạng là **Mạng khác** và Internet được báo **Không khả dụng**. Hai trạng thái được hiển thị độc lập; ảnh này không chứng minh Internet đang truy cập được.

### 4.3. Nhận diện mạng di động

<div align="center"><img src="images/04-cellular.png" width="340" alt="Loại mạng di động"></div>

NetInfo cung cấp loại mạng và thế hệ mạng di động khi nền tảng hỗ trợ.

### 4.4. Vòng đời ứng dụng

<div align="center"><img src="images/05-background.png" width="600" alt="Background và Foreground"></div>

Kết quả ghi nhận ngày 26/12/2026: Background **08:52:51**, Foreground **08:52:59**, thời gian chạy nền **8 giây**.

### 4.5. Nhật ký sự kiện

<div align="center"><img src="images/07-mission-log.png" width="400" alt="Mission Log"></div>

Nhật ký ưu tiên sự kiện mới nhất và giới hạn tối đa 5 mục.

### 4.6. Điều khiển giám sát API

| Đang giám sát | Dừng giám sát |
|:---:|:---:|
| <img src="images/12-api-monitor.png" width="340" alt="API Monitor"> | <img src="images/13-monitoring-stopped.png" width="340" alt="Monitoring Stopped"> |

Khi dừng, component giám sát được gỡ khỏi cây giao diện để kích hoạt cleanup. Khi bắt đầu lại, một phiên giám sát mới được khởi tạo. Ảnh giao diện minh họa thao tác; việc hủy listener cần được xác nhận bằng mã nguồn và kiểm thử Console.

### 4.7. Mission Operator

<div align="center"><img src="images/08-operator.png" width="400" alt="Thông tin sinh viên"></div>

## 05 / SYSTEM ARCHITECTURE — Cấu trúc mã nguồn

```text
Bt05/
├── App.js
├── components/
│   ├── MissionHeader.js
│   ├── NetworkRadar.js
│   ├── AppStateCard.js
│   ├── NetworkTypeCard.js
│   ├── LifecycleCard.js
│   ├── MissionLog.js
│   ├── ApiMonitor.js
│   └── OperatorFooter.js
├── hooks/
│   └── useDeviceState.js
├── constants/
│   └── theme.js
├── images/
├── package.json
└── Readme.md
```

```mermaid
flowchart TD
    A[AppState API] --> H[useDeviceState]
    N[NetInfo API] --> H
    H --> D[DeviceDashboard]
    D --> R[Network Radar]
    D --> L[Lifecycle Card]
    D --> M[Mission Log]
    C[API Monitor] -->|Mount / Unmount| D
```

## 06 / CORE API — Mã nguồn trọng tâm

Các đoạn dưới đây minh họa logic chính trong phiên bản v1.1; xem file `hooks/useDeviceState.js` để đọc phần xử lý đầy đủ.

### AppState — Theo dõi vòng đời

```javascript
const appSubscription = AppState.addEventListener('change', nextState => {
  // Cập nhật trạng thái và ghi nhận thời điểm chuyển đổi.
});
```

### NetInfo — Theo dõi kết nối mạng

```javascript
const unsubscribeNetwork = NetInfo.addEventListener(state => {
  // Đọc state.isConnected, state.type,
  // state.isInternetReachable và state.details.
});
```

### Mission Log — Giới hạn 5 sự kiện

```javascript
setEvents(previous => [event, ...previous].slice(0, 5));
```

### Cleanup — Hủy listener khi unmount

```javascript
return () => {
  mounted = false;
  appSubscription.remove();
  unsubscribeNetwork();
};
```

### Điều khiển mount/unmount trong App.js

```jsx
<MissionHeader enabled={enabled} />
{enabled ? <DeviceDashboard /> : <MonitoringStopped />}
<ApiMonitor enabled={enabled} onToggle={handleToggleMonitoring} />
```

## 07 / TECHNOLOGY STACK — Công nghệ

| Công nghệ | Vai trò |
|---|---|
| React Native / Expo | Xây dựng và chạy ứng dụng |
| AppState | Theo dõi vòng đời ứng dụng |
| @react-native-community/netinfo | Theo dõi kết nối mạng |
| react-native-svg | Vẽ radar |
| @expo/vector-icons | Biểu tượng giao diện |
| react-native-safe-area-context | Bố cục vùng hiển thị an toàn |
| React Hooks | Quản lý state, effect, ref và cleanup |

## 08 / LAUNCH PROTOCOL — Hướng dẫn chạy

Cách nhanh nhất là mở [Expo Snack](https://snack.expo.dev/@lengockhoi0601/devicestateapp). Với bản mã nguồn được tải về có cấu hình Expo và package.json đầy đủ, có thể chạy tại thư mục Bt05:

```bash
npm install
npx expo start
```

Chọn Web hoặc quét QR bằng Expo Go. Sử dụng phiên bản dependency tương thích với Expo SDK của dự án.

## 09 / TEST PROTOCOL — Kiểm thử

| Thao tác | Kết quả mong đợi |
|---|---|
| Bật kết nối mạng | Radar xanh, Online |
| Tắt mọi kết nối mạng | Radar đỏ, Offline |
| Chuyển Wi-Fi sang dữ liệu di động | Cập nhật loại mạng nếu nền tảng hỗ trợ |
| Chuyển ứng dụng sang nền rồi mở lại | Ghi nhận hai mốc thời gian và thời lượng |
| Tạo hơn 5 sự kiện | Chỉ giữ 5 sự kiện mới nhất |
| Dừng giám sát | Dashboard unmount, cleanup listener |
| Bắt đầu giám sát | Khởi tạo phiên mới |

**Giới hạn:** Trình duyệt có thể trả về loại mạng `other` hoặc `unknown`, và khả năng truy cập Internet phụ thuộc dữ liệu NetInfo. Nhật ký được lưu trong state của phiên giám sát, không lưu lâu dài sau khi đóng hoặc khởi tạo lại phiên.

## 10 / MISSION COMPLETE — Tổng kết

Qua bài thực hành, ứng dụng vận dụng AppState, NetInfo, React Hooks và kiến trúc component để xây dựng một hệ thống theo dõi trạng thái thiết bị trực quan, tự động cập nhật và quản lý vòng đời listener.

---

<div align="center">

### 🛰️ KHOI DEVICESTATEAPP

**Monitor. Connect. Control.**

Designed & Developed by **Lê Ngọc Khôi**  
CDCNTT18B16 · React Native · BT05

*Made with passion & technology.*

[Quay về đầu trang](#-khoi-devicestateapp)

</div>
