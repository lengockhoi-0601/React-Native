
import React, {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';

import {
  MaterialCommunityIcons,
  Feather,
} from '@expo/vector-icons';

import {
  COLORS,
  formatDate,
  formatTime,
} from '../constants/theme';

export default function MissionHeader({
  enabled = true,
}) {
  const [now, setNow] = useState(new Date());

  const pulse = useRef(
    new Animated.Value(1)
  ).current;

  // Cập nhật đồng hồ mỗi giây
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    // Hủy timer khi Component unmount
    return () => clearInterval(timer);
  }, []);

  // Hiệu ứng nhấp nháy trạng thái giám sát
  useEffect(() => {
    if (!enabled) {
      pulse.setValue(1);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.3,
          duration: 850,
          useNativeDriver: Platform.OS !== 'web',
          isInteraction: false,
        }),

        Animated.timing(pulse, {
          toValue: 1,
          duration: 850,
          useNativeDriver: Platform.OS !== 'web',
          isInteraction: false,
        }),
      ])
    );

    animation.start();

    // Hủy animation khi Component unmount
    return () => {
      animation.stop();
      pulse.setValue(1);
    };
  }, [enabled, pulse]);

  const statusColor = enabled
    ? COLORS.green
    : COLORS.amber;

  return (
    <View style={styles.container}>

      {/* BRAND IDENTITY */}
      <View style={styles.brandRow}>

        <View style={styles.logo}>
          <MaterialCommunityIcons
            name="radar"
            size={34}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.brandInfo}>
          <Text style={styles.brand}>
            Khoi DeviceStateApp
          </Text>

          <Text style={styles.subtitle}>
            PERSONAL DEVICE CONTROL CENTER
          </Text>
        </View>

        <View style={styles.versionBox}>
          <Text style={styles.version}>
            V1.1
          </Text>
        </View>

      </View>

      {/* DIVIDER */}
      <View style={styles.divider} />

      {/* MISSION INFORMATION */}
      <View style={styles.missionRow}>

        <View style={styles.missionInfo}>
          <Feather
            name="hash"
            size={13}
            color={COLORS.primary}
          />

          <Text style={styles.mission}>
            MISSION ID: BT05
          </Text>
        </View>

        <View style={[
          styles.live,
          {
            backgroundColor: statusColor + '12',
            borderColor: statusColor + '35',
          },
        ]}>

          <Animated.View
            style={[
              styles.dot,
              {
                opacity: pulse,
                backgroundColor: statusColor,
              },
            ]}
          />

          <Text style={[
            styles.liveText,
            { color: statusColor },
          ]}>
            {enabled
              ? 'LIVE MONITOR'
              : 'MONITOR STOPPED'}
          </Text>

        </View>

      </View>

      {/* GREETING */}
      <View style={styles.welcomeSection}>

        <Text style={styles.heading}>
          Trung tâm giám sát
        </Text>

        <Text style={styles.greeting}>
          Chào mừng, Lê Ngọc Khôi.
        </Text>

        <Text style={styles.description}>
          Thiết bị của bạn. Trong tầm kiểm soát.
        </Text>

      </View>

      {/* REAL-TIME CLOCK */}
      <View style={styles.clockBox}>

        <View style={styles.clockIcon}>
          <MaterialCommunityIcons
            name="clock-outline"
            size={27}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.clockInfo}>

          <Text style={styles.clockLabel}>
            LOCAL SYSTEM TIME
          </Text>

          <Text style={styles.clock}>
            {formatTime(now)}
          </Text>

        </View>

        <View style={styles.dateInfo}>

          <Feather
            name="calendar"
            size={16}
            color={COLORS.muted}
          />

          <Text style={styles.date}>
            {formatDate(now)}
          </Text>

        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    marginBottom: 22,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  logo: {
    width: 54,
    height: 54,
    borderRadius: 13,
    backgroundColor: '#102B40',
    borderWidth: 1,
    borderColor: COLORS.primary + '55',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: COLORS.primary,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 0,
    },
  },

  brandInfo: {
    flex: 1,
    minWidth: 0,
  },

  brand: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.6,
  },

  subtitle: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.7,
    marginTop: 5,
    lineHeight: 14,
  },

  versionBox: {
    backgroundColor: '#102B40',
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  version: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },

  missionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },

  missionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  mission: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },

  live: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 5,
    borderWidth: 1,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  liveText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
  },

  welcomeSection: {
    marginTop: 18,
  },

  heading: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.7,
  },

  greeting: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: '500',
    marginTop: 7,
  },

  description: {
    color: COLORS.dim,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  clockBox: {
    marginTop: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  clockIcon: {
    width: 43,
    height: 43,
    borderRadius: 10,
    backgroundColor: '#102B40',
    alignItems: 'center',
    justifyContent: 'center',
  },

  clockInfo: {
    flex: 1,
    minWidth: 0,
  },

  clockLabel: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  clock: {
    color: COLORS.primary,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 0.5,
    fontVariant: ['tabular-nums'],
    marginTop: 4,
  },

  dateInfo: {
    alignItems: 'flex-end',
    gap: 7,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.border,
    paddingLeft: 12,
  },

  date: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },

});
