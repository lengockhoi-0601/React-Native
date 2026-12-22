import React from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import {
  NavigationContainer, DefaultTheme, DarkTheme, getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useApp } from '../context/AppContext';
import { STUDENT, APP_CONFIG, BREAKPOINTS } from '../constants/theme';
import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DetailScreen from '../screens/DetailScreen';
import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ContactScreen from '../screens/ContactScreen';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

const tabs = [
  { name: 'Home', label: 'Trang chủ', icon: 'compass-outline', active: 'compass', component: HomeScreen },
  { name: 'Favorites', label: 'Yêu thích', icon: 'heart-outline', active: 'heart', component: FavoritesScreen },
  { name: 'Profile', label: 'Cá nhân', icon: 'person-outline', active: 'person', component: ProfileScreen },
];
const extras = [
  { name: 'About', label: 'Giới thiệu', icon: 'information-circle-outline', active: 'information-circle', component: AboutScreen },
  { name: 'Settings', label: 'Cài đặt', icon: 'settings-outline', active: 'settings', component: SettingsScreen },
  { name: 'Contact', label: 'Liên hệ', icon: 'mail-outline', active: 'mail', component: ContactScreen },
];

function MainTabs() {
  const { theme, favoriteCount } = useApp();
  return (
    <Tab.Navigator initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.muted,
        tabBarHideOnKeyboard: true,
        tabBarStyle: { backgroundColor: theme.surface, borderTopColor: theme.border, minHeight: 65, paddingTop: 6 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarIcon: ({ focused, color }) => {
          const item = tabs.find((tab) => tab.name === route.name);
          return <View style={[styles.tabIcon, focused && { backgroundColor: theme.category }]}>
            <Ionicons name={focused ? item.active : item.icon} size={23} color={focused ? theme.accent : color}/>
          </View>;
        },
      })}>
      {tabs.map((item) => (
        <Tab.Screen key={item.name} name={item.name} component={item.component}
          options={{
            title: item.label,
            tabBarBadge: item.name === 'Favorites' && favoriteCount > 0 ? favoriteCount : undefined,
            tabBarBadgeStyle: { backgroundColor: '#B85420', color: '#FFFFFF', fontWeight: '800' },
          }}/>
      ))}
    </Tab.Navigator>
  );
}

function DrawerContent(props) {
  const { navigation, state } = props;
  const { profile, favoriteCount, explorerLevel, isDarkMode, toggleTheme } = useApp();
  const { width } = useWindowDimensions();
  const desktop = width >= BREAKPOINTS.desktop;
  const route = state.routes[state.index];
  const selected = route.name === 'MainTabs'
    ? (getFocusedRouteNameFromRoute(route) || 'Home')
    : route.name;

  const visit = (item, tab = false) => {
    if (tab) navigation.navigate('MainTabs', { screen: item.name });
    else navigation.navigate(item.name);
    if (!desktop) navigation.closeDrawer();
  };

  const menuItem = (item, tab) => {
    const active = selected === item.name;
    return (
      <Pressable key={item.name} onPress={() => visit(item, tab)}
        accessibilityRole="button" accessibilityState={{ selected: active }}
        style={({ pressed }) => [styles.menuItem, active && styles.active, { opacity: pressed ? 0.75 : 1 }]}>
        <Ionicons name={active ? item.active : item.icon} size={22} color={active ? '#FFFFFF' : '#A8B9A3'}/>
        <Text style={[styles.menuText, active && { color: '#FFFFFF', fontWeight: '800' }]}>{item.label}</Text>
        {item.name === 'Favorites' && favoriteCount > 0 && (
          <View style={styles.badge}><Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '800' }}>{favoriteCount}</Text></View>
        )}
        {active && <Ionicons name="chevron-forward" size={16} color="#FFFFFF"/>}
      </Pressable>
    );
  };

  return (
    <LinearGradient colors={isDarkMode ? ['#10231B', '#0C1913'] : ['#183D32', '#102B23']} style={{ flex: 1 }}>
      <DrawerContentScrollView {...props} showsVerticalScrollIndicator={false} contentContainerStyle={styles.drawerScroll}>
        <View style={styles.brandTop}>
          <View style={styles.logo}><Ionicons name="compass" size={30} color="#FFFFFF"/></View>
          {!desktop && <Pressable accessibilityLabel="Đóng menu" onPress={() => navigation.closeDrawer()} hitSlop={8}>
            <Ionicons name="close" size={24} color="#FFFFFF"/>
          </Pressable>}
        </View>
        <Text style={styles.brand}>KHOI.</Text>
        <Text style={styles.brandSub}>A D V E N T U R E</Text>
        <Text style={styles.tagline}>{STUDENT.slogan}</Text>
        <View style={styles.divider}/>
        <Text style={styles.menuHeading}>KHÁM PHÁ</Text>
        {tabs.map((item) => menuItem(item, true))}
        <View style={styles.divider}/>
        <Text style={styles.menuHeading}>ỨNG DỤNG</Text>
        {extras.map((item) => menuItem(item, false))}
        <View style={styles.divider}/>

        <Pressable onPress={toggleTheme} style={styles.themeRow} accessibilityLabel="Chuyển giao diện sáng tối">
          <Ionicons name={isDarkMode ? 'sunny-outline' : 'moon-outline'} size={21} color="#FFC095"/>
          <Text style={styles.menuText}>{isDarkMode ? 'Giao diện sáng' : 'Giao diện tối'}</Text>
          <View style={[styles.switchTrack, { backgroundColor: isDarkMode ? '#E87936' : '#52796F' }]}>
            <View style={[styles.switchKnob, { alignSelf: isDarkMode ? 'flex-end' : 'flex-start' }]}/>
          </View>
        </Pressable>

        <View style={{ flex: 1, minHeight: 24 }}/>
        <Pressable onPress={() => visit(tabs[2], true)} style={styles.profile}>
          <View style={styles.avatar}><Text style={{ color: '#FFFFFF', fontWeight: '900' }}>{profile.avatar || STUDENT.avatar}</Text></View>
          <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
            <Text numberOfLines={1} style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '800' }}>{profile.name || STUDENT.name}</Text>
            <Text numberOfLines={1} style={{ color: '#A8B9A3', fontSize: 10 }}>{explorerLevel}</Text>
          </View>
        </Pressable>
        <Text style={styles.footer}>TravellingApp · {STUDENT.version}{'\n'}{STUDENT.studentId}</Text>
      </DrawerContentScrollView>
    </LinearGradient>
  );
}

function MainDrawer() {
  const { theme } = useApp();
  const { width } = useWindowDimensions();
  const desktop = width >= BREAKPOINTS.desktop;

  return (
    <Drawer.Navigator initialRouteName="MainTabs" defaultStatus="closed"
      drawerContent={(props) => <DrawerContent {...props}/>}
      screenOptions={{
        headerShown: false,
        drawerType: desktop ? 'permanent' : 'front',
        drawerPosition: 'left',
        swipeEnabled: !desktop,
        overlayColor: 'rgba(0,0,0,0.45)',
        drawerStyle: { width: desktop ? APP_CONFIG.drawerWidth : Math.min(300, width * 0.85), backgroundColor: '#183D32', borderRightWidth: 0 },
        sceneStyle: { backgroundColor: theme.background },
      }}>
      <Drawer.Screen name="MainTabs" component={MainTabs} options={{ title: 'Khám phá' }}/>
      {extras.map((item) => <Drawer.Screen key={item.name} name={item.name} component={item.component} options={{ title: item.label }}/>)}
    </Drawer.Navigator>
  );
}

export default function AppNavigator() {
  const { theme, isDarkMode } = useApp();
  const base = isDarkMode ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors, primary: theme.primary, background: theme.background,
      card: theme.surface, text: theme.text, border: theme.border, notification: theme.accent,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator initialRouteName="MainDrawer"
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.background }, animation: 'slide_from_right' }}>
        <Stack.Screen name="MainDrawer" component={MainDrawer}/>
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết địa điểm', gestureEnabled: true }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  drawerScroll: { flexGrow: 1, paddingHorizontal: 17, paddingBottom: 20 },
  brandTop: { marginTop: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13 },
  logo: { backgroundColor: '#B85420', width: 53, height: 53, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  brand: { color: '#FFFFFF', fontSize: 38, fontWeight: '900', letterSpacing: -1 },
  brandSub: { color: '#FFC095', fontSize: 10, fontWeight: '800', marginTop: 3 },
  tagline: { color: '#A8B9A3', fontSize: 12, lineHeight: 18, marginTop: 10 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.12)', marginVertical: 17 },
  menuHeading: { color: '#A8B9A3', fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 8, paddingLeft: 10 },
  menuItem: { minHeight: 47, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4, padding: 11 },
  active: { backgroundColor: '#B85420' },
  menuText: { flex: 1, fontSize: 13, color: '#DDE9E1', fontWeight: '600' },
  badge: { minWidth: 21, height: 21, backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 7, paddingHorizontal: 4, justifyContent: 'center', alignItems: 'center' },
  themeRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11 },
  switchTrack: { width: 34, height: 20, borderRadius: 10, padding: 3, justifyContent: 'center' },
  switchKnob: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#FFFFFF' },
  profile: { flexDirection: 'row', alignItems: 'center', padding: 10, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 14, gap: 10 },
  avatar: { width: 39, height: 39, borderRadius: 13, backgroundColor: '#B85420', alignItems: 'center', justifyContent: 'center' },
  footer: { color: '#A8B9A3', fontSize: 10, lineHeight: 17, textAlign: 'center', marginTop: 15 },
  tabIcon: { width: 50, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 11 },
});