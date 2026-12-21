import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  Animated,
  StyleSheet,
  Platform,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import {
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import BrandLogo from './components/BrandLogo';

import HomeScreen from './screens/HomeScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import BookingScreen from './screens/BookingScreen';
import ConfirmationScreen from './screens/ConfirmationScreen';

import { COLORS, FONTS } from './constants/theme';

const Stack = createNativeStackNavigator();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.card,
    text: COLORS.primary,
    border: COLORS.border,
  },
};

function SplashScreen({ onFinish }) {
  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const scale = useRef(
    new Animated.Value(0.92)
  ).current;

  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 650,
        useNativeDriver: Platform.OS !== 'web',
      }),

      Animated.timing(scale, {
        toValue: 1,
        duration: 650,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]);

    animation.start();

    const timer = setTimeout(onFinish, 1500);

    return () => {
      clearTimeout(timer);
      animation.stop();
    };
  }, [opacity, scale, onFinish]);

  return (
    <View style={styles.splash}>
      <View style={styles.splashFrame} />

      <Animated.View
        style={[
          styles.splashContent,
          {
            opacity,
            transform: [{ scale }],
          },
        ]}
      >
        <View style={styles.splashLogo}>
          <Text style={styles.splashMonogram}>
            KB
          </Text>
        </View>

        <BrandLogo light />

        <View style={styles.goldLine} />

        <Text style={styles.splashSlogan}>
          Timeless Style. Refined Gentlemen.
        </Text>
      </Animated.View>

      <Text style={styles.splashAuthor}>
        LÊ NGỌC KHÔI · CDCNTT18B16
      </Text>
    </View>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  const finishSplash = React.useCallback(
    () => setLoading(false),
    []
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.app}>
        <SafeAreaProvider>
          <StatusBar
            style={loading ? 'light' : 'dark'}
          />

          {loading ? (
            <SplashScreen onFinish={finishSplash} />
          ) : (
            <NavigationContainer theme={navigationTheme}>
              <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                  headerShown: false,
                  animation: 'fade',
                  contentStyle: {
                    backgroundColor: COLORS.background,
                  },
                }}
              >
                <Stack.Screen
                  name="Home"
                  component={HomeScreen}
                />

                <Stack.Screen
                  name="ServiceDetail"
                  component={ServiceDetailScreen}
                />

                <Stack.Screen
                  name="Booking"
                  component={BookingScreen}
                />

                <Stack.Screen
                  name="Confirmation"
                  component={ConfirmationScreen}
                  options={{
                    gestureEnabled: false,
                  }}
                />
              </Stack.Navigator>
            </NavigationContainer>
          )}
        </SafeAreaProvider>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#D9DFD4',
  },

  app: {
    width: '100%',
    maxWidth: 520,
    flex: 1,
    backgroundColor: COLORS.background,
  },

  splash: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  splashFrame: {
    position: 'absolute',
    top: 20,
    bottom: 20,
    right: 20,
    left: 20,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 8,
  },

  splashContent: {
    alignItems: 'center',
    gap: 24,
  },

  splashLogo: {
    width: 105,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: COLORS.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  splashMonogram: {
    color: COLORS.goldLight,
    fontFamily: FONTS.serif,
    fontSize: 51,
    letterSpacing: -6,
    paddingRight: 6,
  },

  goldLine: {
    width: 55,
    height: 1,
    backgroundColor: COLORS.gold,
  },

  splashSlogan: {
    fontFamily: FONTS.serif,
    fontStyle: 'italic',
    color: COLORS.goldLight,
    fontSize: 17,
    textAlign: 'center',
  },

  splashAuthor: {
    position: 'absolute',
    bottom: 48,
    color: '#C9C3B2',
    fontSize: 10,
    letterSpacing: 1.5,
  },
});