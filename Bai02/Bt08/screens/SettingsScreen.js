import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { STUDENT } from '../constants/theme';
import SectionHeader from '../components/SectionHeader';
import { Page, Header, Heading, Panel, Action, Footer } from '../components/ScreenUI';

export default function SettingsScreen({ navigation }) {
  const {
    theme, isDarkMode, toggleTheme, favoriteCount, visitedCount, recentIds, tripCount,
    clearFavorites, clearRecent, resetProfile, resetAllData,
  } = useApp();
  const [pending, setPending] = useState(null);

  const commands = {
    favorites: { title: 'Xóa yêu thích', detail: 'Chỉ xóa danh sách yêu thích. Các dữ liệu khác được giữ nguyên.', run: clearFavorites },
    recent: { title: 'Xóa lịch sử xem', detail: 'Xóa danh sách địa điểm đã xem gần đây.', run: clearRecent },
    profile: { title: 'Khôi phục hồ sơ', detail: 'Tên, avatar, danh hiệu và giới thiệu trở về thông tin mặc định.', run: resetProfile },
    all: { title: 'Khôi phục toàn bộ', detail: 'Xóa yêu thích, dấu chân, lịch sử và kế hoạch; đặt lại hồ sơ và giao diện sáng. Thao tác không thể hoàn tác.', run: resetAllData },
  };

  function SettingRow({ icon, label, value, right }) {
    return (
      <View style={styles.row}>
        <View style={[styles.icon, { backgroundColor: theme.category }]}>
          <Ionicons name={icon} size={22} color={theme.primary}/>
        </View>
        <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
          <Text style={{ color: theme.text, fontWeight: '800', fontSize: 14 }}>{label}</Text>
          {!!value && <Text style={{ color: theme.muted, fontSize: 12, lineHeight: 19 }}>{value}</Text>}
        </View>
        {right}
      </View>
    );
  }

  return (
    <Page maxWidth={1100}>
      <Header navigation={navigation} fromDrawer/>
      <Heading title="Cài đặt ứng dụng." subtitle="Cá nhân hóa giao diện và quản lý dữ liệu trên thiết bị."/>
      <SectionHeader title="Giao diện"/>
      <Panel>
        <SettingRow icon={isDarkMode ? 'moon-outline' : 'sunny-outline'} label="Chế độ tối"
          value={isDarkMode ? 'Đang sử dụng Dark Mode' : 'Đang sử dụng Light Mode'}
          right={<Switch accessibilityLabel="Chế độ tối" value={isDarkMode} onValueChange={toggleTheme}
            trackColor={{ false: '#A8B9A3', true: '#E87936' }} thumbColor="#FFFFFF"/>}/>
        <View style={[styles.divider, { backgroundColor: theme.border }]}/>
        <SettingRow icon="language-outline" label="Ngôn ngữ" value="Tiếng Việt"/>
        <View style={[styles.divider, { backgroundColor: theme.border }]}/>
        <SettingRow icon="color-palette-outline" label="Phong cách" value="Adventure Explorer · Ultimate Premium 2.0"/>
        <View style={{ flexDirection: 'row', gap: 9 }}>
          {['#183D32', '#E87936', '#F4F2E9', '#A8B9A3', '#14221C'].map((color) =>
            <View key={color} style={{ flex: 1, height: 32, borderRadius: 9, borderWidth: 1, borderColor: theme.border, backgroundColor: color }}/>)}
        </View>
      </Panel>

      <SectionHeader title="Dữ liệu cá nhân" subtitle="Lưu cục bộ bằng AsyncStorage"/>
      <Panel>
        <SettingRow icon="heart-outline" label="Yêu thích" value={`${favoriteCount} điểm đến`}/>
        <SettingRow icon="footsteps-outline" label="Đã đến" value={`${visitedCount} điểm đến`}/>
        <SettingRow icon="time-outline" label="Lịch sử" value={`${recentIds.length} điểm đến`}/>
        <SettingRow icon="calendar-outline" label="Kế hoạch" value={`${tripCount} chuyến đi`}/>
        <View style={[styles.divider, { backgroundColor: theme.border }]}/>
        <Action title="Xóa yêu thích" icon="trash-outline" variant="danger" onPress={() => setPending('favorites')}/>
        <Action title="Xóa lịch sử xem" icon="time-outline" variant="danger" onPress={() => setPending('recent')}/>
        <Action title="Khôi phục hồ sơ" icon="person-outline" variant="secondary" onPress={() => setPending('profile')}/>
        <Action title="Khôi phục toàn bộ ứng dụng" icon="refresh-outline" variant="danger" onPress={() => setPending('all')}/>
      </Panel>

      {!!pending && (
        <Panel>
          <Ionicons name="warning-outline" size={29} color={theme.danger}/>
          <Text style={{ color: theme.text, fontSize: 18, fontWeight: '900' }}>{commands[pending].title}</Text>
          <Text style={{ color: theme.muted, fontSize: 13, lineHeight: 22 }}>{commands[pending].detail}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Action title="Hủy" variant="secondary" onPress={() => setPending(null)}/>
            <Action title="Xác nhận" variant="danger" icon="checkmark-outline"
              onPress={() => { commands[pending].run(); setPending(null); }}/>
          </View>
        </Panel>
      )}

      <SectionHeader title="Thông tin ứng dụng"/>
      <Panel>
        <SettingRow icon="information-circle-outline" label="Phiên bản" value={`${STUDENT.appName} ${STUDENT.version}`}/>
        <SettingRow icon="code-slash-outline" label="Nhà phát triển" value={STUDENT.name}/>
        <SettingRow icon="school-outline" label="Mã sinh viên" value={STUDENT.studentId}/>
        <Action title="Xem giới thiệu" variant="secondary" icon="arrow-forward" onPress={() => navigation.navigate('About')}/>
      </Panel>
      <Footer/>
    </Page>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
  icon: { width: 44, height: 44, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1 },
});