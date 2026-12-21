import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TextInput,
  ImageBackground,
  Pressable,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import BrandLogo from '../components/BrandLogo';
import ServiceCard from '../components/ServiceCard';

import { COLORS, FONTS } from '../constants/theme';

import {
  SERVICES,
  CATEGORIES,
  BANNERS,
} from '../data/services';

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();

export default function HomeScreen({ navigation }) {
  const [category, setCategory] = useState('Tất cả');
  const [search, setSearch] = useState('');
  const [bannerIndex, setBannerIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  const scrollRef = useRef(null);
  const servicesY = useRef(0);

  const banner = BANNERS[bannerIndex];

  useEffect(() => {
    if (!playing) return;

    const timer = setInterval(() => {
      setBannerIndex((index) =>
        (index + 1) % BANNERS.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [playing, bannerIndex]);

  const filtered = SERVICES.filter((service) => {
    const matchCategory =
      category === 'Tất cả' ||
      service.category === category;

    return (
      matchCategory &&
      normalize(
        `${service.name} ${service.subtitle} ${service.category}`
      ).includes(normalize(search))
    );
  });

  function scrollToServices() {
    scrollRef.current?.scrollTo({
      y: servicesY.current,
      animated: true,
    });
  }

  function resetFilters() {
    setSearch('');
    setCategory('Tất cả');
  }

  function changeBanner(direction) {
    setBannerIndex(
      (index) =>
        (index + direction + BANNERS.length) %
        BANNERS.length
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <BrandLogo />

        <Pressable
          onPress={scrollToServices}
          accessibilityRole="button"
          style={styles.headerButton}
        >
          <Ionicons
            name="calendar-outline"
            size={15}
            color={COLORS.goldLight}
          />
          <Text style={styles.headerButtonText}>
            Đặt lịch
          </Text>
        </Pressable>
      </View>

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.container}
      >
        <ImageBackground
          source={{ uri: banner.image }}
          style={styles.hero}
          imageStyle={{ borderRadius: 12 }}
        >
          <LinearGradient
            colors={[
              'rgba(10,32,24,0.1)',
              'rgba(10,32,24,0.45)',
              'rgba(10,32,24,0.98)',
            ]}
            style={styles.gradient}
          >
            <View
              pointerEvents="none"
              style={styles.heroFrame}
            />

            <View style={styles.heroTop}>
              <Text style={styles.heroBrand}>
                KHOI BARBER
              </Text>

              <Pressable
                onPress={() => setPlaying(!playing)}
                accessibilityLabel={
                  playing
                    ? 'Tạm dừng chuyển banner'
                    : 'Tiếp tục chuyển banner'
                }
                style={styles.circleButton}
              >
                <Ionicons
                  name={playing ? 'pause' : 'play'}
                  size={17}
                  color={COLORS.white}
                />
              </Pressable>
            </View>

            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>
                {banner.title}
              </Text>

              <Text style={styles.heroAccent}>
                {banner.accent}
              </Text>

              <Text style={styles.heroDescription}>
                {banner.description}
              </Text>

              <Pressable
                onPress={scrollToServices}
                style={({ pressed }) => [
                  styles.heroButton,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={styles.heroButtonText}>
                  Khám phá dịch vụ
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={18}
                  color={COLORS.primary}
                />
              </Pressable>
            </View>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.carouselControls}>
          <Pressable
            accessibilityLabel="Banner trước"
            onPress={() => changeBanner(-1)}
            style={styles.arrow}
          >
            <Ionicons
              name="chevron-back"
              size={19}
              color={COLORS.primary}
            />
          </Pressable>

          <View style={styles.dots}>
            {BANNERS.map((item, index) => (
              <Pressable
                key={item.id}
                accessibilityLabel={`Banner ${index + 1}`}
                accessibilityState={{
                  selected: bannerIndex === index,
                }}
                onPress={() => setBannerIndex(index)}
                style={[
                  styles.dot,
                  bannerIndex === index &&
                    styles.activeDot,
                ]}
              />
            ))}
          </View>

          <Pressable
            accessibilityLabel="Banner tiếp theo"
            onPress={() => changeBanner(1)}
            style={styles.arrow}
          >
            <Ionicons
              name="chevron-forward"
              size={19}
              color={COLORS.primary}
            />
          </Pressable>
        </View>

        <View style={styles.infoStrip}>
          <View style={styles.infoItem}>
            <Ionicons
              name="cut-outline"
              size={19}
              color={COLORS.goldDark}
            />
            <Text style={styles.infoText}>
              {SERVICES.length} dịch vụ
            </Text>
          </View>

          <View style={styles.verticalLine} />

          <View style={styles.infoItem}>
            <Ionicons
              name="time-outline"
              size={19}
              color={COLORS.goldDark}
            />
            <Text style={styles.infoText}>
              09:00 – 19:00
            </Text>
          </View>
        </View>

        <View
          onLayout={(event) => {
            servicesY.current =
              event.nativeEvent.layout.y;
          }}
          style={styles.section}
        >
          <Text style={styles.eyebrow}>
            DỊCH VỤ CHĂM SÓC
          </Text>

          <Text style={styles.collectionTitle}>
            The Collection
          </Text>

          <Text style={styles.description}>
            Khám phá dịch vụ phù hợp với phong cách
            và nhu cầu của quý khách.
          </Text>
        </View>

        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.goldDark}
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Tìm kiếm dịch vụ..."
            placeholderTextColor={COLORS.muted}
            style={styles.searchInput}
          />

          {!!search && (
            <Pressable
              onPress={() => setSearch('')}
              accessibilityLabel="Xóa tìm kiếm"
            >
              <Ionicons
                name="close-circle"
                size={19}
                color={COLORS.muted}
              />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {CATEGORIES.map((item) => {
            const active = item === category;

            return (
              <Pressable
                key={item}
                onPress={() => setCategory(item)}
                accessibilityState={{ selected: active }}
                style={[
                  styles.chip,
                  active && styles.activeChip,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    active && { color: COLORS.white },
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.resultRow}>
          <Text style={styles.resultText}>
            {filtered.length} dịch vụ
          </Text>

          {(search || category !== 'Tất cả') ? (
            <Pressable onPress={resetFilters}>
              <Text style={styles.resetText}>
                Xóa bộ lọc
              </Text>
            </Pressable>
          ) : null}
        </View>

        {filtered.length ? (
          filtered.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              featured={
                service.featured &&
                category === 'Tất cả' &&
                !search.trim()
              }
              onPress={() =>
                navigation.navigate('ServiceDetail', {
                  service,
                })
              }
            />
          ))
        ) : (
          <View style={styles.empty}>
            <Ionicons
              name="search-outline"
              size={36}
              color={COLORS.goldDark}
            />

            <Text style={styles.emptyTitle}>
              Không tìm thấy dịch vụ
            </Text>

            <Text style={styles.description}>
              Vui lòng thử từ khóa khác.
            </Text>

            <Pressable
              onPress={resetFilters}
              style={styles.headerButton}
            >
              <Text style={styles.headerButtonText}>
                Xem tất cả dịch vụ
              </Text>
            </Pressable>
          </View>
        )}

        <View style={styles.quote}>
          <View style={styles.goldLine} />

          <Text style={styles.quoteTitle}>
            Phong cách không chạy theo xu hướng.
          </Text>

          <Text style={styles.quoteAccent}>
            Phong cách tạo nên dấu ấn.
          </Text>
        </View>

        <View style={styles.footer}>
          <BrandLogo light />

          <Text style={styles.footerSlogan}>
            Timeless Style. Refined Gentlemen.
          </Text>

          <View style={styles.footerLine} />

          <Text style={styles.footerLabel}>
            THIẾT KẾ & PHÁT TRIỂN
          </Text>

          <Text style={styles.author}>
            Lê Ngọc Khôi
          </Text>

          <Text style={styles.footerText}>
            CDCNTT18B16 · React Native · BT07
          </Text>

          <Text style={styles.footerText}>
            © 2026 KHOI BARBER
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 17,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  headerButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 11,
    gap: 6,
    borderRadius: 7,
  },
  headerButtonText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
  },
  container: {
    padding: 17,
    paddingBottom: 25,
  },
  hero: {
    height: 380,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24,
  },
  heroFrame: {
    position: 'absolute',
    top: 9,
    bottom: 9,
    left: 9,
    right: 9,
    borderWidth: 1,
    borderColor: '#D0BA8D80',
    borderRadius: 8,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroBrand: {
    color: COLORS.white,
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '700',
    textShadowColor: '#000000',
    textShadowRadius: 6,
  },
  circleButton: {
    width: 35,
    height: 35,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#132D2380',
    borderWidth: 1,
    borderColor: COLORS.goldLight,
  },
  heroContent: {
    paddingBottom: 3,
  },
  heroTitle: {
    fontFamily: FONTS.serif,
    fontSize: 37,
    lineHeight: 43,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  heroAccent: {
    fontFamily: FONTS.serif,
    fontStyle: 'italic',
    fontSize: 32,
    lineHeight: 40,
    color: COLORS.goldLight,
  },
  heroDescription: {
    color: '#E5DFD3',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 13,
    marginBottom: 20,
  },
  heroButton: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    backgroundColor: COLORS.goldLight,
    padding: 13,
    borderRadius: 6,
    gap: 12,
  },
  heroButtonText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  carouselControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
  },
  arrow: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.border,
  },
  activeDot: {
    width: 28,
    backgroundColor: COLORS.goldDark,
  },
  infoStrip: {
    flexDirection: 'row',
    paddingVertical: 17,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  infoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '500',
  },
  verticalLine: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  section: {
    marginTop: 27,
    marginBottom: 19,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 2,
    color: COLORS.goldDark,
    fontWeight: '700',
  },
  collectionTitle: {
    fontFamily: FONTS.serif,
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 7,
  },
  description: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 7,
  },
  searchBox: {
    minHeight: 51,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 9,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  searchInput: {
    flex: 1,
    color: COLORS.primary,
    fontSize: 13,
  },
  categories: {
    gap: 7,
    paddingVertical: 16,
  },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: COLORS.card,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '500',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  resultText: {
    fontSize: 11,
    color: COLORS.muted,
  },
  resetText: {
    fontSize: 11,
    color: COLORS.goldDark,
    fontWeight: '600',
  },
  empty: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
    gap: 10,
  },
  emptyTitle: {
    fontFamily: FONTS.serif,
    fontSize: 22,
    color: COLORS.primary,
  },
  quote: {
    paddingVertical: 25,
    paddingHorizontal: 10,
    alignItems: 'center',
    gap: 8,
  },
  goldLine: {
    height: 1,
    width: 45,
    backgroundColor: COLORS.gold,
    marginBottom: 12,
  },
  quoteTitle: {
    fontFamily: FONTS.serif,
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 23,
    textAlign: 'center',
  },
  quoteAccent: {
    fontFamily: FONTS.serif,
    fontSize: 25,
    fontStyle: 'italic',
    color: COLORS.goldDark,
    textAlign: 'center',
  },
  footer: {
    padding: 25,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center',
  },
  footerSlogan: {
    fontFamily: FONTS.serif,
    fontStyle: 'italic',
    color: COLORS.goldLight,
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
  },
  footerLine: {
    height: 1,
    width: '100%',
    backgroundColor: '#677C6E',
    marginVertical: 23,
  },
  footerLabel: {
    color: COLORS.goldLight,
    fontSize: 9,
    letterSpacing: 2,
  },
  author: {
    fontFamily: FONTS.serif,
    color: COLORS.goldLight,
    fontSize: 26,
    fontStyle: 'italic',
    marginVertical: 9,
  },
  footerText: {
    color: '#D0D3C6',
    fontSize: 10,
    marginTop: 9,
    textAlign: 'center',
  },
});