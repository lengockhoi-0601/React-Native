import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  FlatList,
  Pressable,
  StyleSheet,
  StatusBar,
  Modal,
  Platform,
  useWindowDimensions,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';

import ProductCard, { Photo } from './components/ProductCard';
import { products, C, HERO, money } from './data/products';

const serif = Platform.OS === 'android' ? 'serif' : 'Georgia';

const normalize = (s) =>
  s.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

const categories = [
  ['Tất cả', 'grid-outline'],
  ['Cà phê', 'cafe-outline'],
  ['Trà', 'leaf-outline'],
  ['Matcha', 'sparkles-outline'],
  ['Signature', 'water-outline'],
  ['Khác', 'wine-outline'],
];

const tabs = [
  ['home', 'Khám phá', 'compass'],
  ['favorites', 'Yêu thích', 'heart'],
  ['cart', 'Giỏ hàng', 'bag-handle'],
  ['profile', 'Của tôi', 'person-circle'],
];

// ==================== BUTTON ====================

function Button({ title, onPress, light = false }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        s.button,
        light && { backgroundColor: C.sand },
      ]}
    >
      <Text
        style={[
          s.buttonText,
          light && { color: C.bay },
        ]}
      >
        {title}
      </Text>

      <Ionicons
        name="arrow-forward"
        size={19}
        color={light ? C.bay : C.white}
      />
    </Pressable>
  );
}

// ==================== BRAND LOGO ====================

function Logo({ light = false }) {
  return (
    <View style={s.logo}>
      <Ionicons
        name="water-outline"
        size={32}
        color={light ? C.sand : C.ocean}
      />

      <View>
        <Text
          style={[
            s.brand,
            light && { color: C.pearl },
          ]}
        >
          KHÔI.
        </Text>

        <Text
          style={[
            s.kicker,
            light && { color: C.sand },
          ]}
        >
          NHA TRANG COFFEE
        </Text>
      </View>
    </View>
  );
}

// ==================== EMPTY STATE ====================

function Empty({ icon, title, text, onPress }) {
  return (
    <View style={s.empty}>
      <Ionicons
        name={icon}
        size={52}
        color={C.ocean}
      />

      <Text style={s.heading}>{title}</Text>
      <Text style={s.muted}>{text}</Text>

      <Button
        title="Khám phá thực đơn"
        onPress={onPress}
      />
    </View>
  );
}

// ==================== PRODUCT OPTIONS ====================

function Choices({
  title,
  values,
  selected,
  onSelect,
}) {
  return (
    <View style={{ gap: 10, marginTop: 15 }}>
      <Text style={s.bold}>{title}</Text>

      <View
        style={{
          flexDirection: 'row',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        {values.map((value) => (
          <Pressable
            key={value}
            onPress={() => onSelect(value)}
            style={[
              s.option,
              selected === value && s.selected,
            ]}
          >
            <Text
              style={[
                s.optionText,
                selected === value && {
                  color: 'white',
                },
              ]}
            >
              {value}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

// ==================== MAIN APPLICATION ====================

function CoastalApp() {
  const { width } = useWindowDimensions();

  const columns = width >= 750 ? 3 : 2;

  const cardWidth = Math.floor(
    (Math.min(width, 1000) -
      36 -
      12 * (columns - 1)) /
      columns
  );

  const [welcome, setWelcome] = useState(true);
  const [tab, setTab] = useState('home');

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [sort, setSort] = useState(false);

  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  const [detail, setDetail] = useState(null);
  const [size, setSize] = useState('M');
  const [ice, setIce] = useState('Vừa');
  const [sugar, setSugar] = useState('100%');
  const [qty, setQty] = useState(1);

  const [orders, setOrders] = useState(0);
  const [checkout, setCheckout] = useState(false);
  const [notice, setNotice] = useState('');

  // Tổng số lượng và tổng tiền

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.unit * item.quantity,
    0
  );

  // Tìm kiếm và lọc sản phẩm

  const filtered = products.filter(
    (p) =>
      (category === 'Tất cả' ||
        (category === 'Signature'
          ? p.signature
          : p.category === category)) &&
      normalize(
        p.name + ' ' + p.description
      ).includes(normalize(query.trim()))
  );

  if (sort) {
    filtered.sort((a, b) => a.price - b.price);
  }

  const notify = (message) => setNotice(message);

  const go = (next) => {
    setDetail(null);
    setTab(next);
    setNotice('');
  };

  // Yêu thích sản phẩm

  const toggleFavorite = (id) => {
    setFavorites((old) =>
      old.includes(id)
        ? old.filter((x) => x !== id)
        : [...old, id]
    );
  };

  // Mở chi tiết sản phẩm

  const openProduct = (p) => {
    setDetail(p);
    setSize('M');
    setIce('Vừa');
    setSugar('100%');
    setQty(1);
    setNotice('');
  };

  // Thêm sản phẩm vào giỏ

  const addProduct = (
    p,
    sz = 'M',
    i = 'Vừa',
    su = '100%',
    amount = 1
  ) => {
    const key = [p.id, sz, i, su].join('|');

    const unit =
      p.price + (sz === 'L' ? 10000 : 0);

    setCart((old) =>
      old.some((x) => x.key === key)
        ? old.map((x) =>
            x.key === key
              ? {
                  ...x,
                  quantity: x.quantity + amount,
                }
              : x
          )
        : [
            ...old,
            {
              key,
              product: p,
              size: sz,
              ice: i,
              sugar: su,
              unit,
              quantity: amount,
            },
          ]
    );

    notify(
      'Đã thêm ' + amount + ' ly vào giỏ hàng'
    );
  };

  const changeQty = (key, amount) => {
    setCart((old) =>
      old
        .map((item) =>
          item.key === key
            ? {
                ...item,
                quantity: item.quantity + amount,
              }
            : item
        )
        .filter((x) => x.quantity > 0)
    );
  };

  // Tái sử dụng ProductCard

  const renderCard = ({ item }) => (
    <ProductCard
      product={item}
      width={cardWidth}
      favorite={favorites.includes(item.id)}
      onFavorite={toggleFavorite}
      onAdd={addProduct}
      onOpen={openProduct}
    />
  );

  const showHome = () => {
    setCategory('Tất cả');
    setQuery('');
    go('home');
  };

  // ==================== HOME HEADER ====================

  const homeHeader = (
    <View>
      <View style={s.hero}>
        <Photo
          uri={HERO}
          style={StyleSheet.absoluteFillObject}
        />

        <View style={s.tint} />

        <View style={s.heroContent}>
          <Text
            style={[
              s.kicker,
              { color: C.sand },
            ]}
          >
            VỊNH NHA TRANG
          </Text>

          <Text style={s.heroTitle}>
            Một ngụm cà phê,{'\n'}
            cả trời biển xanh.
          </Text>

          <Text style={s.white}>
            Hương vị nhiệt đới theo nhịp sống miền biển.
          </Text>

          <Button
            title="Khám phá Signature"
            light
            onPress={() => {
              setQuery('');
              setCategory('Signature');
            }}
          />
        </View>
      </View>

      {/* Thanh tìm kiếm */}

      <View style={s.search}>
        <Ionicons
          name="search-outline"
          size={21}
          color={C.ocean}
        />

        <TextInput
          style={s.input}
          placeholder="Tìm hương vị yêu thích..."
          placeholderTextColor={C.muted}
          value={query}
          onChangeText={setQuery}
        />

        {!!query && (
          <Pressable onPress={() => setQuery('')}>
            <Ionicons
              name="close-circle"
              size={20}
              color={C.muted}
            />
          </Pressable>
        )}
      </View>

      {/* Danh mục */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.categories}
      >
        {categories.map(([name, icon]) => (
          <Pressable
            key={name}
            onPress={() => setCategory(name)}
            style={s.category}
          >
            <View
              style={[
                s.circle,
                category === name && {
                  backgroundColor: C.bay,
                },
              ]}
            >
              <Ionicons
                name={icon}
                size={24}
                color={
                  category === name
                    ? 'white'
                    : C.ocean
                }
              />
            </View>

            <Text style={s.categoryText}>
              {name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={s.sectionHead}>
        <View style={{ flex: 1 }}>
          <Text style={s.heading}>
            Hương vị vịnh biển
          </Text>

          <Text style={s.muted}>
            {filtered.length} đồ uống
          </Text>
        </View>

        <Pressable
          style={s.option}
          onPress={() => setSort(!sort)}
        >
          <Text style={s.optionText}>
            {sort ? 'Giá tăng ↑' : 'Sắp xếp ↕'}
          </Text>
        </Pressable>
      </View>
    </View>
  );

  // ==================== MAIN UI ====================

  return (
    <SafeAreaView
      style={[
        s.safe,
        welcome && {
          backgroundColor: C.bay,
        },
      ]}
    >
      <StatusBar
        barStyle={
          welcome
            ? 'light-content'
            : 'dark-content'
        }
      />

      <View style={s.shell}>

        {/* ==================== WELCOME ==================== */}

        {welcome ? (
          <View style={s.welcome}>
            <Photo
              uri={HERO}
              style={StyleSheet.absoluteFillObject}
            />

            <View style={s.tint} />

            <Logo light />

            <View style={{ gap: 20 }}>
              <Text
                style={[
                  s.kicker,
                  { color: C.sand },
                ]}
              >
                NHA TRANG · VIỆT NAM
              </Text>

              <Text
                style={[
                  s.heroTitle,
                  {
                    fontSize: 45,
                    lineHeight: 54,
                  },
                ]}
              >
                Bên bờ biển,{'\n'}tìm vị riêng.
              </Text>

              <Text style={s.white}>
                Một ngụm cà phê, cả trời biển xanh.
              </Text>

              <Button
                title="Khám phá menu"
                light
                onPress={() => {
                  setWelcome(false);
                  showHome();
                }}
              />

              <Text
                style={[
                  s.white,
                  {
                    textAlign: 'center',
                    fontSize: 12,
                  },
                ]}
              >
                Dự án cá nhân của Lê Ngọc Khôi
              </Text>
            </View>
          </View>

        ) : detail ? (

          /* ==================== PRODUCT DETAIL ==================== */

          <>
            <View style={s.header}>
              <Pressable
                onPress={() => setDetail(null)}
              >
                <Ionicons
                  name="chevron-back"
                  size={27}
                  color={C.bay}
                />
              </Pressable>

              <Text style={s.bold}>
                Chi tiết đồ uống
              </Text>

              <Pressable
                onPress={() =>
                  toggleFavorite(detail.id)
                }
              >
                <Ionicons
                  name={
                    favorites.includes(detail.id)
                      ? 'heart'
                      : 'heart-outline'
                  }
                  size={26}
                  color={C.bay}
                />
              </Pressable>
            </View>

            <ScrollView
              contentContainerStyle={{
                padding: 18,
                paddingBottom: 25,
              }}
            >
              <Photo
                key={detail.id}
                uri={detail.image}
                style={{
                  height: 270,
                  borderRadius: 23,
                  width: '100%',
                }}
              />

              <Text
                style={[
                  s.kicker,
                  { marginTop: 20 },
                ]}
              >
                {detail.collection}
              </Text>

              <Text
                style={[
                  s.heading,
                  {
                    fontSize: 32,
                    marginVertical: 8,
                  },
                ]}
              >
                {detail.name}
              </Text>

              <Text style={s.muted}>
                {detail.description} Lấy cảm hứng từ
                hương vị miền biển Nha Trang.
              </Text>

              <Choices
                title="Kích thước (L +10.000 ₫)"
                values={['M', 'L']}
                selected={size}
                onSelect={setSize}
              />

              <Choices
                title="Lượng đá"
                values={['Ít', 'Vừa', 'Không']}
                selected={ice}
                onSelect={setIce}
              />

              <Choices
                title="Lượng đường"
                values={['0%', '50%', '100%']}
                selected={sugar}
                onSelect={setSugar}
              />

              <View
                style={[
                  s.sectionHead,
                  { paddingHorizontal: 0 },
                ]}
              >
                <Text style={s.bold}>
                  Số lượng
                </Text>

                <View style={s.stepper}>
                  <Pressable
                    onPress={() =>
                      setQty((n) =>
                        Math.max(1, n - 1)
                      )
                    }
                  >
                    <Text style={s.step}>−</Text>
                  </Pressable>

                  <Text style={s.bold}>{qty}</Text>

                  <Pressable
                    onPress={() =>
                      setQty((n) => n + 1)
                    }
                  >
                    <Text style={s.step}>+</Text>
                  </Pressable>
                </View>
              </View>
            </ScrollView>

            <View style={s.summary}>
              <Text style={s.heading}>
                {money(
                  (detail.price +
                    (size === 'L' ? 10000 : 0)) *
                    qty
                )}
              </Text>

              <Button
                title="Thêm vào giỏ"
                onPress={() => {
                  addProduct(
                    detail,
                    size,
                    ice,
                    sugar,
                    qty
                  );

                  setDetail(null);
                }}
              />
            </View>
          </>

        ) : (
          <>

            {/* ==================== HOME ==================== */}

            {tab === 'home' && (
              <>
                <View style={s.header}>
                  <Logo />

                  <Pressable
                    onPress={() => go('cart')}
                    style={s.bag}
                  >
                    <Ionicons
                      name="bag-handle-outline"
                      size={25}
                      color={C.bay}
                    />

                    {count > 0 && (
                      <Text style={s.badge}>
                        {count}
                      </Text>
                    )}
                  </Pressable>
                </View>

                <FlatList
                  key={columns}
                  data={filtered}
                  keyExtractor={(p) => p.id}
                  numColumns={columns}
                  renderItem={renderCard}
                  ListHeaderComponent={homeHeader}
                  columnWrapperStyle={s.grid}
                  keyboardShouldPersistTaps="handled"
                  ListEmptyComponent={
                    <Empty
                      icon="search-outline"
                      title="Chưa tìm thấy món"
                      text="Thử từ khóa hoặc danh mục khác."
                      onPress={showHome}
                    />
                  }
                />
              </>
            )}

            {/* ==================== FAVORITES ==================== */}

            {tab === 'favorites' && (
              <>
                <View style={s.sectionHead}>
                  <View>
                    <Text style={s.heading}>
                      Hương vị của tôi
                    </Text>

                    <Text style={s.muted}>
                      {favorites.length} món yêu thích
                    </Text>
                  </View>
                </View>

                <FlatList
                  key={columns}
                  data={products.filter((p) =>
                    favorites.includes(p.id)
                  )}
                  numColumns={columns}
                  keyExtractor={(p) => p.id}
                  renderItem={renderCard}
                  columnWrapperStyle={s.grid}
                  ListEmptyComponent={
                    <Empty
                      icon="heart-outline"
                      title="Lưu lại vị biển"
                      text="Chạm trái tim để lưu đồ uống yêu thích."
                      onPress={showHome}
                    />
                  }
                />
              </>
            )}

            {/* ==================== CART ==================== */}

            {tab === 'cart' && (
              <>
                <View style={s.sectionHead}>
                  <View>
                    <Text style={s.heading}>
                      Giỏ hàng ven biển
                    </Text>

                    <Text style={s.muted}>
                      {count} ly đồ uống
                    </Text>
                  </View>
                </View>

                <FlatList
                  data={cart}
                  keyExtractor={(item) => item.key}
                  contentContainerStyle={{
                    paddingHorizontal: 18,
                  }}
                  ListEmptyComponent={
                    <Empty
                      icon="bag-handle-outline"
                      title="Giỏ hàng đang trống"
                      text="Chọn một ly đồ uống để tận hưởng hương vị Nha Trang."
                      onPress={showHome}
                    />
                  }
                  renderItem={({ item }) => (
                    <View style={s.cartItem}>
                      <Photo
                        uri={item.product.image}
                        style={{
                          width: 78,
                          height: 95,
                          borderRadius: 12,
                        }}
                      />

                      <View
                        style={{
                          flex: 1,
                          gap: 7,
                        }}
                      >
                        <Text style={s.bold}>
                          {item.product.name}
                        </Text>

                        <Text style={s.muted}>
                          Size {item.size} · Đá{' '}
                          {item.ice} · Đường{' '}
                          {item.sugar}
                        </Text>

                        <Text style={s.bold}>
                          {money(
                            item.unit *
                              item.quantity
                          )}
                        </Text>

                        <View style={s.stepper}>
                          <Pressable
                            onPress={() =>
                              changeQty(
                                item.key,
                                -1
                              )
                            }
                          >
                            <Text style={s.step}>
                              −
                            </Text>
                          </Pressable>

                          <Text style={s.bold}>
                            {item.quantity}
                          </Text>

                          <Pressable
                            onPress={() =>
                              changeQty(
                                item.key,
                                1
                              )
                            }
                          >
                            <Text style={s.step}>
                              +
                            </Text>
                          </Pressable>
                        </View>
                      </View>

                      <Pressable
                        onPress={() =>
                          setCart((old) =>
                            old.filter(
                              (x) =>
                                x.key !== item.key
                            )
                          )
                        }
                      >
                        <Ionicons
                          name="trash-outline"
                          size={19}
                          color={C.muted}
                        />
                      </Pressable>
                    </View>
                  )}
                />

                {cart.length > 0 && (
                  <View style={s.summary}>
                    <Text style={s.muted}>
                      Tổng cộng · {count} ly
                    </Text>

                    <Text style={s.heading}>
                      {money(total)}
                    </Text>

                    <Button
                      title="Đặt hàng mô phỏng"
                      onPress={() =>
                        setCheckout(true)
                      }
                    />
                  </View>
                )}
              </>
            )}

            {/* ==================== PROFILE ==================== */}

            {tab === 'profile' && (
              <ScrollView
                contentContainerStyle={{
                  padding: 18,
                  gap: 15,
                }}
              >
                <Text style={s.heading}>
                  Góc nhỏ của Khôi
                </Text>

                <View style={s.member}>
                  <Logo light />

                  <Text
                    style={[
                      s.kicker,
                      { color: C.sand },
                    ]}
                  >
                    COASTAL MEMBERSHIP
                  </Text>

                  <Text
                    style={[
                      s.heroTitle,
                      { fontSize: 29 },
                    ]}
                  >
                    Lê Ngọc Khôi
                  </Text>

                  <Text style={s.white}>
                    Nha Trang · Việt Nam
                  </Text>
                </View>

                <View style={s.info}>
                  <Text style={s.bold}>
                    Bộ sưu tập cá nhân
                  </Text>

                  <Text style={s.muted}>
                    {favorites.length} món yêu thích
                    · {orders} đơn mô phỏng
                  </Text>
                </View>

                <View style={s.info}>
                  <Text style={s.heading}>
                    Thông tin dự án
                  </Text>

                  <Text style={s.muted}>
                    ProductApp — React Native & Expo
                  </Text>

                  <Text style={s.muted}>
                    Sinh viên: Lê Ngọc Khôi
                  </Text>

                  <Text style={s.muted}>
                    MSSV: CDCNTT18B16
                  </Text>

                  <Text style={s.muted}>
                    Bài 2 · Bài tập 3
                  </Text>
                </View>

                <Button
                  title="Xem màn hình chào"
                  onPress={() =>
                    setWelcome(true)
                  }
                />
              </ScrollView>
            )}

            {/* ==================== BOTTOM NAVIGATION ==================== */}

            <View style={s.nav}>
              {tabs.map(([id, label, icon]) => (
                <Pressable
                  key={id}
                  style={s.navItem}
                  onPress={() => go(id)}
                >
                  <View
                    style={[
                      s.navIcon,
                      tab === id && {
                        backgroundColor: C.bay,
                      },
                    ]}
                  >
                    <Ionicons
                      name={
                        tab === id
                          ? icon
                          : icon + '-outline'
                      }
                      size={23}
                      color={
                        tab === id
                          ? 'white'
                          : C.muted
                      }
                    />

                    {id === 'cart' &&
                      count > 0 && (
                        <Text style={s.badge}>
                          {count}
                        </Text>
                      )}
                  </View>

                  <Text
                    style={[
                      s.navText,
                      tab === id && {
                        fontWeight: '800',
                        color: C.bay,
                      },
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </>
        )}

        {/* ==================== THÔNG BÁO ==================== */}

        {!!notice && !welcome && (
          <Pressable
            onPress={() => setNotice('')}
            style={s.notice}
          >
            <Ionicons
              name="checkmark-circle"
              size={20}
              color={C.sand}
            />

            <Text
              style={[
                s.white,
                { flex: 1 },
              ]}
            >
              {notice}
            </Text>

            <Ionicons
              name="close"
              size={19}
              color="white"
            />
          </Pressable>
        )}

        {/* ==================== CHECKOUT MODAL ==================== */}

        <Modal
          visible={checkout}
          transparent
          animationType="fade"
          onRequestClose={() =>
            setCheckout(false)
          }
        >
          <View style={s.backdrop}>
            <View style={s.dialog}>
              <Text style={s.heading}>
                Xác nhận đơn hàng
              </Text>

              <Text style={s.muted}>
                Đây là đơn hàng minh họa, không
                phát sinh thanh toán.
              </Text>

              <Text style={s.bold}>
                {money(total)}
              </Text>

              <Button
                title="Xác nhận"
                onPress={() => {
                  setCart([]);
                  setOrders((n) => n + 1);
                  setCheckout(false);

                  notify(
                    'Đặt hàng mô phỏng thành công!'
                  );
                }}
              />

              <Pressable
                onPress={() =>
                  setCheckout(false)
                }
              >
                <Text
                  style={{
                    textAlign: 'center',
                    color: C.ocean,
                    padding: 10,
                  }}
                >
                  Quay lại
                </Text>
              </Pressable>
            </View>
          </View>
        </Modal>

      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <CoastalApp />
    </SafeAreaProvider>
  );
}

// ==================== STYLESHEET ====================

const s = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.pearl,
  },

  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 1000,
    alignSelf: 'center',
  },

  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  brand: {
    fontFamily: serif,
    fontSize: 34,
    fontWeight: '700',
    color: C.bay,
  },

  kicker: {
    fontSize: 10,
    letterSpacing: 1.4,
    fontWeight: '800',
    color: C.ocean,
  },

  heading: {
    fontFamily: serif,
    fontSize: 25,
    fontWeight: '700',
    color: C.bay,
  },

  bold: {
    color: C.bay,
    fontWeight: '800',
    fontSize: 15,
  },

  muted: {
    color: C.muted,
    fontSize: 13,
    lineHeight: 20,
  },

  white: {
    color: C.white,
    fontSize: 14,
    lineHeight: 21,
  },

  welcome: {
    flex: 1,
    padding: 25,
    justifyContent: 'space-between',
    backgroundColor: C.bay,
  },

  tint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(3,42,53,0.53)',
  },

  hero: {
    marginHorizontal: 18,
    borderRadius: 23,
    overflow: 'hidden',
    backgroundColor: C.bay,
    minHeight: 240,
  },

  heroContent: {
    padding: 20,
    gap: 13,
  },

  heroTitle: {
    fontFamily: serif,
    color: C.white,
    fontWeight: '700',
    fontSize: 30,
    lineHeight: 36,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    backgroundColor: C.bay,
    borderRadius: 25,
    padding: 15,
  },

  buttonText: {
    color: C.white,
    fontWeight: '800',
    fontSize: 14,
  },

  header: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: C.pearl,
  },

  bag: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badge: {
    position: 'absolute',
    right: -5,
    top: -3,
    backgroundColor: C.coral,
    color: C.bay,
    fontSize: 10,
    fontWeight: '800',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },

  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    margin: 18,
    marginBottom: 5,
    borderRadius: 15,
    paddingHorizontal: 13,
  },

  input: {
    flex: 1,
    minHeight: 47,
    color: C.bay,
  },

  categories: {
    paddingHorizontal: 18,
    paddingVertical: 13,
    gap: 10,
  },

  category: {
    alignItems: 'center',
    width: 52,
    gap: 6,
  },

  circle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: C.foam,
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryText: {
    color: C.bay,
    fontSize: 10,
    fontWeight: '600',
  },

  sectionHead: {
    paddingHorizontal: 18,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  option: {
    backgroundColor: C.white,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
  },

  selected: {
    backgroundColor: C.bay,
    borderColor: C.bay,
  },

  optionText: {
    color: C.bay,
    fontWeight: '700',
    fontSize: 12,
  },

  grid: {
    paddingHorizontal: 18,
    gap: 12,
    alignItems: 'stretch',
  },

  empty: {
    padding: 28,
    gap: 13,
    alignItems: 'center',
  },

  summary: {
    padding: 18,
    gap: 10,
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderColor: C.line,
  },

  cartItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
    padding: 12,
    backgroundColor: C.white,
    borderRadius: 17,
    borderColor: C.line,
    borderWidth: 1,
  },

  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 12,
    backgroundColor: C.foam,
    borderRadius: 20,
  },

  step: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    fontSize: 22,
    color: C.bay,
  },

  member: {
    backgroundColor: C.bay,
    borderRadius: 22,
    padding: 22,
    gap: 17,
  },

  info: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 17,
    padding: 18,
    gap: 8,
  },

  nav: {
    flexDirection: 'row',
    backgroundColor: C.white,
    margin: 10,
    marginBottom: 5,
    borderRadius: 25,
    paddingVertical: 10,
    borderColor: C.line,
    borderWidth: 1,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
  },

  navIcon: {
    width: 45,
    height: 34,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navText: {
    color: C.muted,
    fontSize: 10,
  },

  notice: {
    position: 'absolute',
    bottom: 84,
    left: 18,
    right: 18,
    backgroundColor: C.bay,
    borderRadius: 17,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,30,40,.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
  },

  dialog: {
    width: '100%',
    maxWidth: 360,
    padding: 22,
    gap: 16,
    borderRadius: 24,
    backgroundColor: C.pearl,
  },
});