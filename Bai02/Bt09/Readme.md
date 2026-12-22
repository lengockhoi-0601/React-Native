<div align="center">

# 🌿 KhoiForest.
### THE KNOWLEDGE GARDEN · ULTIMATE 2.0

*Plant words. Grow knowledge.*

**Gieo từ vựng – Ươm mầm tri thức**

![React Native](https://img.shields.io/badge/React_Native-214F3B?style=for-the-badge&logo=react&logoColor=white)
![Expo Snack](https://img.shields.io/badge/Expo_Snack-315834?style=for-the-badge&logo=expo&logoColor=white)
![Animated API](https://img.shields.io/badge/Animated_API-527A55?style=for-the-badge)
![Version](https://img.shields.io/badge/Ultimate-2.0.0-B9D39A?style=for-the-badge&labelColor=214F3B)

<a href="https://snack.expo.dev/@lengockhoi0601/flashcardapp">
  <img src="https://img.shields.io/badge/🌱_TRẢI_NGHIỆM_ỨNG_DỤNG-MỞ_EXPO_SNACK-214F3B?style=for-the-badge" alt="Mở FlashCardApp trên Expo Snack">
</a>

**Lê Ngọc Khôi · CDCNTT18B16**

Bài 2 – Xây dựng giao diện ứng dụng với React Native  
Bài tập 9 – Ứng dụng Flashcard học từ vựng

[Giới thiệu](#-giới-thiệu) · [Chức năng](#-chức-năng) · [Component & code](#-component-bắt-buộc-và-minh-chứng) · [Trải nghiệm](#-trải-nghiệm-ứng-dụng)

</div>

---

## 🌱 Giới thiệu

**KhoiForest** là ứng dụng học từ vựng tiếng Anh do Lê Ngọc Khôi thực hiện, lấy cảm hứng từ một khu vườn tri thức cá nhân. Mỗi từ vựng là một hạt giống; khi người học ghi nhớ thêm từ mới, cây trong khu vườn dần phát triển.

Ứng dụng sử dụng **React Native** để xây dựng giao diện và **Animated API** để tạo hiệu ứng lật Flashcard 3D, chuyển màn hình, cập nhật thanh tiến độ và chúc mừng khi hoàn thành một bộ từ vựng.

| Thông tin | Chi tiết |
| :--- | :--- |
| 👨‍💻 Sinh viên | **Lê Ngọc Khôi** |
| 🎓 MSSV | **CDCNTT18B16** |
| 📚 Bài thực hành | Bài 2 · Bài tập 9 |
| 📱 Tên ứng dụng nộp bài | **FlashCardApp** |
| 🌿 Thương hiệu | **KhoiForest – The Knowledge Garden** |
| ✨ Phiên bản | Ultimate 2.0.0 |
| 📂 Thư mục bài nộp | `React-Native/Bai02/Bt09` |
| 🔗 Expo Snack | [Mở FlashCardApp](https://snack.expo.dev/@lengockhoi0601/flashcardapp) |

<div align="center">

<table>
  <tr>
    <td align="center"><strong>Màn hình khởi động</strong><br><img src="images/01_Splash.png" width="245" alt="Splash Screen KhoiForest"></td>
    <td align="center"><strong>Người làm vườn</strong><br><img src="images/11_Profile.png" width="245" alt="Trang cá nhân Lê Ngọc Khôi"></td>
  </tr>
</table>

</div>

Màn hình khởi động sử dụng hiệu ứng xuất hiện logo và tự chuyển vào trang chủ sau **3 giây**. Thông tin sinh viên được tích hợp trực tiếp vào trang cá nhân, tạo dấu ấn riêng cho sản phẩm.

---

## 🍃 Hệ thống nhận diện giao diện

KhoiForest được thiết kế theo phong cách **Forest Learning Premium**, kết hợp nền kem dịu mắt, xanh rừng và màu lá non. Giao diện sử dụng hệ thống màu chung, các thẻ bo góc và minh họa cây được xây dựng bằng React Native Views.

<div align="center">

| ![Forest](https://img.shields.io/badge/Forest-214F3B-214F3B?style=flat-square) | ![Sprout](https://img.shields.io/badge/Sprout-B9D39A-B9D39A?style=flat-square) | ![Cream](https://img.shields.io/badge/Cream-F4F3E9-F4F3E9?style=flat-square&labelColor=586C5D) | ![Leaf](https://img.shields.io/badge/Leaf-246B43-246B43?style=flat-square) | ![Earth](https://img.shields.io/badge/Earth-8A541D-8A541D?style=flat-square) |
| :---: | :---: | :---: | :---: | :---: |
| Xanh rừng | Mầm non | Nền kem | Ghi nhớ | Ôn tập |

</div>

- **Forest Light:** nền kem và xanh lá, ưu tiên khả năng đọc từ vựng.
- **Forest Dark:** nền rừng sâu, màu chữ sáng, tiết chế độ chói.
- **Botanical illustration:** cây thay đổi theo tiến độ, không cần thư viện hình ảnh bên ngoài.
- **Micro-interaction:** hiệu ứng thu nhỏ khi nhấn thẻ, lật 3D và chuyển động cây.

---

## 📚 Chức năng

<div align="center">

| 6 chủ đề | 60 từ vựng | 5 component bắt buộc | 2 mặt Flashcard |
| :---: | :---: | :---: | :---: |
| 🌳 | 🌱 | 🧩 | 🔄 |

</div>

### Bộ từ vựng

| Chủ đề | Số từ | Nội dung |
| :--- | :---: | :--- |
| ✈️ Travel | 10 | Du lịch |
| 💻 Technology | 10 | Công nghệ |
| 🎓 Education | 10 | Học tập |
| 🏡 Daily Life | 10 | Cuộc sống |
| 🍜 Food & Drinks | 10 | Ẩm thực |
| 💼 Career | 10 | Nghề nghiệp |
| **Tổng cộng** | **60** | Tiếng Anh, phiên âm IPA, nghĩa tiếng Việt, loại từ và ví dụ |

### Yêu cầu bài thực hành

| Yêu cầu của đề bài | Thành phần thực hiện |
| :--- | :--- |
| ✅ Màn hình chọn bộ từ vựng | `HomeScreen` · `DeckCard` |
| ✅ Flashcard tiếng Anh – tiếng Việt | `Flashcard` |
| ✅ Nhấn để lật thẻ bằng Animated API | `Animated.timing` · `rotateY` |
| ✅ Tiếp theo và Quay lại | `StudyControls` |
| ✅ Hiển thị tiến độ, ví dụ 3/10 | `ProgressBar` |
| ✅ Hiệu ứng hoàn thành bộ từ | `ResultSummary` · `Animated.parallel` |
| ✅ Đã nhớ và Cần ôn tập | `StudyControls` · `App.js` |

### Tính năng mở rộng

- Khu vườn 6 cây phát triển theo số từ đã ghi nhớ.
- Tìm kiếm từ vựng Anh – Việt, lọc theo trạng thái và yêu thích.
- Trắc nghiệm 10 câu ngẫu nhiên, phản hồi đúng/sai và kết quả bài làm.
- Ôn tập riêng các từ được đánh dấu Cần ôn tập; học với thứ tự xáo trộn.
- Mục tiêu học mỗi ngày, chuỗi ngày học, XP, thống kê và huy hiệu.
- Lịch sử học tập, chế độ sáng/tối và thiết lập cá nhân.

> Phát âm và lưu tiến độ lâu dài sử dụng API sẵn có của trình duyệt Web khi được hỗ trợ. Trên Android/iOS, dữ liệu học tập được giữ trong phiên chạy hiện tại.

---

## 🌳 Hành trình học tập

```text
Splash Screen
      ↓
Chọn bộ từ vựng ───→ Chi tiết chủ đề
      ↓
Flashcard tiếng Anh ←→ Flashcard tiếng Việt
      ↓
Đã nhớ 🌱 hoặc Cần ôn tập 💧
      ↓
Tiếp theo / Quay lại
      ↓
Hoàn thành bộ từ → Kết quả → Cập nhật khu vườn
                                ↓
                          Ôn tập lại
```

Ứng dụng phân biệt rõ **vị trí thẻ trong lượt học** và **tỷ lệ ghi nhớ thực tế**. Người học phải chọn *Đã nhớ* hoặc *Cần ôn tập* trước khi chuyển sang thẻ tiếp theo để tránh hoàn thành một bộ từ khi chưa đánh giá.

---

## 🧩 Component bắt buộc và minh chứng

Các đoạn code dưới đây được trích từ những thành phần chính của KhoiForest và trình bày lại cho dễ đọc. Hình ảnh minh chứng được lưu trong thư mục `images/`.

### 1. DeckCard – Chọn bộ từ vựng và thay đổi cây

📄 [`components/DeckCard.js`](components/DeckCard.js)

Component hiển thị tên chủ đề, số lượng từ, tiến độ ghi nhớ và cây tương ứng. Hiệu ứng `Animated.spring()` tạo chuyển động nhẹ khi người dùng nhấn thẻ.

```jsx
const progress = Math.round(
  learnedCount / Math.max(1, deck.words.length) * 100
);

const scale = useRef(new Animated.Value(1)).current;

const animate = (toValue) =>
  Animated.spring(scale, {
    toValue,
    friction: 6,
    useNativeDriver: Platform.OS !== 'web',
  }).start();
```

```jsx
<Animated.View style={{ flex: 1, transform: [{ scale }] }}>
  <Pressable
    onPress={() => onPress(deck)}
    onPressIn={() => animate(0.96)}
    onPressOut={() => animate(1)}
  >
    <BotanicalPlant variant={deck.id} progress={progress} size={64} />
    <Text>{deck.title}</Text>
    <Text>Đã nhớ {learnedCount}/{deck.words.length}</Text>
    <ThinTrack value={progress} />
  </Pressable>
</Animated.View>
```

<div align="center">

<table>
  <tr>
    <td align="center"><strong>Danh sách bộ từ</strong><br><img src="images/02_Home.png" width="235" alt="Trang chủ chọn bộ từ vựng"></td>
    <td align="center"><strong>Chi tiết chủ đề</strong><br><img src="images/03_DeckDetail.png" width="235" alt="Chi tiết bộ từ vựng Technology"></td>
    <td align="center"><strong>Thay đổi sau khi học</strong><br><img src="images/12_DeckCardProgress.png" width="235" alt="DeckCard cập nhật tiến độ ghi nhớ"></td>
  </tr>
</table>

</div>

**Sự thay đổi giao diện:** khi người học ghi nhớ từ vựng, giá trị tiến độ, thanh ghi nhớ và hình dạng cây được cập nhật. Khi nhấn DeckCard, thẻ co nhẹ rồi trở về kích thước ban đầu.

---

### 2. Flashcard – Hiệu ứng lật 3D 180°

📄 [`components/Flashcard.js`](components/Flashcard.js)

Flashcard gồm hai mặt độc lập. Mặt trước hiển thị từ tiếng Anh và phiên âm; mặt sau hiển thị nghĩa tiếng Việt, loại từ, câu ví dụ và bản dịch.

```jsx
const rotation = useRef(
  new Animated.Value(flipped ? 180 : 0)
).current;

const first = useRef(true);

useEffect(() => {
  if (first.current) {
    first.current = false;
    return;
  }

  setBusy(true);

  const animation = Animated.timing(rotation, {
    toValue: flipped ? 180 : 0,
    duration: 430,
    useNativeDriver: Platform.OS !== 'web',
  });

  animation.start(({ finished }) => {
    if (finished) setBusy(false);
  });

  return () => animation.stop();
}, [flipped, rotation]);
```

```jsx
const frontR = rotation.interpolate({
  inputRange: [0, 180],
  outputRange: ['0deg', '180deg'],
});

const backR = rotation.interpolate({
  inputRange: [0, 180],
  outputRange: ['180deg', '360deg'],
});

const frontO = rotation.interpolate({
  inputRange: [0, 89, 90, 180],
  outputRange: [1, 1, 0, 0],
});

const backO = rotation.interpolate({
  inputRange: [0, 89, 90, 180],
  outputRange: [0, 0, 1, 1],
});

// Áp dụng trên Animated.View của hai mặt thẻ
// transform: [{ perspective: 1000 }, { rotateY: frontR }]
// transform: [{ perspective: 1000 }, { rotateY: backR }]
```

<div align="center">

<table>
  <tr>
    <td align="center"><strong>Trước khi lật – English</strong><br><img src="images/04_FlashcardFront.png" width="260" alt="Mặt trước Flashcard tiếng Anh"></td>
    <td align="center"><strong>Sau khi lật – Tiếng Việt</strong><br><img src="images/05_FlashcardBack.png" width="260" alt="Mặt sau Flashcard nghĩa tiếng Việt"></td>
  </tr>
</table>

</div>

**Sự thay đổi giao diện:** khi chạm thẻ, `rotation` thay đổi từ 0 đến 180 hoặc ngược lại. Kết hợp `rotateY`, `perspective`, opacity và `backfaceVisibility: 'hidden'` giúp đổi mặt thẻ theo hiệu ứng 3D.

---

### 3. ProgressBar – Thanh tiến độ động

📄 [`components/ProgressBar.js`](components/ProgressBar.js) · [`screens/StudyScreen.js`](screens/StudyScreen.js)

Thanh tiến độ nhận vị trí thẻ hiện tại và tổng số thẻ qua props, không sử dụng giá trị cố định.

```jsx
const value = total
  ? Math.max(0, Math.min(1, current / total))
  : 0;

const anim = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const animation = Animated.timing(anim, {
    toValue: value,
    duration: 350,
    useNativeDriver: false,
  });

  animation.start();
  return () => animation.stop();
}, [value, anim]);
```

```jsx
<Animated.View
  style={{
    height: '100%',
    backgroundColor: color || t.primary,
    width: anim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0%', '100%'],
    }),
  }}
/>

// Tại StudyScreen
<ProgressBar
  current={index + 1}
  total={words.length}
  label="Vị trí thẻ"
/>
```

<div align="center">

<table>
  <tr>
    <td align="center"><strong>Tiến độ ban đầu</strong><br><img src="images/04_FlashcardFront.png" width="245" alt="Tiến độ ở thẻ đầu tiên"></td>
    <td align="center"><strong>Tiến độ đã thay đổi</strong><br><img src="images/06_ProgressBar.png" width="245" alt="Thanh tiến độ Flashcard sau khi chuyển thẻ"></td>
  </tr>
</table>

</div>

**Sự thay đổi giao diện:** khi người dùng nhấn Tiếp theo hoặc Quay lại, giá trị `index` thay đổi, bộ đếm và chiều rộng thanh tiến độ chuyển động theo dữ liệu mới. `useNativeDriver: false` được chọn vì hiệu ứng thay đổi thuộc tính chiều rộng.

---

### 4. StudyControls – Điều hướng và đánh giá

📄 [`components/StudyControls.js`](components/StudyControls.js) · [`App.js`](App.js)

Người học đánh giá mức độ ghi nhớ thông qua hai trạng thái: **Đã nhớ** (`known`) và **Cần ôn tập** (`review`). Phiên bản hoàn thiện yêu cầu chọn một trạng thái trước khi chuyển thẻ.

```jsx
const hasRating =
  rating === 'known' || rating === 'review';

<Pressable
  accessibilityState={{ selected: rating === item.id }}
  onPress={() => onRate(item.id)}
  style={{
    borderWidth: 2,
    borderColor:
      rating === item.id ? item.ink : 'transparent',
    backgroundColor: item.bg,
  }}
>
  <Text>
    {rating === item.id ? '✓ Đã chọn' : item.sub}
  </Text>
</Pressable>
```

```jsx
<Button
  variant="secondary"
  disabled={isFirst}
  onPress={onPrevious}
>
  ‹ Quay lại
</Button>

<Button
  disabled={!hasRating}
  onPress={onNext}
>
  {isLast ? 'Hoàn thành ✓' : 'Tiếp theo ›'}
</Button>
```

Trong `App.js`, trạng thái được ghi vào lượt học và tiến độ tổng thể:

```jsx
setSession((previous) => ({
  ...previous,
  ratings: {
    ...previous.ratings,
    [id]: rating,
  },
}));

setProgress((previous) =>
  markWord(previous, id, rating)
);
```

Khi thực hiện `next()`, ứng dụng cũng kiểm tra trạng thái ở lớp xử lý:

```javascript
const currentRating = session.ratings[currentWord.id];

if (
  currentRating !== 'known' &&
  currentRating !== 'review'
) {
  return;
}
```

<div align="center">

<table>
  <tr>
    <td align="center"><strong>Chưa đánh giá</strong><br><img src="images/06_ProgressBar.png" width="245" alt="Thẻ chưa được đánh giá"></td>
    <td align="center"><strong>Đã chọn trạng thái</strong><br><img src="images/07_StudyControls.png" width="245" alt="Nút đánh giá và điều hướng sau khi chọn"></td>
  </tr>
</table>

</div>

**Sự thay đổi giao diện:** nút đã chọn có viền nổi bật và dấu xác nhận. Sau khi đánh giá, người học có thể chuyển thẻ. Các từ cần ôn được lưu riêng để luyện tập lại.

---

### 5. ResultSummary – Hiệu ứng hoàn thành và thống kê

📄 [`components/ResultSummary.js`](components/ResultSummary.js)

Sau khi đã đánh giá toàn bộ bộ từ, ứng dụng hiển thị kết quả và hiệu ứng cây xuất hiện cùng những chiếc lá rơi.

```javascript
const known = words.filter(
  (word) => ratings[word.id] === 'known'
).length;

const review = words.filter(
  (word) => ratings[word.id] === 'review'
).length;

const unmarked = words.length - known - review;

const percent = Math.round(
  known / Math.max(1, words.length) * 100
);
```

```jsx
const pop = useRef(new Animated.Value(0.2)).current;
const leaves = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const animation = Animated.parallel([
    Animated.spring(pop, {
      toValue: 1,
      friction: 4,
      useNativeDriver: Platform.OS !== 'web',
    }),
    Animated.timing(leaves, {
      toValue: 1,
      duration: 2100,
      useNativeDriver: Platform.OS !== 'web',
    }),
  ]);

  animation.start();
  return () => animation.stop();
}, [pop, leaves]);
```

<div align="center">

<img src="images/08_ResultSummary.png" width="310" alt="Kết quả học tập và hiệu ứng hoàn thành">

<strong>🌿 Thu hoạch tri thức!</strong>

</div>

**Sự thay đổi giao diện:** sau thẻ cuối cùng, ứng dụng chuyển sang màn hình kết quả, phát hiệu ứng hoàn thành và hiển thị tỷ lệ ghi nhớ. Ví dụ, nếu đánh dấu 8/10 từ là Đã nhớ và 2 từ là Cần ôn tập, tỷ lệ ghi nhớ của lượt học là 80%. Người học có thể ôn lại các từ chưa nhớ hoặc về trang chủ.

---

## 🌻 Khu vườn tri thức và ôn tập

Khu vườn là điểm tạo nên bản sắc riêng của KhoiForest. Mỗi chủ đề có cây và tỷ lệ ghi nhớ độc lập; từ cần ôn tập được gom theo chủ đề.

<div align="center">

<table>
  <tr>
    <td align="center"><strong>🌳 Khu vườn tương tác</strong><br><img src="images/09_Garden.png" width="260" alt="Khu vườn 6 cây với tiến độ từng chủ đề"></td>
    <td align="center"><strong>💧 Chăm sóc mầm cây</strong><br><img src="images/10_Review.png" width="260" alt="Danh sách từ vựng cần ôn tập"></td>
  </tr>
</table>

</div>

Các giai đoạn phát triển của cây:

| 🫘 Hạt giống | 🌱 Nảy mầm | 🌿 Lá non | 🪴 Phát triển | 🌳 Trưởng thành |
| :---: | :---: | :---: | :---: | :---: |
| 0% | 25% | 50% | 75% | 100% |

Cơ chế này liên kết tiến độ học với sự phát triển trực quan của khu vườn, tạo động lực duy trì thói quen học tập.

---

## 🛠️ Công nghệ sử dụng

| Công nghệ | Ứng dụng trong dự án |
| :--- | :--- |
| React Native | Xây dựng các màn hình và component giao diện |
| Expo Snack | Viết mã và chạy trực tuyến |
| Animated API | Hiệu ứng lật thẻ, chuyển trang, tiến độ và chúc mừng |
| React Hooks | Quản lý trạng thái, tham chiếu và vòng đời |
| StyleSheet & Flexbox | Thiết kế bố cục, bo góc, hệ thống màu |
| React Context | Chia sẻ theme sáng/tối |
| Web Speech API | Phát âm từ vựng trên trình duyệt hỗ trợ |
| localStorage | Lưu tiến độ trên trình duyệt khi khả dụng |

## 📂 Cấu trúc thư mục

```text
React-Native/
└── Bai02/
    └── Bt09/
        ├── App.js
        ├── components/
        │   ├── BotanicalPlant.js
        │   ├── BottomNav.js
        │   ├── DeckCard.js
        │   ├── Flashcard.js
        │   ├── PlantGrowth.js
        │   ├── ProgressBar.js
        │   ├── ResultSummary.js
        │   ├── StudyControls.js
        │   └── UI.js
        ├── constants/
        │   └── theme.js
        ├── data/
        │   └── vocabulary.js
        ├── screens/
        │   ├── SplashScreen.js
        │   ├── HomeScreen.js
        │   ├── GardenScreen.js
        │   ├── DeckDetailScreen.js
        │   ├── StudyScreen.js
        │   ├── ResultScreen.js
        │   ├── ReviewScreen.js
        │   ├── LibraryScreen.js
        │   ├── QuizScreen.js
        │   ├── StatisticsScreen.js
        │   ├── HistoryScreen.js
        │   └── ProfileScreen.js
        ├── utils/
        │   └── studyState.js
        ├── images/
        │   ├── 01_Splash.png
        │   ├── 02_Home.png
        │   ├── 03_DeckDetail.png
        │   ├── 04_FlashcardFront.png
        │   ├── 05_FlashcardBack.png
        │   ├── 06_ProgressBar.png
        │   ├── 07_StudyControls.png
        │   ├── 08_ResultSummary.png
        │   ├── 09_Garden.png
        │   ├── 10_Review.png
        │   ├── 11_Profile.png
        │   └── 12_DeckCardProgress.png
        ├── package.json
        └── Readme.md
```

---

## 🚀 Trải nghiệm ứng dụng

1. Mở **[FlashCardApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/flashcardapp)**.
2. Chọn **Web** hoặc thiết bị mô phỏng được Expo Snack hỗ trợ.
3. Chọn một bộ từ vựng, nhấn Bắt đầu học.
4. Chạm thẻ để lật, chọn trạng thái ghi nhớ và chuyển sang thẻ tiếp theo.
5. Hoàn thành lượt học để xem kết quả và cập nhật khu vườn.

Dự án sử dụng các thành phần React Native có sẵn, không yêu cầu cài thêm thư viện chỉ để trải nghiệm trên Snack.

## ✅ Kịch bản kiểm thử

| Mã | Thao tác | Kết quả mong đợi |
| :---: | :--- | :--- |
| TC01 | Chọn Technology | Mở bộ từ vựng có 10 thẻ |
| TC02 | Chạm Flashcard | Lật qua lại giữa hai mặt Anh – Việt |
| TC03 | Chuyển thẻ hoặc quay lại | Bộ đếm và thanh tiến độ cập nhật |
| TC04 | Chưa chọn trạng thái ghi nhớ | Nút Tiếp theo bị khóa |
| TC05 | Chọn Đã nhớ | Cập nhật số từ ghi nhớ và tiến độ cây |
| TC06 | Chọn Cần ôn tập | Từ xuất hiện trong tab Ôn tập |
| TC07 | Hoàn thành toàn bộ bộ từ | Kết quả, phần trăm và hiệu ứng hoàn thành |
| TC08 | Về trang chủ, mở khu vườn | DeckCard và cây hiển thị tiến độ mới |
| TC09 | Ôn lại từ và đánh dấu Đã nhớ | Cập nhật lại tiến độ và danh sách ôn |
| TC10 | Đổi theme, tìm từ, làm quiz | Giao diện và trạng thái chức năng cập nhật |

---

## 👨‍💻 Tác giả

<div align="center">

**LÊ NGỌC KHÔI**

MSSV: **CDCNTT18B16**  
Sinh viên · React Native Project

![Designed with care](https://img.shields.io/badge/Designed_%26_Developed_by-Lê_Ngọc_Khôi-214F3B?style=for-the-badge&labelColor=315834)

> *Một từ vựng hôm nay, một mầm xanh ngày mai.*

🌱 **KhoiForest Ultimate 2.0 – Plant words. Grow knowledge.**

</div>
