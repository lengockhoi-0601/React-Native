import React, { useEffect, useState } from 'react';
import {
  View, Text, ImageBackground, StyleSheet, Pressable,
  ScrollView, Platform, Share, Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '../context/AppContext';
import { destinations } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';
import SectionHeader from '../components/SectionHeader';
import { Panel, Action, Empty, Footer, TripForm, useContentWidth } from '../components/ScreenUI';

export default function DetailScreen({ route, navigation }) {
  const {
    theme, isFavorite, toggleFavorite, isVisited, toggleVisited,
    addRecent, addTrip, showToast,
  } = useApp();

  const viewport = useContentWidth();
  const insets = useSafeAreaInsets();
  const desktop = viewport.width >= 900;
  const item = destinations.find((destination) => destination.id === String(route.params?.id));
  const id = item?.id;
  const [editingTrip, setEditingTrip] = useState(false);
  const [shareText, setShareText] = useState('');

  useEffect(() => {
    if (id) addRecent(id);
    setEditingTrip(false);
    setShareText('');
  }, [id, addRecent]);

  const back = () => navigation.canGoBack()
    ? navigation.goBack()
    : navigation.navigate('MainDrawer', { screen: 'MainTabs', params: { screen: 'Home' } });

  if (!item) {
    return <View style={{ flex: 1, padding: 20, backgroundColor: theme.background }}>
      <Empty title="Không tìm thấy điểm đến" actionLabel="Quay lại" onAction={back}/>
    </View>;
  }

  const saved = isFavorite(id);
  const visited = isVisited(id);
  const related = destinations
    .filter((destination) => destination.id !== id)
    .map((destination) => ({ destination,
      score: Number(destination.category === item.category) * 2 + Number(destination.region === item.region) }))
    .sort((a, b) => b.score - a.score || b.destination.rating - a.destination.rating)
    .slice(0, 3).map((entry) => entry.destination);

  const shareDestination = async () => {
    const content = `KHOI. ADVENTURE — ${item.name}\n${item.tagline}\n${item.description}`;
    try {
      if (Platform.OS === 'web') {
        if (globalThis.navigator?.share) await globalThis.navigator.share({ title: item.name, text: content });
        else if (globalThis.navigator?.clipboard) {
          await globalThis.navigator.clipboard.writeText(content);
          showToast('Đã sao chép thông tin điểm đến');
        } else setShareText(content);
      } else await Share.share({ title: item.name, message: content });
    } catch (error) {
      if (error?.name !== 'AbortError') {
        setShareText(content);
        showToast('Bạn có thể sao chép nội dung bên dưới', 'info');
      }
    }
  };

  const openMap = async () => {
    try {
      const query = encodeURIComponent(`${item.name}, ${item.location}, Việt Nam`);
      await Linking.openURL('https://www.google.com/maps/search/?api=1&query=' + query);
    } catch { showToast('Không thể mở bản đồ', 'error'); }
  };

  const createTrip = (data) => {
    const trip = addTrip({ ...data, destinationId: id });
    if (trip) setEditingTrip(false);
  };

  const facts = [
    { icon: 'time-outline', label: 'Thời gian', value: item.duration },
    { icon: 'trail-sign-outline', label: 'Độ khó', value: item.difficulty },
    { icon: 'calendar-outline', label: 'Mùa gợi ý', value: item.season },
    { icon: 'wallet-outline', label: 'Chi phí mẫu', value: item.budget },
  ];

  return (
    <View onLayout={viewport.onLayout} style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.container, { paddingBottom: Math.max(insets.bottom, 20) + 20 }]}>
        <View style={styles.toolbar}>
          <Action title="Quay lại" icon="arrow-back" onPress={back} variant="secondary"/>
          <Text numberOfLines={1} style={{ flex: 1, color: theme.primary, textAlign: 'center', fontWeight: '900', fontSize: 13 }}>Chi tiết điểm đến</Text>
          <Pressable onPress={shareDestination} accessibilityLabel="Chia sẻ điểm đến"
            style={[styles.circle, { backgroundColor: theme.category }]}>
            <Ionicons name="share-social-outline" size={22} color={theme.primary}/>
          </Pressable>
        </View>

        <ImageBackground source={{ uri: item.image }} resizeMode="cover"
          style={[styles.hero, { minHeight: desktop ? 450 : 330 }]}>
          <LinearGradient colors={['rgba(0,0,0,0.05)', 'rgba(10,28,20,0.88)']} style={styles.overlay}>
            <View style={styles.heroTop}>
              <Text style={styles.region}>{item.region?.toUpperCase() || 'VIỆT NAM'}</Text>
              <Pressable accessibilityLabel={saved ? 'Bỏ yêu thích' : 'Lưu yêu thích'}
                accessibilityState={{ selected: saved }} onPress={() => toggleFavorite(id)}
                style={[styles.circle, { backgroundColor: '#FFFFFF' }]}>
                <Ionicons name={saved ? 'heart' : 'heart-outline'} size={24} color={saved ? '#E05252' : '#183D32'}/>
              </Pressable>
            </View>
            <View style={{ gap: 9 }}>
              <Text style={[styles.heroTitle, { fontSize: desktop ? 57 : 39 }]}>{item.name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="location-outline" size={16} color="#FFC095"/>
                <Text style={{ color: '#FFFFFF', fontSize: 13 }}>{item.location}</Text>
              </View>
              <Text style={{ color: '#E2EBE4', fontSize: 15, lineHeight: 23 }}>{item.tagline}</Text>
            </View>
          </LinearGradient>
        </ImageBackground>

        <View style={[styles.facts, { flexWrap: 'wrap' }]}>
          {facts.map((fact) => (
            <View key={fact.label} style={[styles.fact, {
              minWidth: desktop ? 155 : '43%', backgroundColor: theme.surface, borderColor: theme.border,
            }]}>
              <Ionicons name={fact.icon} size={23} color={theme.accent}/>
              <Text style={{ color: theme.muted, fontSize: 11, textAlign: 'center' }}>{fact.label}</Text>
              <Text style={{ color: theme.text, fontSize: 13, fontWeight: '800', textAlign: 'center' }}>{fact.value}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.body, desktop && { flexDirection: 'row' }]}>
          <View style={{ flex: 2, minWidth: 0, gap: 15 }}>
            <Panel>
              <Text style={[styles.heading, { color: theme.text }]}>Về điểm đến</Text>
              <Text style={[styles.description, { color: theme.muted }]}>{item.description}</Text>
              <View style={styles.tags}>
                {(item.highlights || []).map((tag) => <View key={tag} style={[styles.tag, { backgroundColor: theme.category }]}>
                  <Text style={{ color: theme.primary, fontSize: 12, fontWeight: '700' }}>{tag}</Text>
                </View>)}
              </View>
            </Panel>
            <Panel>
              <Text style={[styles.heading, { color: theme.text }]}>Trải nghiệm gợi ý</Text>
              {(item.activities || []).map((activity) => (
                <View key={activity} style={styles.activity}>
                  <View style={[styles.activityIcon, { backgroundColor: theme.category }]}>
                    <Ionicons name="compass-outline" size={20} color={theme.primary}/>
                  </View>
                  <Text style={{ flex: 1, color: theme.text, fontSize: 14, lineHeight: 22 }}>{activity}</Text>
                </View>
              ))}
            </Panel>
          </View>

          <View style={{ flex: 1, minWidth: 0, gap: 15 }}>
            <Panel>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
                <Ionicons name="star" size={27} color="#D9A441"/>
                <Text style={{ fontSize: 29, fontWeight: '900', color: theme.text }}>{item.rating.toFixed(1)}/5</Text>
              </View>
              <Text style={{ color: theme.muted, fontSize: 12, lineHeight: 19 }}>Đánh giá, độ khó, thời gian và chi phí là dữ liệu minh họa cho bài tập.</Text>

              <Action title={saved ? 'Bỏ yêu thích' : 'Lưu yêu thích'} icon={saved ? 'heart' : 'heart-outline'}
                variant={saved ? 'secondary' : 'accent'} onPress={() => toggleFavorite(id)}/>
              <Action title={visited ? 'Bỏ đánh dấu đã đến' : 'Đánh dấu đã đến'}
                icon={visited ? 'checkmark-circle' : 'footsteps-outline'} variant="secondary" onPress={() => toggleVisited(id)}/>
              <Action title="Xem trên bản đồ" icon="map-outline" variant="secondary" onPress={openMap}/>
              <Action title="Lập kế hoạch chuyến đi" icon="calendar-outline"
                onPress={() => setEditingTrip((old) => !old)}/>
              {!!shareText && <Text selectable style={{ color: theme.text, lineHeight: 22, fontSize: 12 }}>{shareText}</Text>}
            </Panel>

            {editingTrip && (
              <Panel>
                <Text style={[styles.heading, { color: theme.text }]}>Kế hoạch mới</Text>
                <TripForm key={id} initial={{ title: `Khám phá ${item.name}`, days: 3 }}
                  onSubmit={createTrip} onCancel={() => setEditingTrip(false)}/>
                <Text style={{ color: theme.muted, fontSize: 12, lineHeight: 19 }}>Kế hoạch được lưu trên thiết bị và quản lý trong tab Cá nhân.</Text>
              </Panel>
            )}
          </View>
        </View>

        <SectionHeader title="Có thể bạn cũng thích" subtitle="Gợi ý theo danh mục và vùng miền"/>
        <View style={[styles.relatedGrid, { flexDirection: desktop ? 'row' : 'column' }]}>
          {related.map((destination) => (
            <View key={destination.id} style={{ flex: desktop ? 1 : undefined, minWidth: 0 }}>
              <DestinationCard item={destination} onPress={(next) => navigation.push('Detail', { id: next.id })}/>
            </View>
          ))}
        </View>
        <Footer/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 1440, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 18, gap: 18 },
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  hero: { overflow: 'hidden', borderRadius: 25, backgroundColor: '#183D32' },
  overlay: { flex: 1, padding: 24, justifyContent: 'space-between', gap: 30 },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  circle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  region: { color: '#FFC095', fontSize: 12, fontWeight: '900', letterSpacing: 1.4 },
  heroTitle: { color: '#FFFFFF', fontWeight: '900', letterSpacing: -1.4 },
  facts: { flexDirection: 'row', gap: 10 },
  fact: { flex: 1, borderWidth: 1, borderRadius: 17, padding: 14, alignItems: 'center', gap: 8 },
  body: { gap: 15 },
  heading: { fontSize: 22, fontWeight: '900' },
  description: { fontSize: 15, lineHeight: 26 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { padding: 9, borderRadius: 9 },
  activity: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  activityIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  relatedGrid: { gap: 15, alignItems: 'stretch' },
});