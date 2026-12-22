<div align="center">

# 🧭 KHOI. ADVENTURE

### ULTIMATE PREMIUM · 2.0

**ĐI XA HƠN — KHÁM PHÁ NHIỀU HƠN.**

Ứng dụng khám phá địa điểm du lịch Việt Nam

**TravellingApp · React Native · Expo Snack · Bài 02 — Bt08**

[**▶ TRẢI NGHIỆM ỨNG DỤNG TRÊN EXPO SNACK**](https://snack.expo.dev/@lengockhoi0601/travellingapp)

| 🌿 12 điểm đến | 🧭 7 màn hình | 🧩 5 component bắt buộc |
| :---: | :---: | :---: |

<img src="images/01_TrangChu.png" alt="KHOI. ADVENTURE — Trang chủ" width="100%">

</div>

---

## 👋 01 · Dấu ấn cá nhân

| Thông tin | Chi tiết |
| :--- | :--- |
| **Sinh viên** | Lê Ngọc Khôi |
| **Mã số sinh viên** | CDCNTT18B16 |
| **Bài thực hành** | Bài tập 8 — Ứng dụng khám phá địa điểm du lịch |
| **Nội dung** | Bài 02 — Xây dựng giao diện ứng dụng với React Native |
| **Tên bài nộp** | TravellingApp |
| **Thương hiệu** | KHOI. ADVENTURE — Ultimate Premium 2.0 |
| **Nền tảng** | Expo Snack · SDK 54 |
| **GitHub** | [lengockhoi-0601](https://github.com/lengockhoi-0601) |
| **Expo** | [Mở TravellingApp](https://snack.expo.dev/@lengockhoi0601/travellingapp) |

> KHOI. ADVENTURE được thiết kế như một cuốn sổ hành trình số dành riêng cho người yêu khám phá. Em lựa chọn phong cách Adventure Explorer với màu xanh rừng, cam đất và nền kem để tạo cảm giác gần gũi thiên nhiên, hiện đại và nhất quán. Từ trang chủ đến bộ sưu tập yêu thích và hồ sơ cá nhân, ứng dụng mang dấu ấn riêng của em thay vì chỉ dừng ở một giao diện bài thực hành cơ bản.

**Mục tiêu:** Tổ chức nhiều khu vực chức năng bằng component tái sử dụng, kết hợp Tab Navigation, Drawer Navigation và Stack Navigation, đồng thời thực hành FlatList, Flexbox và quản lý trạng thái dùng chung.

---

## 🏔️ 02 · Hành trình khám phá

| 🧭 Khám phá | ♡ Bộ sưu tập | 📅 Kế hoạch | 👤 Explorer Passport |
| :--- | :--- | :--- | :--- |
| Banner, tìm kiếm, danh mục và bộ lọc | Lưu địa điểm muốn đến và đánh dấu đã đến | Lập, sửa và quản lý kế hoạch | Hồ sơ, thống kê và thành tích cá nhân |

### 12 địa điểm du lịch

| Miền Bắc | Miền Trung | Miền Nam | Tây Nguyên |
| :--- | :--- | :--- | :--- |
| Hà Giang | Nha Trang | Phú Quốc | Đà Lạt |
| Sa Pa | Hội An | | |
| Vịnh Hạ Long | Đà Nẵng | | |
| Tràng An | Phong Nha | | |
| | Mũi Né | | |
| | Huế | | |

<table>
<tr>
<td width="50%"><img src="images/02_DanhSachDiaDiem.png" width="100%" alt="Danh sách địa điểm phần 1"><br><b>Danh sách địa điểm — Phần 1</b></td>
<td width="50%"><img src="images/03_DanhSachDiaDiem_2.png" width="100%" alt="Danh sách địa điểm phần 2"><br><b>Danh sách địa điểm — Phần 2</b></td>
</tr>
</table>

Ứng dụng có 12 địa điểm, vượt yêu cầu tối thiểu 6 địa điểm. Các thẻ được bố trí theo chiều rộng vùng nội dung để giao diện dễ đọc và không bị dàn trải.

---

## 🧩 03 · Component & giao diện minh chứng

Các đoạn mã dưới đây tập trung vào cách tích hợp component, truyền props, liên kết dữ liệu và cập nhật giao diện. Mã triển khai đầy đủ của từng component nằm trong thư mục `components/`.

### 3.1 — TravelHeader

**Mã nguồn:** [components/TravelHeader.js](components/TravelHeader.js) · [components/ScreenUI.js](components/ScreenUI.js)

Thanh đầu trang nhận diện thương hiệu, hiển thị thông tin cá nhân và cung cấp các lối tắt. Component dùng chung giữa các màn hình; nút menu xuất hiện khi vùng hiển thị nhỏ.

```jsx
<TravelHeader
  onMenuPress={width < 1024
    ? () => navigation.dispatch(DrawerActions.openDrawer())
    : undefined}
  onProfilePress={() => fromDrawer
    ? navigation.navigate('MainTabs', { screen: 'Profile' })
    : navigation.navigate('Profile')}
  onFavoritesPress={() => fromDrawer
    ? navigation.navigate('MainTabs', { screen: 'Favorites' })
    : navigation.navigate('Favorites')}
  showGreeting={false}
  {...props}
/>
```

Tại Trang chủ, lời chào được cá nhân hóa:

```jsx
<Header
  navigation={navigation}
  showGreeting
  title="Hành trình mới đang chờ bạn."
  subtitle={`Xin chào ${profile?.shortName || STUDENT.shortName}! Sẵn sàng khám phá Việt Nam?`}
/>
```

<img src="images/01_TrangChu.png" alt="TravelHeader và banner tại Trang chủ" width="100%">

**Kết quả:** Logo, lời chào, nút yêu thích, avatar và banner tạo nên giao diện mở đầu thống nhất với thương hiệu.

### 3.2 — DestinationCard

**Mã nguồn:** [components/DestinationCard.js](components/DestinationCard.js) · [screens/HomeScreen.js](screens/HomeScreen.js)

Mỗi thẻ trình bày ảnh, tên địa điểm, vị trí, đánh giá, thời gian, độ khó, chi phí minh họa và thao tác mở chi tiết.

```jsx
const openDetail = (item) =>
  navigation.navigate('Detail', { id: item.id });

// Trong phần render của mỗi hàng:
<DestinationCard item={item} onPress={openDetail}/>
```

- `item`: dữ liệu địa điểm được truyền vào thẻ.
- `onPress`: callback mở màn hình chi tiết theo ID.
- Thẻ được tái sử dụng trong Trang chủ và phần gợi ý tại màn hình Chi tiết.

<img src="images/02_DanhSachDiaDiem.png" alt="DestinationCard được hiển thị theo lưới" width="100%">

**Kết quả:** Danh sách địa điểm có cấu trúc thống nhất, dễ so sánh và dễ thao tác.

### 3.3 — CategoryList

**Mã nguồn:** [components/CategoryList.js](components/CategoryList.js) · [screens/HomeScreen.js](screens/HomeScreen.js)

```jsx
const [category, setCategory] = useState('all');

<CategoryList
  selectedCategory={category}
  onSelect={setCategory}
/>
```

Điều kiện lọc theo danh mục trong `HomeScreen`:

```js
(category === 'all' || item.category === category)
```

Khi người dùng đổi danh mục, trạng thái `category` thay đổi, danh sách được tính lại bằng `useMemo` và các thẻ được cập nhật.

<img src="images/04_LocDanhMuc.png" alt="Danh mục đã chọn và kết quả lọc" width="100%">

**Kết quả:** Giao diện chuyển từ danh sách tổng hợp sang danh sách phù hợp với danh mục đang chọn.

### 3.4 — FavoriteCard

**Mã nguồn:** [components/FavoriteCard.js](components/FavoriteCard.js) · [screens/FavoritesScreen.js](screens/FavoritesScreen.js)

```jsx
const { theme, favorites, favoriteCount, isVisited, clearFavorites } = useApp();

const filtered = useMemo(() =>
  favorites.filter((item) => filter === 'all' ||
    (filter === 'visited' ? isVisited(item.id) : !isVisited(item.id))),
  [favorites, filter, isVisited]);

<FavoriteCard
  item={item}
  onPress={(destination) =>
    navigation.navigate('Detail', { id: destination.id })}
/>
```

Ví dụ xử lý lưu hoặc bỏ yêu thích ở màn hình chi tiết:

```jsx
<Action
  title={saved ? 'Bỏ yêu thích' : 'Lưu yêu thích'}
  icon={saved ? 'heart' : 'heart-outline'}
  variant={saved ? 'secondary' : 'accent'}
  onPress={() => toggleFavorite(id)}
/>
```

<img src="images/06_YeuThich.png" alt="Bộ sưu tập yêu thích và FavoriteCard" width="100%">

**Kết quả:** Các địa điểm đã lưu được cập nhật trong bộ sưu tập; số lượng yêu thích đồng bộ với thanh điều hướng.

### 3.5 — ProfileInfo

**Mã nguồn:** [components/ProfileInfo.js](components/ProfileInfo.js) · [screens/ProfileScreen.js](screens/ProfileScreen.js)

```jsx
const { theme, profile, trips, updateTrip, removeTrip, visited, visitedCount } = useApp();

<Heading
  title="Hồ sơ nhà thám hiểm."
  subtitle={`Không gian riêng của ${profile.name}.`}
/>
<ProfileInfo/>
```

Component dành riêng cho thông tin cá nhân và tiến độ khám phá. Hồ sơ dùng dữ liệu chung để hiển thị tên, avatar, thông tin sinh viên và các thống kê; màn hình Cá nhân còn tổ chức khu vực kế hoạch chuyến đi.

<img src="images/07_CaNhan.png" alt="ProfileInfo và hồ sơ cá nhân" width="100%">

**Kết quả:** Trang Cá nhân thể hiện danh tính Lê Ngọc Khôi và quá trình khám phá trong ứng dụng.

---

## 🧭 04 · Hệ thống điều hướng

**Mã nguồn:** [navigation/AppNavigator.js](navigation/AppNavigator.js)

Ứng dụng kết hợp cả ba kiểu Navigation theo cấu trúc phân cấp:

```text
NavigationContainer
└── Native Stack Navigator
    ├── MainDrawer
    │   ├── MainTabs
    │   │   ├── Home       → Trang chủ
    │   │   ├── Favorites  → Yêu thích
    │   │   └── Profile    → Cá nhân
    │   ├── About          → Giới thiệu
    │   ├── Settings       → Cài đặt
    │   └── Contact        → Liên hệ
    └── Detail             → Chi tiết địa điểm
```

### 4.1 — Tab Navigation

```jsx
const Tab = createBottomTabNavigator();

const tabs = [
  { name: 'Home', label: 'Trang chủ', icon: 'compass-outline', active: 'compass', component: HomeScreen },
  { name: 'Favorites', label: 'Yêu thích', icon: 'heart-outline', active: 'heart', component: FavoritesScreen },
  { name: 'Profile', label: 'Cá nhân', icon: 'person-outline', active: 'person', component: ProfileScreen },
];

// Bên trong Tab.Navigator:
{tabs.map((item) => (
  <Tab.Screen key={item.name}
    name={item.name}
    component={item.component}
    options={{
      title: item.label,
      tabBarBadge: item.name === 'Favorites' && favoriteCount > 0
        ? favoriteCount : undefined,
    }}/>
))}
```

Ba tab giúp truy cập nhanh khu vực Trang chủ, Yêu thích và Cá nhân; badge hiển thị số địa điểm được lưu.

<table>
<tr>
<td width="50%"><img src="images/06_YeuThich.png" alt="Tab Yêu thích" width="100%"><br><b>Tab Yêu thích</b></td>
<td width="50%"><img src="images/07_CaNhan.png" alt="Tab Cá nhân" width="100%"><br><b>Tab Cá nhân</b></td>
</tr>
</table>

### 4.2 — Drawer Navigation

```jsx
const Drawer = createDrawerNavigator();

const extras = [
  { name: 'About', label: 'Giới thiệu', icon: 'information-circle-outline', active: 'information-circle', component: AboutScreen },
  { name: 'Settings', label: 'Cài đặt', icon: 'settings-outline', active: 'settings', component: SettingsScreen },
  { name: 'Contact', label: 'Liên hệ', icon: 'mail-outline', active: 'mail', component: ContactScreen },
];

<Drawer.Navigator initialRouteName="MainTabs" defaultStatus="closed"
  drawerContent={(props) => <DrawerContent {...props}/>}
  screenOptions={{
    headerShown: false,
    drawerType: desktop ? 'permanent' : 'front',
    drawerPosition: 'left',
    swipeEnabled: !desktop,
  }}>
  <Drawer.Screen name="MainTabs" component={MainTabs}/>
  {extras.map((item) => (
    <Drawer.Screen key={item.name} name={item.name}
      component={item.component} options={{ title: item.label }}/>
  ))}
</Drawer.Navigator>
```

Desktop sử dụng sidebar cố định; màn hình nhỏ sử dụng menu trượt. Cấu hình Drawer được rút gọn ở trên để minh họa cơ chế điều hướng và không phải toàn bộ file.

<img src="images/08_DrawerNavigation.png" alt="Drawer Navigation trên giao diện Desktop" width="100%">

<table>
<tr>
<td width="50%"><img src="images/09_GioiThieu.png" width="100%" alt="Giới thiệu"><br><b>Giới thiệu</b> — Câu chuyện dự án và công nghệ.</td>
<td width="50%"><img src="images/10_CaiDat.png" width="100%" alt="Cài đặt"><br><b>Cài đặt</b> — Tùy chỉnh giao diện và dữ liệu.</td>
</tr>
</table>

<img src="images/11_LienHe.png" alt="Màn hình Liên hệ" width="100%">

**Liên hệ:** Thông tin tác giả và biểu mẫu tạo bản góp ý để sao chép hoặc chia sẻ. Biểu mẫu không tự gửi dữ liệu đến máy chủ.

### 4.3 — Stack Navigation

```jsx
const Stack = createNativeStackNavigator();

<NavigationContainer theme={navigationTheme}>
  <Stack.Navigator initialRouteName="MainDrawer"
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: theme.background },
      animation: 'slide_from_right'
    }}>
    <Stack.Screen name="MainDrawer" component={MainDrawer}/>
    <Stack.Screen name="Detail" component={DetailScreen}
      options={{ title: 'Chi tiết địa điểm', gestureEnabled: true }}/>
  </Stack.Navigator>
</NavigationContainer>
```

Khi nhấn một địa điểm, ứng dụng truyền ID sang DetailScreen:

```jsx
navigation.navigate('Detail', { id: item.id });

// DetailScreen xác định địa điểm từ tham số:
const item = destinations.find(
  (destination) => destination.id === String(route.params?.id)
);
```

<img src="images/05_ChiTietDiaDiem.png" alt="Màn hình chi tiết mở bằng Stack Navigation" width="100%">

**Kết quả:** Người dùng mở chi tiết, thao tác yêu thích, đánh dấu đã đến, lập kế hoạch và quay lại màn hình trước.

---

## ⚙️ 05 · Kỹ thuật xây dựng giao diện

### FlatList — danh sách dữ liệu

```jsx
<FlatList
  key={`favorites-${columns}`}
  data={filtered}
  numColumns={columns}
  keyExtractor={(item) => item.id}
  columnWrapperStyle={columns > 1 ? { gap: 14 } : undefined}
  ListHeaderComponent={header}
  renderItem={({ item }) => (
    <View style={{
      flex: 1,
      minWidth: 0,
      maxWidth: columns === 2 ? '49%' : '100%'
    }}>
      <FavoriteCard item={item}
        onPress={(destination) =>
          navigation.navigate('Detail', { id: destination.id })}/>
    </View>
  )}
  ListFooterComponent={<Footer/>}
/>
```

Đoạn mã rút gọn từ `FavoritesScreen.js`. `FlatList` cũng được dùng ở Trang chủ để dựng các hàng thẻ địa điểm. Thay đổi danh mục hoặc dữ liệu sẽ làm danh sách hiển thị nội dung tương ứng.

### Flexbox — bố cục linh hoạt

```jsx
const styles = StyleSheet.create({
  summary: {
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderRadius: 23
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  }
});
```

Ví dụ trong `FavoritesScreen.js`: `flexDirection` tổ chức nội dung theo hàng, `flexWrap` cho phép nhóm thao tác xuống dòng và `gap` tạo khoảng cách nhất quán.

Đo kích thước vùng hiển thị giúp chọn số cột phù hợp thay vì chỉ dựa vào toàn bộ chiều rộng màn hình:

```jsx
const viewport = useContentWidth();
const columns = viewport.width >= 1050 ? 2 : 1;
```

### Tìm kiếm không phân biệt dấu tiếng Việt

```js
const normalize = (value = '') => String(value).toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd');

const filtered = useMemo(() => {
  const term = normalize(query.trim());
  const result = destinations.filter((item) =>
    (category === 'all' || item.category === category) &&
    (region === 'Tất cả' || item.region === region) &&
    (difficulty === 'Tất cả' || item.difficulty === difficulty) &&
    normalize([item.name, item.location, item.tagline, item.region,
      ...(item.highlights || [])].join(' ')).includes(term)
  );
  if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  if (sort === 'easy') result.sort((a, b) => difficultyRank[a.difficulty] - difficultyRank[b.difficulty]);
  return result;
}, [query, category, region, difficulty, sort]);
```

<img src="images/14_TimKiem.png" alt="Tìm kiếm và cập nhật kết quả" width="100%">

### Context API và AsyncStorage — trạng thái dùng chung

`AppContext` tập trung dữ liệu yêu thích, địa điểm đã đến, hồ sơ, chế độ giao diện, lịch sử và kế hoạch. Các màn hình đọc và cập nhật chúng thông qua `useApp()`. AsyncStorage được sử dụng cho lưu trữ cục bộ, không cần cơ sở dữ liệu trực tuyến.

---

## 🌙 06 · Những cải tiến của Ultimate Premium 2.0

### Dark Mode — giao diện sáng & tối

```jsx
<Switch
  accessibilityLabel="Chế độ tối"
  value={isDarkMode}
  onValueChange={toggleTheme}
/>
```

<table>
<tr>
<td width="50%"><img src="images/01_TrangChu.png" alt="Light Mode" width="100%"><br><b>☀️ Light Mode</b></td>
<td width="50%"><img src="images/12_DarkMode.png" alt="Dark Mode" width="100%"><br><b>🌙 Dark Mode</b></td>
</tr>
</table>

Màu sắc được lấy từ theme dùng chung để nền, chữ, nút, thẻ và các khu vực điều hướng thay đổi đồng bộ. Đây là minh chứng thay đổi giao diện của nhiều component trong ứng dụng.

### Lập kế hoạch chuyến đi

```jsx
const createTrip = (data) => {
  const trip = addTrip({ ...data, destinationId: id });
  if (trip) setEditingTrip(false);
};

<TripForm key={id}
  initial={{ title: `Khám phá ${item.name}`, days: 3 }}
  onSubmit={createTrip}
  onCancel={() => setEditingTrip(false)}/>
```

Người dùng tạo kế hoạch từ trang Chi tiết và quản lý trong tab Cá nhân. Kế hoạch có thể chỉnh sửa, hoàn thành hoặc xóa.

<img src="images/13_KeHoachChuyenDi.png" alt="Kế hoạch chuyến đi cá nhân" width="100%">

**Các cải tiến khác:** tìm kiếm và lọc nâng cao, khám phá ngẫu nhiên, lịch sử vừa xem, thống kê, huy hiệu và cấp độ khám phá.

---

## 📁 07 · Tổ chức mã nguồn

```text
React-Native/
└── Bai02/
    └── Bt08/
        ├── App.js
        ├── package.json
        ├── components/
        │   ├── TravelHeader.js
        │   ├── DestinationCard.js
        │   ├── CategoryList.js
        │   ├── FavoriteCard.js
        │   ├── ProfileInfo.js
        │   ├── HeroCarousel.js
        │   ├── SectionHeader.js
        │   ├── ScreenUI.js
        │   ├── AchievementCard.js
        │   ├── SkeletonCard.js
        │   └── ToastMessage.js
        ├── context/
        │   └── AppContext.js
        ├── constants/
        │   └── theme.js
        ├── data/
        │   └── destinations.js
        ├── navigation/
        │   └── AppNavigator.js
        ├── screens/
        │   ├── HomeScreen.js
        │   ├── FavoritesScreen.js
        │   ├── ProfileScreen.js
        │   ├── DetailScreen.js
        │   ├── AboutScreen.js
        │   ├── SettingsScreen.js
        │   └── ContactScreen.js
        ├── images/
        │   ├── 01_TrangChu.png
        │   ├── 02_DanhSachDiaDiem.png
        │   ├── 03_DanhSachDiaDiem_2.png
        │   ├── 04_LocDanhMuc.png
        │   ├── 05_ChiTietDiaDiem.png
        │   ├── 06_YeuThich.png
        │   ├── 07_CaNhan.png
        │   ├── 08_DrawerNavigation.png
        │   ├── 09_GioiThieu.png
        │   ├── 10_CaiDat.png
        │   ├── 11_LienHe.png
        │   ├── 12_DarkMode.png
        │   ├── 13_KeHoachChuyenDi.png
        │   └── 14_TimKiem.png
        └── Readme.md
```

## 🛠️ 08 · Công nghệ & chạy ứng dụng

| Công nghệ | Vai trò |
| :--- | :--- |
| React Native, JavaScript | Xây dựng giao diện và xử lý tương tác |
| Expo Snack SDK 54 | Phát triển và xem trước ứng dụng |
| React Navigation 7 | Bottom Tab, Drawer, Native Stack |
| FlatList, Flexbox | Danh sách và bố cục thích ứng |
| Context API, AsyncStorage | Trạng thái dùng chung và lưu trữ cục bộ |
| Expo Vector Icons, Linear Gradient | Biểu tượng và hiệu ứng chuyển màu |
| Gesture Handler, Reanimated, Worklets, Screens, Safe Area Context | Hỗ trợ điều hướng, cử chỉ và vùng an toàn |

### Trải nghiệm trên Expo Snack

1. Mở [TravellingApp — KHOI. ADVENTURE](https://snack.expo.dev/@lengockhoi0601/travellingapp).
2. Chờ tải mã nguồn và dependencies.
3. Chọn Web để trải nghiệm giao diện desktop.
4. Chọn Android hoặc iOS / Expo Go để kiểm tra trên điện thoại khi môi trường tương thích.
5. Giữ SDK 54 và các phiên bản dependency đã ổn định trong `package.json`; không nâng cấp tùy tiện.

---

## ✅ 09 · Đối chiếu yêu cầu bài thực hành

| Yêu cầu của giảng viên | Nội dung triển khai | Minh chứng |
| :--- | :--- | :--- |
| Banner trên Trang chủ | HeroCarousel | [Ảnh 01](images/01_TrangChu.png) |
| Tối thiểu 6 địa điểm | 12 điểm đến | [Ảnh 02](images/02_DanhSachDiaDiem.png), [03](images/03_DanhSachDiaDiem_2.png) |
| Màn hình yêu thích | FavoritesScreen | [Ảnh 06](images/06_YeuThich.png) |
| Màn hình thông tin cá nhân | ProfileScreen | [Ảnh 07](images/07_CaNhan.png) |
| Tab Navigation | 3 tab chính | Mục 4.1 |
| Drawer Navigation | Giới thiệu, Cài đặt, Liên hệ | Mục 4.2 |
| Stack Navigation | Mở chi tiết theo ID | Mục 4.3 |
| TravelHeader | Header dùng chung | Mục 3.1 |
| DestinationCard | Thẻ địa điểm | Mục 3.2 |
| CategoryList | Danh mục lọc | Mục 3.3 |
| FavoriteCard | Thẻ yêu thích | Mục 3.4 |
| ProfileInfo | Hồ sơ cá nhân | Mục 3.5 |
| FlatList, Flexbox | Danh sách và bố cục | Mục 5 |
| Ít nhất 3 màn hình chính và màn hình phụ | 7 màn hình | Mục 4 |

### Kết luận

Thông qua bài thực hành, em rèn luyện cách tổ chức ứng dụng React Native thành các màn hình và component riêng biệt, truyền dữ liệu bằng props, quản lý trạng thái dùng chung và kết hợp nhiều loại điều hướng. KHOI. ADVENTURE hướng tới một trải nghiệm du lịch mang dấu ấn cá nhân, có thiết kế nhất quán và khả năng mở rộng.

**Phạm vi:** Đây là dự án học tập. Ảnh, đánh giá, chi phí, độ khó và thời gian là dữ liệu minh họa; cần xác minh trước khi sử dụng để lập hành trình thực tế. Ứng dụng không cung cấp dịch vụ đặt tour, thanh toán hoặc gửi góp ý qua máy chủ.

---

<div align="center">

### 🧭 KHOI. ADVENTURE

**Đi xa hơn — Khám phá nhiều hơn.**

[Trải nghiệm TravellingApp trên Expo Snack](https://snack.expo.dev/@lengockhoi0601/travellingapp)

**Lê Ngọc Khôi · CDCNTT18B16**

Bài 02 · Bt08 · React Native

</div>
