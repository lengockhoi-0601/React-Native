<div align="center">

<a href="https://snack.expo.dev/@lengockhoi0601/animateapp"><img src="https://img.shields.io/badge/LK-Khoi%20AnimateApp-50362B?style=for-the-badge&labelColor=382A21" alt="LK — Khoi AnimateApp" /></a>

# Khoi AnimateApp

### PERSONAL STUDY TRACKER · SIGNATURE EDITION

*Every Step Matters.*

**Lê Ngọc Khôi · CDCNTT18B16**

[![React Native](https://img.shields.io/badge/React%20Native-382A21?style=flat-square&logo=react&logoColor=E8D0A6)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-50362B?style=flat-square&logo=expo&logoColor=F6ECDC)](https://expo.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-E8D0A6?style=flat-square&logo=javascript&logoColor=50362B)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
![Animated API](https://img.shields.io/badge/Animated%20API-98724D?style=flat-square&logoColor=F6ECDC)

[![Trải nghiệm AnimateApp](https://img.shields.io/badge/TR%E1%BA%A2I%20NGHI%E1%BB%86M%20ANIMATEAPP-59694F?style=for-the-badge&logo=expo&logoColor=F6ECDC)](https://snack.expo.dev/@lengockhoi0601/animateapp)

[Giới thiệu](#giới-thiệu) · [Giao diện](#giao-diện) · [Component--animation](#component--animation) · [Hướng dẫn](#hướng-dẫn-trải-nghiệm)

</div>

---

## Thông tin bài thực hành

| Thông tin | Nội dung |
| :--- | :--- |
| **Sinh viên** | Lê Ngọc Khôi |
| **MSSV** | CDCNTT18B16 |
| **Bài học** | Bài 2 – Xây dựng giao diện ứng dụng với React Native |
| **Bài tập** | Bài tập 5 – Thiết kế giao diện có hiệu ứng động |
| **Tên bài nộp** | AnimateApp |
| **Tên hiển thị** | Khoi AnimateApp |
| **Phong cách** | Vintage Editorial Premium |
| **Thư mục nộp bài** | `React-Native/Bai02/Bt05` |
| **Link Expo** | [Mở AnimateApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/animateapp) |

## Giới thiệu

**Khoi AnimateApp** là ứng dụng theo dõi mục tiêu học tập cá nhân, được xây dựng bằng React Native và Expo. Ứng dụng giúp người dùng lựa chọn mục tiêu, bắt đầu phiên học, theo dõi thời gian và tiến độ, đồng thời nhận thông báo khi hoàn thành.

Lấy cảm hứng từ sổ tay học tập cổ điển, tôi thiết kế giao diện như một trang nhật ký mang dấu ấn riêng: bìa nâu da, giấy kem, chữ serif, nét mực và giấy chứng nhận có con dấu đỏ.

> *“Mỗi ngày một trang, mỗi ngày một bước tiến.”*
>
> — Lê Ngọc Khôi

### Mục tiêu học tập

| Mục tiêu | Nội dung | Thời lượng thực tế |
| :--- | :--- | ---: |
| **Coding Session** | Thực hành React Native và củng cố kiến thức lập trình | 30 phút |
| **Reading Time** | Đọc sách, ghi chú và mở rộng kiến thức | 20 phút |
| **English for IT** | Ôn luyện tiếng Anh chuyên ngành Công nghệ thông tin | 15 phút |

Ở chế độ trình diễn, mỗi mục tiêu kéo dài **12 giây** để dễ dàng kiểm thử các hiệu ứng. Thời gian demo không được tính là thời lượng học tập thực tế.

### Chức năng chính

- Lựa chọn mục tiêu và theo dõi tiến độ riêng của từng mục tiêu.
- Bắt đầu, tạm dừng, tiếp tục và đặt lại phiên học.
- Hiển thị bộ đếm thời gian và thanh tiến độ chuyển động.
- Thống kê số mục tiêu hoàn thành và tiến độ chung.
- Chuyển đổi giữa chế độ trình diễn và phiên học thực tế.
- Hiển thị giấy chứng nhận hoàn thành với hiệu ứng xuất hiện, trượt lên, phóng to và đóng dấu.

## Giao diện

### Bộ nhận diện cá nhân

<div align="center">

![Espresso](https://img.shields.io/badge/Da%20n%C3%A2u-50362B?style=for-the-badge)
![Paper](https://img.shields.io/badge/Gi%E1%BA%A5y%20kem-F6ECDC?style=for-the-badge)
![Gold](https://img.shields.io/badge/V%C3%A0ng%20%C4%91%E1%BB%93ng-C9A574?style=for-the-badge)
![Olive](https://img.shields.io/badge/Olive-59694F?style=for-the-badge)
![Wax](https://img.shields.io/badge/Con%20d%E1%BA%A5u%20%C4%91%E1%BB%8F-873F39?style=for-the-badge)

<img src="images/overview.png" alt="Giao diện tổng thể Khoi AnimateApp" width="420" />

*Giao diện tổng thể – Vintage Editorial Premium*

</div>

## Component & Animation

Ứng dụng được chia thành ba component chính theo yêu cầu bài thực hành. Mỗi component có nhiệm vụ riêng, nhận dữ liệu thông qua props và sử dụng Animated API để tạo chuyển động.

| Component | Vai trò | Hiệu ứng |
| :--- | :--- | :--- |
| [`ProgressCard`](components/ProgressCard.js) | Hiển thị mục tiêu, đồng hồ và tiến độ | Fade In, Slide Up, Animated Progress |
| [`ActionButton`](components/ActionButton.js) | Nút bắt đầu, tạm dừng và tiếp tục | Spring, Scale |
| [`AnimatedMessage`](components/AnimatedMessage.js) | Hiển thị giấy chứng nhận hoàn thành | Fade In, Slide Up, Spring, Stamp |

### 1. ProgressCard – Thẻ tiến độ

File: [`components/ProgressCard.js`](components/ProgressCard.js)

Thẻ tiến độ biểu diễn trạng thái phiên học từ 0% đến 100%. Khi hiển thị, thẻ tăng độ mờ và dịch chuyển từ dưới lên. Sau khi bấm bắt đầu, đồng hồ đếm ngược, dòng trạng thái xuất hiện và thanh tiến độ tăng dần.

**Code tạo hiệu ứng xuất hiện:**

```javascript
const appear = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const animation = Animated.timing(appear, {
    toValue: 1,
    duration: 450,
    useNativeDriver: Platform.OS !== 'web',
  });

  animation.start();
  return () => animation.stop();
}, [appear]);
```

```javascript
// Style của Animated.View
opacity: appear,
transform: [{
  translateY: appear.interpolate({
    inputRange: [0, 1],
    outputRange: [16, 0],
  }),
}],
```

**Code làm trạng thái phiên học xuất hiện khi nhấn bắt đầu:**

```javascript
const note = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const animation = Animated.timing(note, {
    toValue: running || completed ? 1 : 0,
    duration: 300,
    useNativeDriver: Platform.OS !== 'web',
  });

  animation.start();
  return () => animation.stop();
}, [running, completed, note]);
```

```javascript
// Style của Animated.View chứa dòng trạng thái
opacity: note,
transform: [{
  translateY: note.interpolate({
    inputRange: [0, 1],
    outputRange: [8, 0],
  }),
}],
```

Khi nhấn bắt đầu, dòng trạng thái **Đang tập trung** tăng opacity từ 0 lên 1 đồng thời dịch chuyển 8 px lên vị trí ban đầu. Đây là minh chứng trực tiếp cho yêu cầu thành phần xuất hiện và di chuyển có hiệu ứng sau khi nhấn nút.

**Code tạo hiệu ứng thanh tiến độ:**

```javascript
const progress = Math.min(elapsed / duration, 1);
const fill = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const animation = Animated.timing(fill, {
    toValue: progress,
    duration: 180,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: false,
  });

  animation.start();
  return () => animation.stop();
}, [progress, fill]);
```

```javascript
width: fill.interpolate({
  inputRange: [0, 1],
  outputRange: ['0%', '100%'],
}),
```

Giá trị `elapsed / duration` được giới hạn ở 1, sau đó nội suy thành chiều rộng từ 0% đến 100%. Hiệu ứng chiều rộng sử dụng `useNativeDriver: false` vì đây là thuộc tính bố cục.

**Hình ảnh sự thay đổi giao diện:**

| Trước khi bắt đầu | Đang thực hiện | Sau khi hoàn thành |
| :---: | :---: | :---: |
| <img src="images/progresscard-before.png" alt="ProgressCard trước khi bắt đầu" width="250" /> | <img src="images/progresscard-running.png" alt="ProgressCard đang thực hiện" width="250" /> | <img src="images/progresscard-after.png" alt="ProgressCard đã hoàn thành" width="250" /> |
| Tiến độ 0% | Đồng hồ đếm ngược, thanh tiến độ tăng | Tiến độ 100%, thời gian 00:00 |

---

### 2. ActionButton – Nút tương tác

File: [`components/ActionButton.js`](components/ActionButton.js)

Nút bấm sử dụng `Animated.spring()` để tạo hiệu ứng co giãn khi người dùng nhấn và thả. Nhãn và màu sắc của nút phản ánh trạng thái phiên học: sẵn sàng, đang thực hiện, tạm dừng hoặc hoàn thành.

**Code hiệu ứng co giãn:**

```javascript
const scale = useRef(new Animated.Value(1)).current;

const animate = value => {
  Animated.spring(scale, {
    toValue: value,
    speed: 22,
    bounciness: 5,
    useNativeDriver: Platform.OS !== 'web',
  }).start();
};
```

```jsx
<Animated.View style={{ transform: [{ scale }] }}>
  <Pressable
    onPress={onPress}
    onPressIn={() => animate(0.96)}
    onPressOut={() => animate(1)}
    disabled={disabled}
  >
    {/* Nội dung nút */}
  </Pressable>
</Animated.View>
```

Khi nhấn, tỷ lệ thu nhỏ còn 96%; khi thả, nút trở về kích thước ban đầu bằng Spring Animation.

**Hình ảnh sự thay đổi giao diện:**

| Trước khi nhấn | Sau khi nhấn |
| :---: | :---: |
| <img src="images/actionbutton-before.png" alt="ActionButton trước khi nhấn" width="350" /> | <img src="images/actionbutton-after.png" alt="ActionButton sau khi nhấn" width="350" /> |
| Bắt đầu học tập – màu nâu đậm | Tạm dừng – màu nâu sáng |

*Ảnh tĩnh minh chứng trạng thái nút; hiệu ứng co giãn có thể quan sát trực tiếp khi nhấn trên Expo Snack.*

---

### 3. AnimatedMessage – Thông báo hoàn thành

File: [`components/AnimatedMessage.js`](components/AnimatedMessage.js)

Khi tiến độ đạt 100%, ứng dụng hiển thị giấy chứng nhận hoàn thành. Giấy chứng nhận xuất hiện từ dưới lên, tăng độ mờ, phóng to bằng hiệu ứng Spring và hiển thị con dấu sáp đỏ sau một khoảng trễ ngắn.

**Code kết hợp các hiệu ứng:**

```javascript
const native = Platform.OS !== 'web';

const opacity = useRef(new Animated.Value(0)).current;
const scale = useRef(new Animated.Value(0.7)).current;
const slide = useRef(new Animated.Value(45)).current;
const stamp = useRef(new Animated.Value(0)).current;

useEffect(() => {
  if (!visible) return;

  opacity.setValue(0);
  scale.setValue(0.7);
  slide.setValue(45);
  stamp.setValue(0);

  const animation = Animated.parallel([
    Animated.timing(opacity, {
      toValue: 1,
      duration: 350,
      useNativeDriver: native,
    }),

    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 55,
      useNativeDriver: native,
    }),

    Animated.timing(slide, {
      toValue: 0,
      duration: 450,
      useNativeDriver: native,
    }),

    Animated.sequence([
      Animated.delay(250),
      Animated.spring(stamp, {
        toValue: 1,
        friction: 4,
        tension: 50,
        useNativeDriver: native,
      }),
    ]),
  ]);

  animation.start();
  return () => animation.stop();
}, [visible, opacity, scale, slide, stamp]);
```

```javascript
// Giấy chứng nhận
opacity,
transform: [
  { translateY: slide },
  { scale },
],

// Con dấu
opacity: stamp,
transform: [{ scale: stamp }],
```

`Animated.parallel()` phối hợp nhiều chuyển động cùng lúc. `Animated.sequence()` trì hoãn con dấu 250 ms trước khi chạy hiệu ứng Spring.

**Hình ảnh sự thay đổi giao diện:**

| Trước khi hoàn thành | Sau khi hoàn thành |
| :---: | :---: |
| <img src="images/animatedmessage-before.png" alt="Trước khi xuất hiện thông báo" width="350" /> | <img src="images/animatedmessage-after.png" alt="Giấy chứng nhận hoàn thành" width="350" /> |
| Đang thực hiện, chưa có thông báo | Giấy chứng nhận và con dấu hoàn thành |

## Luồng hoạt động

`App.js` sử dụng `useReducer` để quản lý trạng thái mục tiêu, tiến độ và thông báo. Khi phiên học đang chạy, bộ đếm gửi hành động cập nhật theo thời gian:

```javascript
useEffect(() => {
  if (!running) return;

  const timer = setInterval(() => {
    dispatch({
      type: 'tick',
      now: Date.now(),
    });
  }, 200);

  return () => clearInterval(timer);
}, [running]);
```

```mermaid
flowchart TD
    A[Chọn mục tiêu] --> B[Nhấn bắt đầu]
    B --> C[Đồng hồ và tiến độ chuyển động]
    C --> D{Hoàn thành?}
    D -->|Chưa| C
    D -->|Có| E[AnimatedMessage xuất hiện]
    E --> F[Đóng giấy chứng nhận]
    F --> G[Hiển thị tiến độ 100%]
```

## Cấu trúc dự án

```text
React-Native/
└── Bai02/
    └── Bt05/
        ├── components/
        │   ├── ProgressCard.js
        │   ├── ActionButton.js
        │   └── AnimatedMessage.js
        ├── images/
        │   ├── overview.png
        │   ├── progresscard-before.png
        │   ├── progresscard-running.png
        │   ├── progresscard-after.png
        │   ├── actionbutton-before.png
        │   ├── actionbutton-after.png
        │   ├── animatedmessage-before.png
        │   └── animatedmessage-after.png
        ├── App.js
        ├── index.js
        ├── package.json
        └── Readme.md
```

## Hướng dẫn trải nghiệm

1. Truy cập [AnimateApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/animateapp).
2. Chọn tab **Web** và chờ bản xem trước hiển thị.
3. Chọn mục tiêu **Coding Session**, **Reading Time** hoặc **English for IT**.
4. Ở chế độ trình diễn, nhấn **Bắt đầu học tập** và quan sát tiến độ tăng.
5. Có thể nhấn **Tạm dừng**, sau đó **Tiếp tục học tập**.
6. Sau 12 giây thực hiện, giấy chứng nhận sẽ xuất hiện. Nhấn **Tiếp tục hành trình** để đóng thông báo.
7. Chọn mục tiêu khác hoặc **Đặt lại phiên học** để trải nghiệm lại.

Muốn học theo thời lượng thực tế, chọn **Đổi chế độ**. Thao tác này sẽ đặt lại tiến độ của các mục tiêu.

## Đối chiếu yêu cầu đề bài

| Yêu cầu | Nội dung triển khai |
| :--- | :--- |
| Theo dõi mục tiêu học tập hoặc rèn luyện | Ba mục tiêu phù hợp ngành CNTT |
| Có thẻ tiến độ, nút bắt đầu, thông báo hoàn thành | ProgressCard, ActionButton, AnimatedMessage |
| Thành phần xuất hiện, di chuyển hoặc phóng to khi nhấn | Dòng trạng thái xuất hiện, nút co giãn, giấy chứng nhận trượt lên/phóng to |
| Tách ba component | Ba file component riêng biệt |
| Link Expo, tên bài nộp AnimateApp | [Expo Snack – AnimateApp](https://snack.expo.dev/@lengockhoi0601/animateapp) |
| Mô tả code và hình ảnh thay đổi giao diện | Code Animation và 8 ảnh minh chứng trong README |

## Phạm vi ứng dụng

Ứng dụng tập trung vào thiết kế giao diện, trạng thái và Animation của React Native. Tiến độ được duy trì trong phiên hiện tại, chưa có chức năng lưu vĩnh viễn sau khi tải lại. Không yêu cầu backend hay thư viện bên ngoài.

---

<div align="center">

**KHOI ANIMATEAPP**

*Every Step Matters.*

**Lê Ngọc Khôi · CDCNTT18B16**

Bài 2 · Bài tập 5 · React Native

[Trải nghiệm ứng dụng trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/animateapp)

</div>
