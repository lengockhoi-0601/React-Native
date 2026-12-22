import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { destinations } from '../data/destinations';
import ProfileInfo from '../components/ProfileInfo';
import SectionHeader from '../components/SectionHeader';
import {
  Page, Header, Heading, Panel, Action, Empty, Footer, TripForm,
} from '../components/ScreenUI';

export default function ProfileScreen({ navigation }) {
  const { theme, profile, trips, updateTrip, removeTrip, visited, visitedCount } = useApp();
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const openDetail = (id) => navigation.navigate('Detail', { id });
  const actions = [
    { label: 'Yêu thích', icon: 'heart-outline', screen: 'Favorites' },
    { label: 'Cài đặt', icon: 'settings-outline', screen: 'Settings' },
    { label: 'Giới thiệu', icon: 'information-circle-outline', screen: 'About' },
    { label: 'Liên hệ', icon: 'mail-outline', screen: 'Contact' },
  ];

  return (
    <Page keyboard>
      <Header navigation={navigation}/>
      <Heading title="Hồ sơ nhà thám hiểm." subtitle={`Không gian riêng của ${profile.name}.`}/>
      <ProfileInfo/>

      <SectionHeader title="Kế hoạch chuyến đi" subtitle={`${trips.length} kế hoạch đã lưu`}/>
      {trips.length === 0 ? (
        <Empty title="Chưa có kế hoạch" icon="calendar-outline"
          text="Mở chi tiết một địa điểm và chọn Lập kế hoạch chuyến đi."
          actionLabel="Chọn điểm đến" onAction={() => navigation.navigate('Home')}/>
      ) : (
        trips.map((trip) => {
          const destination = destinations.find((item) => item.id === String(trip.destinationId));
          const completed = trip.status === 'completed';
          return (
            <Panel key={trip.id}>
              <View style={styles.tripRow}>
                {destination && <Pressable onPress={() => openDetail(destination.id)}>
                  <Image source={{ uri: destination.image }} style={[styles.tripImage, { backgroundColor: theme.category }]}/>
                </Pressable>}

                <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
                  <Text style={{ color: theme.text, fontSize: 18, fontWeight: '900' }}>{trip.title}</Text>
                  <Text style={{ color: theme.muted, fontSize: 12 }}>{destination?.name || 'Điểm đến'} · {trip.days} ngày</Text>
                  <Text style={{ color: theme.muted, fontSize: 12 }}>Khởi hành: {trip.date || 'Chưa xác định'}</Text>
                  <Text style={{ color: completed ? theme.success : theme.primary, fontSize: 12, fontWeight: '800' }}>
                    {completed ? 'Đã hoàn thành' : 'Đã lên kế hoạch'}
                  </Text>
                </View>
              </View>

              {!!trip.note && <Text style={{ color: theme.muted, fontSize: 13, lineHeight: 21 }}>{trip.note}</Text>}

              <View style={styles.actions}>
                {destination && <Action title="Chi tiết" icon="map-outline" variant="secondary" onPress={() => openDetail(destination.id)}/>}
                <Action title={completed ? 'Mở lại' : 'Hoàn thành'} icon="checkmark-circle-outline"
                  variant="secondary" onPress={() => updateTrip(trip.id, { status: completed ? 'planned' : 'completed' })}/>
                <Action title="Sửa" icon="create-outline" variant="secondary" onPress={() => { setEditId(trip.id); setDeleteId(null); }}/>
                <Action title="Xóa" icon="trash-outline" variant="danger" onPress={() => { setDeleteId(trip.id); setEditId(null); }}/>
              </View>

              {editId === trip.id && (
                <TripForm key={trip.id} initial={trip} submitLabel="Lưu thay đổi"
                  onCancel={() => setEditId(null)}
                  onSubmit={(data) => { updateTrip(trip.id, data); setEditId(null); }}/>
              )}

              {deleteId === trip.id && (
                <View style={{ gap: 10 }}>
                  <Text style={{ color: theme.text, fontWeight: '700' }}>Bạn có chắc muốn xóa kế hoạch này?</Text>
                  <View style={styles.actions}>
                    <Action title="Hủy" variant="secondary" onPress={() => setDeleteId(null)}/>
                    <Action title="Xác nhận xóa" variant="danger" onPress={() => { removeTrip(trip.id); setDeleteId(null); }}/>
                  </View>
                </View>
              )}
            </Panel>
          );
        })
      )}

      <SectionHeader title="Dấu chân khám phá" subtitle={`${visitedCount}/${destinations.length} địa điểm đã đến`}/>
      {visited.length === 0 ? (
        <Empty title="Hành trình đầu tiên đang chờ" text="Đánh dấu đã đến tại màn hình chi tiết để lưu dấu chân của bạn."/>
      ) : (
        <View style={styles.visitedGrid}>
          {visited.map((item) => (
            <Pressable key={item.id} onPress={() => openDetail(item.id)}
              style={[styles.visitedCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Image source={{ uri: item.image }} style={[styles.visitedImage, { backgroundColor: theme.category }]}/>
              <View style={styles.visitedText}>
                <Ionicons name="checkmark-circle" size={16} color={theme.success}/>
                <Text numberOfLines={1} style={{ flex: 1, color: theme.text, fontSize: 13, fontWeight: '800' }}>{item.name}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      )}

      <SectionHeader title="Không gian của bạn"/>
      <View style={styles.actions}>
        {actions.map((action) => <Action key={action.screen} title={action.label} icon={action.icon}
          variant="secondary" onPress={() => navigation.navigate(action.screen)}/>)}
      </View>
      <Footer/>
    </Page>
  );
}

const styles = StyleSheet.create({
  tripRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  tripImage: { width: 90, height: 90, borderRadius: 13 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 9 },
  visitedGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  visitedCard: { flexGrow: 1, flexBasis: 140, maxWidth: 240, minWidth: 125, overflow: 'hidden', borderWidth: 1, borderRadius: 15 },
  visitedImage: { width: '100%', height: 105 },
  visitedText: { flexDirection: 'row', alignItems: 'center', gap: 6, padding: 10 },
});