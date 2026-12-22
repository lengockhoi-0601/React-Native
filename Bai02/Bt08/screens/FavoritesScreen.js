import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import FavoriteCard from '../components/FavoriteCard';
import SectionHeader from '../components/SectionHeader';
import { Header, Heading, Panel, Action, Options, Empty, Footer, useContentWidth } from '../components/ScreenUI';

export default function FavoritesScreen({ navigation }) {
  const { theme, favorites, favoriteCount, isVisited, clearFavorites } = useApp();
  const viewport = useContentWidth();
  const columns = viewport.width >= 1050 ? 2 : 1;
  const [filter, setFilter] = useState('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = useMemo(() =>
    favorites.filter((item) => filter === 'all' ||
      (filter === 'visited' ? isVisited(item.id) : !isVisited(item.id))),
    [favorites, filter, isVisited]);
  const visitedSaved = favorites.filter((item) => isVisited(item.id)).length;

  const header = (
    <View style={{ gap: 17 }}>
      <Header navigation={navigation}/>
      <Heading title="Những nơi muốn đến." subtitle="Bộ sưu tập hành trình của riêng bạn."/>
      <LinearGradient colors={['#183D32', '#102B23']} style={styles.summary}>
        <View style={{ flex: 1, gap: 9 }}>
          <Text style={{ color: '#A8B9A3', fontSize: 11, fontWeight: '800' }}>ĐỊA ĐIỂM ĐÃ LƯU</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 52, fontWeight: '900' }}>{String(favoriteCount).padStart(2, '0')}</Text>
          <Text style={{ color: '#DDE9E1', fontSize: 13, lineHeight: 20 }}>{visitedSaved} đã đến · {favoriteCount - visitedSaved} muốn đến</Text>
        </View>
        <Ionicons name="bookmark-outline" size={65} color="#FFC095"/>
      </LinearGradient>

      <Options options={[
        { id: 'all', name: 'Tất cả' },
        { id: 'planned', name: 'Muốn đến' },
        { id: 'visited', name: 'Đã đến' },
      ]} value={filter} onChange={setFilter}/>

      <SectionHeader title="Bộ sưu tập" subtitle={`${filtered.length} điểm đến`}
        actionLabel={favoriteCount > 0 ? 'Xóa tất cả' : undefined}
        onAction={() => setConfirmClear(true)}/>

      {confirmClear && favoriteCount > 0 && (
        <Panel>
          <Text style={{ color: theme.text, fontSize: 14, fontWeight: '800' }}>Xóa toàn bộ địa điểm yêu thích?</Text>
          <Text style={{ color: theme.muted, fontSize: 12, lineHeight: 19 }}>Danh sách đã đến và kế hoạch chuyến đi vẫn được giữ nguyên.</Text>
          <View style={styles.actions}>
            <Action title="Hủy" variant="secondary" onPress={() => setConfirmClear(false)}/>
            <Action title="Xác nhận xóa" icon="trash-outline" variant="danger"
              onPress={() => { clearFavorites(); setConfirmClear(false); setFilter('all'); }}/>
          </View>
        </Panel>
      )}
    </View>
  );

  return (
    <View onLayout={viewport.onLayout} style={{ flex: 1, backgroundColor: theme.background }}>
      <FlatList
        key={`favorites-${columns}`}
        data={filtered}
        numColumns={columns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={columns > 1 ? { gap: 14 } : undefined}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <View style={{ flex: 1, minWidth: 0, maxWidth: columns === 2 ? '49%' : '100%' }}>
            <FavoriteCard item={item} onPress={(destination) => navigation.navigate('Detail', { id: destination.id })}/>
          </View>
        )}
        ListEmptyComponent={<Empty title={favoriteCount ? 'Không có địa điểm phù hợp' : 'Bộ sưu tập đang chờ bạn'}
          icon="heart-outline" text={favoriteCount ? 'Hãy chọn bộ lọc khác.' : 'Lưu những điểm đến bạn muốn khám phá.'}
          actionLabel={favoriteCount ? 'Xem tất cả' : 'Khám phá ngay'}
          onAction={() => favoriteCount ? setFilter('all') : navigation.navigate('Home')}/>}
        ListFooterComponent={<Footer/>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 1400, alignSelf: 'center', paddingHorizontal: 20, paddingBottom: 30 },
  summary: { padding: 24, flexDirection: 'row', alignItems: 'center', gap: 16, borderRadius: 23 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});