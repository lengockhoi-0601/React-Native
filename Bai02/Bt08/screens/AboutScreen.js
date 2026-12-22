import React from 'react';
import { View, Text, ImageBackground, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { STUDENT } from '../constants/theme';
import { destinations, featuredDestination } from '../data/destinations';
import SectionHeader from '../components/SectionHeader';
import { Page, Header, Panel, Footer, Action } from '../components/ScreenUI';

const features = [
  ['compass-outline', 'Khám phá', 'Tìm kiếm, lọc và khám phá các địa điểm theo sở thích.'],
  ['heart-outline', 'Bộ sưu tập', 'Lưu yêu thích và đánh dấu các điểm đến đã ghé thăm.'],
  ['calendar-outline', 'Kế hoạch', 'Tạo, chỉnh sửa và quản lý kế hoạch chuyến đi cá nhân.'],
  ['person-outline', 'Explorer Passport', 'Hồ sơ cá nhân, cấp độ khám phá và huy hiệu từ tiến độ thực tế trong ứng dụng.'],
];
const technologies = [
  'React Native', 'Expo Snack', 'JavaScript', 'Tab Navigation', 'Drawer Navigation',
  'Stack Navigation', 'FlatList', 'Flexbox', 'Context API', 'AsyncStorage',
];

export default function AboutScreen({ navigation }) {
  const { theme } = useApp();

  return (
    <Page maxWidth={1280}>
      <Header navigation={navigation} fromDrawer/>
      <ImageBackground source={{ uri: featuredDestination.image }} resizeMode="cover" style={styles.hero}>
        <LinearGradient colors={['rgba(10,30,20,0.2)', 'rgba(10,30,20,0.93)']} style={styles.overlay}>
          <Ionicons name="compass" size={47} color="#FFC095"/>
          <Text style={styles.brand}>{STUDENT.brand}</Text>
          <Text style={styles.edition}>Ultimate Premium · {STUDENT.version}</Text>
          <Text style={styles.slogan}>{STUDENT.slogan}</Text>
        </LinearGradient>
      </ImageBackground>

      <Panel>
        <Text style={[styles.heading, { color: theme.text }]}>Câu chuyện dự án</Text>
        <Text style={[styles.description, { color: theme.muted }]}>
          KHOI. ADVENTURE là ứng dụng TravellingApp của Lê Ngọc Khôi, kết hợp thiết kế giao diện hiện đại với chủ đề khám phá Việt Nam.
          {'\n\n'}Dự án thực hiện Bài tập 8 — Bài 02: Xây dựng giao diện ứng dụng với React Native, thực hành tổ chức component, quản lý trạng thái, Tab, Drawer và Stack Navigation.
        </Text>
        <View style={styles.stats}>
          {[
            [destinations.length, 'Điểm đến'], [7, 'Màn hình'], [5, 'Component bắt buộc'],
          ].map(([value, label]) => <View key={label} style={[styles.stat, { backgroundColor: theme.category }]}>
            <Text style={{ color: theme.primary, fontSize: 27, fontWeight: '900' }}>{value}</Text>
            <Text style={{ color: theme.muted, fontSize: 11, textAlign: 'center' }}>{label}</Text>
          </View>)}
        </View>
      </Panel>

      <SectionHeader title="Trải nghiệm ứng dụng"/>
      <View style={styles.grid}>
        {features.map(([icon, name, description]) =>
          <Panel key={name} style={{ flexGrow: 1, flexBasis: 235 }}>
            <View style={[styles.icon, { backgroundColor: theme.category }]}>
              <Ionicons name={icon} size={26} color={theme.primary}/>
            </View>
            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '900' }}>{name}</Text>
            <Text style={{ color: theme.muted, fontSize: 13, lineHeight: 22 }}>{description}</Text>
          </Panel>
        )}
      </View>

      <Panel>
        <Text style={[styles.heading, { color: theme.text }]}>Công nghệ sử dụng</Text>
        <View style={styles.grid}>{technologies.map((name) => (
          <View key={name} style={[styles.tag, { backgroundColor: theme.category }]}>
            <Text style={{ color: theme.primary, fontSize: 12, fontWeight: '700' }}>{name}</Text>
          </View>
        ))}</View>
        <Text style={{ color: theme.muted, fontSize: 12, lineHeight: 20 }}>
          Ứng dụng phục vụ học tập. Hình ảnh, đánh giá, thời gian, độ khó và chi phí là dữ liệu minh họa; cần xác minh trước khi dùng để lên hành trình thực tế.
        </Text>
      </Panel>

      <Action title="Bắt đầu khám phá" icon="arrow-forward" onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}/>
      <Footer/>
    </Page>
  );
}

const styles = StyleSheet.create({
  hero: { minHeight: 300, backgroundColor: '#183D32', borderRadius: 24, overflow: 'hidden' },
  overlay: { flex: 1, padding: 25, alignItems: 'center', justifyContent: 'center', gap: 13 },
  brand: { color: '#FFFFFF', fontSize: 33, textAlign: 'center', fontWeight: '900', letterSpacing: -0.8 },
  edition: { color: '#FFC095', fontWeight: '700', fontSize: 13 },
  slogan: { color: '#DDE9E1', fontSize: 15, textAlign: 'center', lineHeight: 23 },
  heading: { fontSize: 25, fontWeight: '900' },
  description: { fontSize: 15, lineHeight: 26 },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, minWidth: 0, alignItems: 'center', borderRadius: 13, padding: 12, gap: 5 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  icon: { width: 50, height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tag: { paddingHorizontal: 13, paddingVertical: 10, borderRadius: 10 },
});