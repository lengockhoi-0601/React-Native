
import 'react-native-gesture-handler';

import React from 'react';

import {
  View,
  StyleSheet,
} from 'react-native';

import {
  GestureHandlerRootView,
} from 'react-native-gesture-handler';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { StatusBar } from 'expo-status-bar';

import {
  AppProvider,
  useApp,
} from './context/AppContext';

import AppNavigator from './navigation/AppNavigator';

// ========================================
// APPLICATION CONTENT
// ========================================

function AppContent() {
  const {
    theme,
    isDarkMode,
  } = useApp();

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <StatusBar
        style={isDarkMode ? 'light' : 'dark'}
      />

      <View style={styles.container}>
        <AppNavigator />
      </View>
    </SafeAreaView>
  );
}

// ========================================
// ROOT APPLICATION
// ========================================

export default function App() {
  return (
    <GestureHandlerRootView
      style={styles.root}
    >
      <SafeAreaProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
  },
});
