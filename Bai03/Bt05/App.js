
import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { Feather } from '@expo/vector-icons';

// Components
import MissionHeader from './components/MissionHeader';
import NetworkRadar from './components/NetworkRadar';
import AppStateCard from './components/AppStateCard';
import NetworkTypeCard from './components/NetworkTypeCard';
import LifecycleCard from './components/LifecycleCard';
import MissionLog from './components/MissionLog';
import ApiMonitor from './components/ApiMonitor';
import OperatorFooter from './components/OperatorFooter';

// Custom Hook
import useDeviceState from './hooks/useDeviceState';

// Theme
import { COLORS } from './constants/theme';

// ========================================
// DEVICE DASHBOARD
// ========================================

function DeviceDashboard() {
  const { width } = useWindowDimensions();

  const {
    appState,
    network,
    lastBackground,
    lastForeground,
    backgroundDuration,
    events,
  } = useDeviceState();

  return (
    <View>

      {/* NETWORK RADAR */}
      <NetworkRadar network={network} />

      {/* SYSTEM TELEMETRY */}
      <View style={styles.sectionHeader}>

        <View style={styles.sectionIcon}>
          <Feather
            name="activity"
            size={20}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.sectionInfo}>

          <Text style={styles.sectionTitle}>
            SYSTEM TELEMETRY
          </Text>

          <Text style={styles.sectionDescription}>
            Thông tin trạng thái thiết bị
          </Text>

        </View>

        <View style={styles.realtimeBadge}>
          <View style={styles.realtimeDot} />

          <Text style={styles.realtimeText}>
            LIVE
          </Text>
        </View>

      </View>

      {/* APP STATE & NETWORK TYPE */}
      <View style={[
        styles.row,
        width < 330 && styles.column,
      ]}>

        <AppStateCard appState={appState} />

        <NetworkTypeCard network={network} />

      </View>

      {/* APPLICATION LIFECYCLE */}
      <LifecycleCard
        lastBackground={lastBackground}
        lastForeground={lastForeground}
        backgroundDuration={backgroundDuration}
      />

      {/* AUTOMATIC MONITORING */}
      <View style={styles.autoMonitor}>

        <View style={styles.monitorIcon}>
          <Feather
            name="cpu"
            size={22}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.monitorInfo}>

          <Text style={styles.monitorTitle}>
            AUTOMATIC MONITORING
          </Text>

          <Text style={styles.monitorDescription}>
            AppState API · NetInfo API
          </Text>

        </View>

        <Text style={styles.monitorStatus}>
          LISTENING
        </Text>

      </View>

      {/* LAST FIVE EVENTS */}
      <MissionLog events={events} />

    </View>
  );
}

// ========================================
// STOPPED MONITORING SCREEN
// ========================================

function MonitoringStopped() {
  return (
    <View style={styles.pausedBox}>

      <View style={styles.pausedIcon}>
        <Feather
          name="power"
          size={40}
          color={COLORS.amber}
        />
      </View>

      <Text style={styles.pausedTitle}>
        MONITORING STOPPED
      </Text>

      <Text style={styles.pausedDescription}>
        Hệ thống đã dừng giám sát.
      </Text>

      <View style={styles.pausedDivider} />

      <View style={styles.pausedStatus}>

        <Feather
          name="check-circle"
          size={18}
          color={COLORS.amber}
        />

        <Text style={styles.pausedStatusText}>
          Component giám sát đã được unmount
        </Text>

      </View>

      <Text style={styles.pausedNote}>
        Kiểm tra Console để xác nhận các listener
        đã được hủy. Bấm Bắt đầu giám sát để
        khởi tạo phiên theo dõi mới.
      </Text>

    </View>
  );
}

// ========================================
// MAIN SCREEN
// ========================================

function MissionScreen() {
  const [enabled, setEnabled] = useState(true);

  const handleToggleMonitoring = () => {
    setEnabled(previous => !previous);
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* BRAND HEADER */}
        <MissionHeader enabled={enabled} />

        {/* CONDITIONAL RENDERING */}
        {enabled ? (
          <DeviceDashboard />
        ) : (
          <MonitoringStopped />
        )}

        {/* LISTENER CONTROL */}
        <ApiMonitor
          enabled={enabled}
          onToggle={handleToggleMonitoring}
        />

        {/* STUDENT INFORMATION */}
        <OperatorFooter />

      </ScrollView>

    </SafeAreaView>
  );
}

// ========================================
// ROOT APPLICATION
// ========================================

export default function App() {
  return (
    <SafeAreaProvider>
      <MissionScreen />
    </SafeAreaProvider>
  );
}

// ========================================
// STYLES
// ========================================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scroll: {
    flex: 1,
  },

  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: 17,
    paddingTop: 18,
    paddingBottom: 35,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 5,
    marginBottom: 16,
  },

  sectionIcon: {
    width: 39,
    height: 39,
    borderRadius: 9,
    backgroundColor: '#102B40',
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sectionInfo: {
    flex: 1,
    minWidth: 0,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.6,
  },

  sectionDescription: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },

  realtimeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: '#38BDF812',
    borderRadius: 5,
  },

  realtimeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },

  realtimeText: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: '900',
  },

  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },

  column: {
    flexDirection: 'column',
  },

  autoMonitor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    backgroundColor: '#0B2132',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
  },

  monitorIcon: {
    width: 39,
    height: 39,
    borderRadius: 8,
    backgroundColor: '#102B40',
    alignItems: 'center',
    justifyContent: 'center',
  },

  monitorInfo: {
    flex: 1,
    minWidth: 0,
  },

  monitorTitle: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },

  monitorDescription: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },

  monitorStatus: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: '800',
  },

  pausedBox: {
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.amber + '55',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
  },

  pausedIcon: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#FBBF2410',
    borderWidth: 1,
    borderColor: COLORS.amber + '55',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pausedTitle: {
    color: COLORS.amber,
    fontSize: 21,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 20,
  },

  pausedDescription: {
    color: COLORS.white,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },

  pausedDivider: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },

  pausedStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  pausedStatusText: {
    flexShrink: 1,
    color: COLORS.amber,
    fontSize: 12,
    fontWeight: '700',
  },

  pausedNote: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 14,
  },

});
