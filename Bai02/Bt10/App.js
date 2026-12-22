// KHOI STUDIO. | ShoppingApp | Lê Ngọc Khôi - CDCNTT18B16
import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, StatusBar, BackHandler, Platform } from 'react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import store from './redux/store';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';
import { COLORS } from './constants/theme';

const SCREENS = { Home:HomeScreen, Detail:DetailScreen, Cart:CartScreen,
  Checkout:CheckoutScreen, Favorites:FavoritesScreen, Orders:OrdersScreen, Profile:ProfileScreen };
const home = () => ({ name:'Home', params:{} });

function AppNavigator() {
  const [routes, setRoutes] = useState([home()]);
  const navigate = useCallback((name, params = {}) => {
    if (!Object.prototype.hasOwnProperty.call(SCREENS, name)) return;
    setRoutes(prev => {
      if (name === 'Home') return [home()];
      const route = { name, params };
      if (prev[prev.length - 1].name === name) return [...prev.slice(0,-1), route];
      const existing = prev.findIndex(r => r.name === name);
      return existing >= 0 ? [...prev.slice(0,existing), route] : [...prev, route];
    });
  }, []);
  const goBack = useCallback(() => setRoutes(prev => prev.length > 1 ? prev.slice(0,-1) : prev), []);
  const reset = useCallback(() => setRoutes([home()]), []);
  const canGoBack = routes.length > 1;
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack) return false;
      goBack(); return true;
    });
    return () => sub.remove();
  }, [canGoBack, goBack]);

  const navigation = { navigate, goBack, reset, canGoBack: () => canGoBack };
  const route = routes[routes.length - 1];
  const Screen = SCREENS[route.name];
  return <View style={styles.screen}>
    <Screen key={route.name + '-' + (route.params.productId || '')} navigation={navigation} route={route}/>
  </View>;
}
export default function App() {
  return <Provider store={store}>
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.background}/>
        <AppNavigator/>
      </SafeAreaView>
    </SafeAreaProvider>
  </Provider>;
}
const styles = StyleSheet.create({ screen: { flex:1, backgroundColor:COLORS.background } });