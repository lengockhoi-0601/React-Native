
import React, {
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useApp } from '../context/AppContext';
import { STUDENT } from '../constants/theme';

import {
  destinations,
  regions,
  difficulties,
  sortOptions,
} from '../data/destinations';

import HeroCarousel from '../components/HeroCarousel';
import CategoryList from '../components/CategoryList';
import DestinationCard from '../components/DestinationCard';
import SectionHeader from '../components/SectionHeader';

import {
  Header,
  Panel,
  Action,
  Options,
  Empty,
  Footer,
  useContentWidth,
} from '../components/ScreenUI';

// =========================================
// CẤU HÌNH
// =========================================

const MAX_WIDTH = 1440;
const PAGE_PADDING = 20;
const CARD_GAP = 16;

const normalize = (value = '') =>
  String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

const difficultyRank = {
  'Dễ dàng': 0,
  'Trung bình': 1,
  'Thử thách': 2,
};

// Tạo danh sách các hàng có chiều rộng đồng đều
function buildRows(items, columns) {
  const rows = [];

  for (
    let i = 0;
    i < items.length;
    i += columns
  ) {
    rows.push({
      id: `row-${i}`,
      items: items.slice(i, i + columns),
    });
  }

  return rows;
}

// =========================================
// HOME SCREEN
// =========================================

export default function HomeScreen({ navigation }) {
  const {
    theme,
    profile,
    favoriteCount,
    visitedCount,
    recentDestinations,
    clearRecent,
  } = useApp();

  const viewport = useContentWidth();

  // Chiều rộng vùng nội dung thực tế
  const contentWidth = Math.max(
    1,
    Math.min(viewport.width, MAX_WIDTH)
      - PAGE_PADDING * 2
  );

  // Responsive: tối đa 3 cột
  const columns =
    contentWidth >= 790
      ? 3
      : contentWidth >= 510
      ? 2
      : 1;

  // Tất cả thẻ có cùng chiều rộng
  const cardWidth = Math.floor(
    (
      contentWidth -
      CARD_GAP * (columns - 1)
    ) / columns
  );

  // =========================================
  // STATE
  // =========================================

  const [query, setQuery] = useState('');

  const [category, setCategory] =
    useState('all');

  const [region, setRegion] =
    useState('Tất cả');

  const [difficulty, setDifficulty] =
    useState('Tất cả');

  const [sort, setSort] =
    useState('default');

  const [filtersOpen, setFiltersOpen] =
    useState(false);

  // =========================================
  // TÌM KIẾM VÀ LỌC
  // =========================================

  const filtered = useMemo(() => {
    const term = normalize(query.trim());

    const result = destinations.filter(
      (item) =>
        (
          category === 'all' ||
          item.category === category
        ) &&
        (
          region === 'Tất cả' ||
          item.region === region
        ) &&
        (
          difficulty === 'Tất cả' ||
          item.difficulty === difficulty
        ) &&
        normalize(
          [
            item.name,
            item.location,
            item.tagline,
            item.region,
            ...(item.highlights || []),
          ].join(' ')
        ).includes(term)
    );

    if (sort === 'rating') {
      result.sort(
        (a, b) => b.rating - a.rating
      );
    }

    if (sort === 'name') {
      result.sort(
        (a, b) =>
          a.name.localeCompare(b.name, 'vi')
      );
    }

    if (sort === 'easy') {
      result.sort(
        (a, b) =>
          (difficultyRank[a.difficulty] ?? 99) -
          (difficultyRank[b.difficulty] ?? 99)
      );
    }

    return result;
  }, [
    query,
    category,
    region,
    difficulty,
    sort,
  ]);

  const activeCount =
    Number(category !== 'all') +
    Number(region !== 'Tất cả') +
    Number(difficulty !== 'Tất cả') +
    Number(sort !== 'default');

  const hasFilters =
    activeCount > 0 || query.trim().length > 0;

  // Lưới đồng đều, không dùng Bento Grid
  const rows = useMemo(
    () => buildRows(filtered, columns),
    [filtered, columns]
  );

  // =========================================
  // ĐIỀU HƯỚNG
  // =========================================

  const openDetail = (item) => {
    navigation.navigate('Detail', {
      id: item.id,
    });
  };

  const reset = () => {
    setQuery('');
    setCategory('all');
    setRegion('Tất cả');
    setDifficulty('Tất cả');
    setSort('default');
  };

  const random = () => {
    if (!filtered.length) {
      return;
    }

    const index = Math.floor(
      Math.random() * filtered.length
    );

    openDetail(filtered[index]);
  };

  // =========================================
  // THỐNG KÊ
  // =========================================

  const statistics = [
    {
      label: 'Điểm đến',
      value: destinations.length,
      icon: 'map-outline',
    },
    {
      label: 'Đã lưu',
      value: favoriteCount,
      icon: 'heart-outline',
    },
    {
      label: 'Đã đến',
      value: visitedCount,
      icon: 'footsteps-outline',
    },
  ];

  // =========================================
  // HEADER CONTENT
  // =========================================

  const header = (
    <View style={styles.header}>

      {/* TravelHeader */}
      <Header
        navigation={navigation}
        showGreeting
        title="Hành trình mới đang chờ bạn."
        subtitle={
          `Xin chào ${
            profile?.shortName ||
            STUDENT.shortName
          }! Sẵn sàng khám phá Việt Nam?`
        }
      />

      {/* Thanh tìm kiếm */}
      <View
        style={[
          styles.search,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Ionicons
          name="search-outline"
          size={22}
          color={theme.primary}
        />

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm kiếm điểm đến..."
          placeholderTextColor={theme.muted}
          style={[
            styles.searchInput,
            { color: theme.text },
          ]}
        />

        {!!query && (
          <Pressable
            onPress={() => setQuery('')}
            accessibilityLabel="Xóa tìm kiếm"
          >
            <Ionicons
              name="close-circle"
              size={21}
              color={theme.muted}
            />
          </Pressable>
        )}

        <Pressable
          accessibilityLabel="Bộ lọc nâng cao"
          accessibilityState={{
            expanded: filtersOpen,
          }}
          onPress={() =>
            setFiltersOpen((old) => !old)
          }
          style={[
            styles.filterButton,
            {
              backgroundColor: filtersOpen
                ? theme.primary
                : theme.category,
            },
          ]}
        >
          <Ionicons
            name="options-outline"
            size={22}
            color={
              filtersOpen
                ? theme.dark
                  ? '#14221C'
                  : '#FFFFFF'
                : theme.primary
            }
          />

          {activeCount > 0 && (
            <View
              style={[
                styles.filterBadge,
                {
                  backgroundColor:
                    theme.accent,
                },
              ]}
            >
              <Text style={styles.badgeText}>
                {activeCount}
              </Text>
            </View>
          )}
        </Pressable>
      </View>

      {/* Banner du lịch */}
      <HeroCarousel onPress={openDetail}/>

      {/* Thống kê cá nhân */}
      <View style={styles.stats}>
        {statistics.map((stat) => (
          <View
            key={stat.label}
            style={[
              styles.statCard,
              {
                backgroundColor:
                  theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <View
              style={[
                styles.statIcon,
                {
                  backgroundColor:
                    theme.category,
                },
              ]}
            >
              <Ionicons
                name={stat.icon}
                color={theme.primary}
                size={22}
              />
            </View>

            <Text
              style={[
                styles.statValue,
                { color: theme.text },
              ]}
            >
              {String(stat.value).padStart(
                2,
                '0'
              )}
            </Text>

            <Text
              style={[
                styles.statLabel,
                { color: theme.muted },
              ]}
            >
              {stat.label}
            </Text>
          </View>
        ))}
      </View>

      {/* CategoryList */}
      <CategoryList
        selectedCategory={category}
        onSelect={setCategory}
      />

      {/* Bộ lọc nâng cao */}
      {filtersOpen && (
        <Panel>
          <Text
            style={[
              styles.filterTitle,
              { color: theme.text },
            ]}
          >
            Bộ lọc khám phá
          </Text>

          <Options
            label="Vùng miền"
            options={regions}
            value={region}
            onChange={setRegion}
          />

          <Options
            label="Độ khó"
            options={difficulties}
            value={difficulty}
            onChange={setDifficulty}
          />

          <Options
            label="Sắp xếp"
            options={sortOptions}
            value={sort}
            onChange={setSort}
          />

          <View style={styles.filterActions}>
            <Action
              title="Đặt lại bộ lọc"
              icon="refresh-outline"
              variant="secondary"
              onPress={reset}
              style={{ flex: 1 }}
            />

            <Action
              title="Áp dụng"
              icon="checkmark-outline"
              onPress={() =>
                setFiltersOpen(false)
              }
              style={{ flex: 1 }}
            />
          </View>
        </Panel>
      )}

      {/* Lịch sử địa điểm */}
      {recentDestinations.length > 0 && (
        <View style={styles.recentSection}>
          <SectionHeader
            title="Tiếp tục khám phá"
            subtitle="Địa điểm đã xem gần đây"
            actionLabel="Xóa lịch sử"
            onAction={clearRecent}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={
              false
            }
            contentContainerStyle={
              styles.recentList
            }
          >
            {recentDestinations.map((item) => (
              <Pressable
                key={item.id}
                onPress={() =>
                  openDetail(item)
                }
                style={[
                  styles.recentCard,
                  {
                    backgroundColor:
                      theme.surface,
                    borderColor: theme.border,
                  },
                ]}
              >
                <Image
                  source={{
                    uri: item.image,
                  }}
                  resizeMode="cover"
                  style={[
                    styles.recentImage,
                    {
                      backgroundColor:
                        theme.category,
                    },
                  ]}
                />

                <View
                  style={styles.recentContent}
                >
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.recentName,
                      {
                        color: theme.text,
                      },
                    ]}
                  >
                    {item.name}
                  </Text>

                  <Text
                    numberOfLines={1}
                    style={[
                      styles.recentLocation,
                      {
                        color: theme.muted,
                      },
                    ]}
                  >
                    {item.location}
                  </Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Tiêu đề danh sách điểm đến */}
      <SectionHeader
        title={
          hasFilters
            ? 'Kết quả khám phá'
            : 'Điểm đến nổi bật'
        }
        subtitle={
          `${filtered.length} điểm đến · Đánh giá và chi phí minh họa`
        }
        actionLabel={
          hasFilters ? 'Đặt lại' : undefined
        }
        onAction={reset}
      />

      {/* Khám phá ngẫu nhiên */}
      <View style={styles.randomAction}>
        <Action
          title="Khám phá ngẫu nhiên"
          icon="shuffle-outline"
          variant="secondary"
          onPress={random}
          disabled={!filtered.length}
        />
      </View>
    </View>
  );

  // =========================================
  // MAIN RENDER
  // =========================================

  return (
    <View
      onLayout={viewport.onLayout}
      style={[
        styles.screen,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <FlatList
        data={rows}
        extraData={cardWidth}
        keyExtractor={(row) => row.id}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          styles.container
        }
        ListHeaderComponent={header}
        renderItem={({ item: row }) => (
          <View style={styles.row}>
            {row.items.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.cardWrapper,
                  {
                    width: cardWidth,
                  },
                ]}
              >
                <DestinationCard
                  item={item}
                  onPress={openDetail}
                />
              </View>
            ))}
          </View>
        )}
        ListEmptyComponent={
          <Empty
            icon="search-outline"
            title="Không tìm thấy điểm đến"
            text="Hãy thử từ khóa hoặc bộ lọc khác."
            actionLabel="Xem tất cả"
            onAction={reset}
          />
        }
        ListFooterComponent={<Footer/>}
      />
    </View>
  );
}

// =========================================
// STYLES
// =========================================

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  container: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: PAGE_PADDING,
    paddingBottom: 32,
  },

  header: {
    gap: 17,
  },

  search: {
    minHeight: 56,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 13,
    fontSize: 15,
  },

  filterButton: {
    minWidth: 42,
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 12,
    gap: 5,
  },

  filterBadge: {
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },

  stats: {
    flexDirection: 'row',
    gap: 12,
  },

  statCard: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    gap: 9,
  },

  statIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statValue: {
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: -0.5,
  },

  statLabel: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
  },

  filterTitle: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 4,
  },

  filterActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  recentSection: {
    gap: 10,
  },

  recentList: {
    gap: 12,
    paddingBottom: 4,
  },

  recentCard: {
    width: 170,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },

  recentImage: {
    width: '100%',
    height: 105,
  },

  recentContent: {
    padding: 11,
    gap: 5,
  },

  recentName: {
    fontSize: 14,
    fontWeight: '900',
  },

  recentLocation: {
    fontSize: 11,
  },

  randomAction: {
    alignItems: 'flex-start',
    marginBottom: 18,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: CARD_GAP,
    marginBottom: 17,
  },

  cardWrapper: {
    minWidth: 0,
  },
});
