<div align="center">

# 🧭 GPSApp · Expedition Pro V2

**Nhật ký hành trình của Lê Ngọc Khôi**

[![Mở GPSApp trên Expo Snack](https://img.shields.io/badge/MỞ_GPSAPP-EXPO_SNACK-243D32?style=for-the-badge&logo=expo&logoColor=white&labelColor=B85D31)](https://snack.expo.dev/@lengockhoi0601/gpsapp)

**Bài 3 · Sử dụng các API**  ·  **Bt07**  ·  **CDCNTT18B16**

[Chạy ứng dụng](#chay) · [Ảnh và mã nguồn](#anh) · [Kiểm thử](#test) · [Cấu trúc](#cautruc)

</div>

Tôi xây dựng GPSApp để ghi lại những chuyến đi bộ ở Nha Trang. Trước khi đi, tôi đặt tên hành trình. Trên đường, tôi có thể xem quãng đường và độ chính xác của vị trí. Khi kết thúc, tôi lưu chuyến đi trên điện thoại và sao chép bản tóm tắt để chia sẻ.

## Một chuyến đi trên iPhone

**Đi dạo biển Nha Trang** · 28/12/2026

| Quãng đường ước tính | Thời gian hiển thị | Điểm GPS đã lưu |
|:---:|:---:|:---:|
| **56 m** | **00:01:31** | **11** |

|10a · Tổng quan chuyến đi|10b · Thời gian và tọa độ đầu, cuối|
|:---:|:---:|
|<img src="images/10a-detail.png" width="285" alt="10a · Tổng quan chuyến đi">|<img src="images/10b-detail.png" width="285" alt="10b · Thời gian và tọa độ đầu, cuối">|

Hai ảnh trên là hai phần của cùng màn hình chi tiết. Khoảng cách trên thẻ là tổng các đoạn giữa những điểm GPS được giữ lại. Vì vậy, dù quay về gần điểm xuất phát, quãng đường đã đi vẫn được tính.

<a id="chay"></a>
## Chạy ứng dụng

1. Mở [GPSApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/gpsapp).
2. Để thử GPS ngoài trời, chọn **My Device** và mở dự án trên điện thoại bằng Expo Go.
3. Cấp quyền vị trí khi sử dụng ứng dụng. Chờ thẻ **Tọa độ hiện tại** hiển thị dữ liệu.
4. Đặt tên chuyến đi, chọn **Bắt đầu hành trình** và đi bộ một đoạn khi ứng dụng đang mở.
5. Chọn **Kết thúc hành trình → Xác nhận**. Mở **Lịch sử → Chi tiết** để kiểm tra kết quả.


## Năm API trong bài thực hành

| API | Cách dùng trong GPSApp |
|---|---|
| Geolocation qua `expo-location` | Xin quyền, đọc vị trí, theo dõi những lần thay đổi tọa độ |
| `AppState` | Dừng theo dõi khi rời ứng dụng và đăng ký lại khi quay về |
| `AsyncStorage` | Lưu, đọc lại và xóa hành trình trên thiết bị |
| Clipboard qua `expo-clipboard` | Sao chép bản tóm tắt chuyến đi |
| `Alert` | Xác nhận kết thúc hoặc xóa chuyến đi và thông báo kết quả trên điện thoại |

<a id="anh"></a>
## Giao diện thay đổi theo thao tác

Các mục **Xem mã nguồn** trích từ [App.js](./App.js). Mỗi mục mô tả thao tác của người dùng và thay đổi tương ứng trên màn hình.

### 1. Xin quyền và hiển thị vị trí

Khi mở ứng dụng, `App` kiểm tra quyền vị trí. Nếu tôi từ chối, `Header` hiện **GPS OFF**, các ô tọa độ trở về dấu gạch ngang và ứng dụng cho phép thử lại hoặc mở cài đặt. Khi có vị trí hợp lệ, `LocationCard` hiển thị vĩ độ, kinh độ, sai số theo mét và thời điểm ghi nhận.

|02 · Xin quyền|03 · Từ chối quyền|04 · Có tọa độ|
|:---:|:---:|:---:|
|<img src="images/02-permission.png" width="285" alt="02 · Xin quyền">|<img src="images/03-denied.png" width="285" alt="03 · Từ chối quyền">|<img src="images/04-location.png" width="285" alt="04 · Có tọa độ">|

<details>
<summary>Xem mã nguồn · App.js, dòng 741–763</summary>

~~~js
let result =
  await Location.getForegroundPermissionsAsync();

if (
  !result.granted &&
  prompt &&
  result.canAskAgain !== false
) {
  result =
    await Location.requestForegroundPermissionsAsync();
}

if (mounted.current) {
  setPermission(
    result.granted ? 'granted' : 'denied'
  );

  if (!result.granted) {
    setLocation(null);
  }
}

return result.granted;
~~~

</details>

<details>
<summary>Xem mã nguồn · App.js, dòng 791–800</summary>

~~~js
const result =
  await Location.getCurrentPositionAsync(
    GPS_OPTIONS
  );

const point = toPoint(result);

if (mounted.current && isPoint(point)) {
  setLocation(point);
}
~~~

</details>

### 2. Đặt tên và bắt đầu ghi

Ô nhập tên cập nhật `tripName` qua `onChangeText={setTripName}`. Khi `setTracking(true)` được gọi, tên chuyến đi xuất hiện phía trên `JourneyCard`. Nút **Bắt đầu hành trình** đổi thành **Kết thúc hành trình**. Nếu để trống tên, ứng dụng dùng **Hành trình GPS**.

|05 · Nhập tên chuyến đi|06 · Đang ghi GPS|
|:---:|:---:|
|<img src="images/05-trip-name.png" width="285" alt="05 · Nhập tên chuyến đi">|<img src="images/06-tracking.png" width="285" alt="06 · Đang ghi GPS">|

`Location.watchPositionAsync()` cung cấp các vị trí mới. `Metric` hiển thị thời gian, số điểm, tốc độ và mức chất lượng GPS. Ứng dụng nhân tốc độ theo m/s với 3,6 để đổi sang km/h. Dấu **—** cho biết thiết bị chưa cung cấp tốc độ hợp lệ.

| Sai số ước tính | Mức hiển thị do ứng dụng quy ước |
|---|---|
| 0–10 m | Tốt |
| Trên 10 m đến 30 m | Trung bình |
| Trên 30 m | Yếu |
| Thiếu dữ liệu hoặc giá trị âm | Chưa rõ |

### 3. Tính tổng quãng đường

Tôi dùng công thức Haversine với bán kính Trái Đất xấp xỉ 6.371.000 m. Điểm đầu tiên làm mốc. Với mỗi điểm tiếp theo, ứng dụng tính khoảng cách đến mốc gần nhất đã lưu, rồi cộng vào tổng nếu điểm đạt điều kiện.

Vị trí vẫn có thể hiện trên màn hình dù bị loại khỏi phép tính. Ứng dụng bỏ qua mẫu có sai số trên 100 m, mẫu cũ hơn hoặc trùng thời điểm và đoạn dịch chuyển dưới 3 m. Vì thế, khi GPS yếu, đồng hồ có thể chạy trong lúc quãng đường vẫn là 0 m.

<details>
<summary>Xem mã nguồn · App.js, dòng 134–153</summary>

~~~js
function calculateDistance(a, b) {
  const rad = n => (n * Math.PI) / 180;

  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
    Math.cos(rad(b.latitude)) *
    Math.sin(dLon / 2) ** 2;

  return (
    6371000 *
    2 *
    Math.asin(
      Math.sqrt(Math.min(1, Math.max(0, h)))
    )
  );
}
~~~

</details>

<details>
<summary>Xem mã nguồn · App.js, dòng 927–961</summary>

~~~js
setLocation(point);
setStatus('Đang ghi');
setWarning('');

// Lọc mẫu có sai số GPS lớn
if (
  Number.isFinite(point.accuracy) &&
  point.accuracy > 100
) {
  return;
}

if (previousPoint.current) {
  if (
    point.timestamp <=
    previousPoint.current.timestamp
  ) {
    return;
  }

  const delta = calculateDistance(
    previousPoint.current,
    point
  );

  if (delta < 3) return;

  trip.current.distance += delta;
}

trip.current.points.push(point);
previousPoint.current = point;

setDistance(trip.current.distance);
setCount(trip.current.points.length);
~~~

</details>

### 4. Chuyển ứng dụng sang nền và quay lại

Khi trạng thái khác `active`, ứng dụng gọi `stopWatching()` và xóa mốc tọa độ trước đó. Khi quay lại, nếu chuyến đi chưa kết thúc, ứng dụng gọi `startWatching()`. Điểm đầu tiên sau khi trở lại làm mốc mới, tránh cộng thẳng đoạn đường trong thời gian ở nền.

**Thời gian** tính từ lúc bắt đầu đến lúc kết thúc, bao gồm thời gian ở nền. **Quãng đường** chỉ cộng từ các mẫu được chấp nhận khi ứng dụng hoạt động.

<p align="center"><img src="images/16-appstate.png" width="320" alt="Kiểm thử AppState, ứng dụng hiển thị Đang ghi sau khi quay lại"></p>

*Ảnh 16 · Sau khi quay lại, chuyến “Kiểm thử AppState” hiển thị Đang ghi, 85 m, 36 giây và 10 điểm GPS. Ảnh ghi nhận trạng thái sau khi trở lại. Đoạn mã dưới đây thể hiện cách ứng dụng xử lý cả hai lần chuyển trạng thái.*

<details>
<summary>Xem mã nguồn · App.js, dòng 1329–1356</summary>

~~~js
const subscription =
  AppState.addEventListener('change', next => {
    currentAppState.current = next;

    if (next !== 'active') {
      stopWatching();

      if (
        trip.current &&
        !trip.current.endedAt
      ) {
        setStatus('Tạm dừng GPS');
      }
    } else if (
      trip.current &&
      !trip.current.endedAt
    ) {
      startWatching();
    } else if (!trip.current) {
      getLocation(false);
    }
  });

return () => {
  mounted.current = false;
  stopWatching();
  subscription.remove();
};
~~~

</details>

### 5. Kết thúc và lưu chuyến đi

Chọn **Hủy** để tiếp tục ghi. Chọn **Xác nhận** để dừng GPS và lưu hành trình. Sau khi lưu thành công, ứng dụng chuyển sang **Lịch sử**. Nếu ghi dữ liệu thất bại, nút **Thử lưu lại hành trình** xuất hiện.

|07 · Xác nhận kết thúc|08 · Thông báo đã lưu|
|:---:|:---:|
|<img src="images/07-confirm-finish.png" width="285" alt="07 · Xác nhận kết thúc">|<img src="images/08-trip-saved.png" width="285" alt="08 · Thông báo đã lưu">|

<details>
<summary>Xem mã nguồn · App.js, dòng 1180–1195</summary>

~~~js
function finishTrip() {
  if (!trip.current || working.current) {
    return;
  }

  if (trip.current.endedAt) {
    saveTrip();
    return;
  }

  confirmAction(
    'Kết thúc hành trình?',
    'Bạn có muốn dừng theo dõi GPS và lưu hành trình này không?',
    saveTrip
  );
}
~~~

</details>

<details>
<summary>Xem mã nguồn · App.js, dòng 1133–1139</summary>

~~~js
await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(updatedHistory)
);

historyRef.current = updatedHistory;
trip.current = null;
~~~

</details>

### 6. Đọc lại lịch sử trên thiết bị

Mỗi hành trình gồm mã, tên, thời điểm bắt đầu và kết thúc, quãng đường và danh sách điểm GPS. Ứng dụng lưu danh sách dưới dạng JSON với khóa `@GPSApp/trips-v1`. Khi mở lại cùng dự án trên cùng thiết bị, `loadHistory()` đọc dữ liệu bằng `AsyncStorage.getItem(STORAGE_KEY)`.

`HistoryCard` hiển thị từng chuyến đi. Chọn **Chi tiết** để xem thời gian và tọa độ như ảnh 10a–10b ở đầu trang.

|09 · Lịch sử sau khi lưu|14 · Lịch sử sau khi mở lại|
|:---:|:---:|
|<img src="images/09-history.png" width="285" alt="09 · Lịch sử sau khi lưu">|<img src="images/14-reopen.png" width="285" alt="14 · Lịch sử sau khi mở lại">|

### 7. Sao chép để chia sẻ

Từ lịch sử hoặc màn hình chi tiết, chọn **Sao chép**. Bản tóm tắt gồm tên chuyến đi, thời gian, quãng đường, số điểm GPS và thông tin sinh viên. Tôi có thể dán vào Ghi chú để kiểm tra trước khi gửi. Tọa độ đầu và cuối không nằm trong nội dung sao chép.

|11 · Thông báo sao chép thành công|
|:---:|
|<img src="images/11-clipboard.png" width="285" alt="11 · Thông báo sao chép thành công">|

<details>
<summary>Xem mã nguồn · App.js, dòng 1278–1288</summary>

~~~js
const copied =
  await Clipboard.setStringAsync(content);

if (copied === false) {
  throw new Error('Clipboard failed');
}

notify(
  'Đã sao chép',
  'Thông tin hành trình đã được sao chép.'
);
~~~

</details>

### 8. Xóa một hành trình

Biểu tượng thùng rác mở hộp thoại xác nhận. Nếu đồng ý, ứng dụng lọc theo mã hành trình, lưu danh sách mới rồi cập nhật giao diện. Khi danh sách trống, nút **Bắt đầu khám phá** đưa tôi về tab **Theo dõi**.

|12 · Xác nhận xóa|13 · Đã xóa|15 · Lịch sử trống|
|:---:|:---:|:---:|
|<img src="images/12-delete-confirm.png" width="285" alt="12 · Xác nhận xóa">|<img src="images/13-deleted.png" width="285" alt="13 · Đã xóa">|<img src="images/15-empty-history.png" width="285" alt="15 · Lịch sử trống">|

<details>
<summary>Xem mã nguồn · App.js, dòng 1208–1215</summary>

~~~js
const updated = historyRef.current.filter(
  item => item.id !== id
);

await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(updated)
);
~~~

</details>

<a id="test"></a>
## Kiểm thử trên điện thoại

| Thao tác | Kết quả cần quan sát |
|---|---|
| Từ chối quyền rồi cấp lại | Cảnh báo xuất hiện, sau đó tọa độ cập nhật khi GPS có dữ liệu |
| Đi bộ khi ứng dụng đang mở | Số điểm và quãng đường tăng khi có các mẫu đạt điều kiện |
| Về màn hình chính 10 giây rồi quay lại | Cùng hành trình tiếp tục ghi, dữ liệu trước đó được giữ lại |
| Đóng hẳn sau khi lưu rồi mở lại | Hành trình vẫn có trong lịch sử |
| Sao chép rồi dán vào Ghi chú | Nội dung khớp với hành trình đã chọn |
| Hủy xóa, sau đó xác nhận xóa một chuyến thử | Lần đầu dữ liệu còn nguyên, lần sau chỉ chuyến đã chọn biến mất |

<a id="cautruc"></a>
## Cấu trúc bài nộp

~~~text
React-Native/
└── Bai03/
    └── Bt07/
        ├── App.js
        ├── styles.js
        ├── package.json
        ├── Readme.md
        └── images/
~~~

[App.js](./App.js) chứa các component và logic xử lý API. [styles.js](./styles.js) định nghĩa giao diện xanh rừng, nền màu cát và nút cam đất. Họa tiết đường đồng mức trên thẻ quãng đường dùng để trang trí. [package.json](./package.json) liệt kê thư viện và [images/](./images/) lưu ảnh minh chứng.

> **Lưu ý về dữ liệu**  
> Lịch sử được lưu cục bộ. Hành trình chưa lưu có thể mất nếu đóng hẳn ứng dụng. Khi chia sẻ ảnh công khai, cần che tọa độ riêng tư và kiểm tra thông tin cá nhân trong nội dung sao chép.

---

<p align="center"><strong>Lê Ngọc Khôi · CDCNTT18B16</strong><br>React Native · Bài 3 · Bt07</p>
