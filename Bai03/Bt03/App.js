
import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from 'react-native';

import Header from './components/Header';
import ScreenInfo from './components/ScreenInfo';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import FilterBar from './components/FilterBar';
import Footer from './components/Footer';

import { products } from './data/products';
import { getTheme } from './constants/theme';

export default function App() {
  // ==========================================
  // 01. API NHẬN DIỆN KÍCH THƯỚC MÀN HÌNH
  // ==========================================

  const { width, height } = useWindowDimensions();

  const columns =
    width >= 900 ? 3 : width >= 600 ? 2 : 1;

  // ==========================================
  // 02. QUẢN LÝ TRẠNG THÁI
  // ==========================================

  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('ALL');

  const [favorites, setFavorites] = useState([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const scrollRef = useRef(null);
  const collectionY = useRef(0);

  const theme = getTheme(dark);

  // ==========================================
  // 03. TÍNH TOÁN RESPONSIVE LAYOUT
  // ==========================================

  const padding = width >= 900 ? 32 : 16;
  const gap = 16;

  const contentWidth = Math.max(
    1,
    Math.min(width - padding * 2, 1280)
  );

  const cardWidth =
    (contentWidth - gap * (columns - 1)) / columns;

  // ==========================================
  // 04. XỬ LÝ YÊU THÍCH
  // ==========================================

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // ==========================================
  // 05. TÌM KIẾM VÀ LỌC SẢN PHẨM
  // ==========================================

  const filteredProducts = products.filter((product) => {
    const keyword = search.trim().toLowerCase();

    const matchSearch =
      product.name.toLowerCase().includes(keyword) ||
      product.brand.toLowerCase().includes(keyword) ||
      product.sku.toLowerCase().includes(keyword);

    const matchBrand =
      brand === 'ALL' || product.brand === brand;

    const matchFavorite =
      !onlyFavorites || favorites.includes(product.id);

    return matchSearch && matchBrand && matchFavorite;
  });

  const resetFilters = () => {
    setSearch('');
    setBrand('ALL');
    setOnlyFavorites(false);
  };

  const exploreCollection = () => {
    scrollRef.current?.scrollTo({
      y: collectionY.current,
      animated: true,
    });
  };

  const toggleFavoriteView = () => {
    setOnlyFavorites((previous) => !previous);
    setSearch('');
    setBrand('ALL');
    exploreCollection();
  };

  // ==========================================
  // 06. GIAO DIỆN CHÍNH
  // ==========================================

  return (
    <View
      style={[
        styles.app,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: padding,
          paddingTop: 40,
          paddingBottom: 24,
        }}
      >
        <View
          style={[
            styles.wrapper,
            { width: contentWidth },
          ]}
        >
          {/* THANH THÔNG TIN PHIÊN BẢN */}

          <View style={styles.versionBar}>
            <Text
              style={[
                styles.versionText,
                { color: theme.muted },
              ]}
            >
              SCREENAPP / V3.0
            </Text>

            <Text
              style={[
                styles.versionText,
                { color: theme.muted },
              ]}
            >
              SIGNATURE EDITION
            </Text>
          </View>

          {/* HEADER VÀ HERO BANNER */}

          <Header
            width={width}
            theme={theme}
            dark={dark}
            onToggleTheme={() => setDark((value) => !value)}
            favoriteCount={favorites.length}
            onlyFavorites={onlyFavorites}
            onToggleFavorites={toggleFavoriteView}
            onExplore={exploreCollection}
          />

          {/* DASHBOARD NHẬN DIỆN MÀN HÌNH */}

          <ScreenInfo
            width={width}
            height={height}
            columns={columns}
          />

          {/* KHU VỰC DANH SÁCH SẢN PHẨM */}

          <View
            onLayout={(event) => {
              collectionY.current =
                event.nativeEvent.layout.y + 40;
            }}
          >
            <FilterBar
              theme={theme}
              search={search}
              onSearch={setSearch}
              brand={brand}
              onBrand={setBrand}
              count={filteredProducts.length}
              columns={columns}
              onlyFavorites={onlyFavorites}
              onReset={resetFilters}
            />

            {filteredProducts.length > 0 ? (
              <View
                style={[
                  styles.productGrid,
                  { gap },
                ]}
              >
                {filteredProducts.map((product) => (
                  <View
                    key={product.id}
                    style={{ width: cardWidth }}
                  >
                    <ProductCard
                      product={product}
                      theme={theme}
                      favorite={favorites.includes(product.id)}
                      onFavorite={toggleFavorite}
                      onOpen={setSelectedProduct}
                    />
                  </View>
                ))}
              </View>
            ) : (
              <View
                style={[
                  styles.empty,
                  {
                    borderColor: theme.border,
                    backgroundColor: theme.surface,
                  },
                ]}
              >
                <Text style={styles.emptyIcon}>⌕</Text>

                <Text
                  style={[
                    styles.emptyTitle,
                    { color: theme.text },
                  ]}
                >
                  NO PRODUCTS FOUND.
                </Text>

                <Text
                  style={[
                    styles.emptyText,
                    { color: theme.muted },
                  ]}
                >
                  Không tìm thấy sản phẩm phù hợp.
                </Text>

                <Pressable
                  onPress={resetFilters}
                  style={styles.resetButton}
                >
                  <Text style={styles.resetText}>
                    RESET FILTERS ↗
                  </Text>
                </Pressable>
              </View>
            )}
          </View>

          {/* NÚT QUAY LẠI ĐẦU TRANG */}

          <Pressable
            onPress={() =>
              scrollRef.current?.scrollTo({
                y: 0,
                animated: true,
              })
            }
            style={[
              styles.backToTop,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <Text
              style={[
                styles.backText,
                { color: theme.text },
              ]}
            >
              BACK TO TOP ↑
            </Text>
          </Pressable>

          {/* THÔNG TIN SINH VIÊN */}

          <Footer width={width} />
        </View>
      </ScrollView>

      {/* MODAL CHI TIẾT SẢN PHẨM */}

      {selectedProduct && (
        <ProductDetail
          key={selectedProduct.id}
          product={selectedProduct}
          theme={theme}
          width={width}
          height={height}
          favorite={favorites.includes(selectedProduct.id)}
          onFavorite={toggleFavorite}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
  },
  wrapper: {
    alignSelf: 'center',
  },
  versionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  versionText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  empty: {
    borderWidth: 2,
    padding: 28,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 64,
    color: '#FF531F',
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 13,
    textAlign: 'center',
    marginVertical: 12,
  },
  resetButton: {
    backgroundColor: '#FF531F',
    padding: 14,
    marginTop: 10,
  },
  resetText: {
    color: '#171717',
    fontSize: 11,
    fontWeight: '900',
  },
  backToTop: {
    borderWidth: 2,
    padding: 15,
    marginTop: 24,
    alignItems: 'center',
  },
  backText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
