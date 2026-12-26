
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Platform,
  useWindowDimensions,
} from 'react-native';

import Svg, {
  Circle,
  Line,
  Path,
} from 'react-native-svg';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  COLORS,
  NETWORK_TYPES,
} from '../constants/theme';

export default function NetworkRadar({ network }) {
  const { width } = useWindowDimensions();
  const size = Math.min(260, Math.max(160, width - 90));

  const rotation = useRef(new Animated.Value(0)).current;
  const connected = network.isConnected;
  const internet = network.isInternetReachable;

  const color =
    connected === null
      ? COLORS.amber
      : connected
      ? COLORS.green
      : COLORS.red;

  const internetColor =
    connected === false || internet === false
      ? COLORS.red
      : internet === true
      ? COLORS.green
      : COLORS.amber;

  const networkName =
    connected === false
      ? 'Không có kết nối mạng'
      : NETWORK_TYPES[network.type] || network.type;

  const internetLabel =
    connected === false
      ? 'Không khả dụng'
      : internet === null
      ? 'Chưa xác định'
      : internet
      ? 'Khả dụng'
      : 'Không khả dụng';

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
        isInteraction: false,
      })
    );

    animation.start();

    return () => {
      animation.stop();
      rotation.setValue(0);
    };
  }, [rotation]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={[
      styles.container,
      { borderColor: color + '55' },
    ]}>
      <View style={styles.topRow}>
        <Text style={styles.label}>
          01 / NETWORK TELEMETRY
        </Text>

        <View style={[
          styles.badge,
          { backgroundColor: color + '18' },
        ]}>
          <Text style={[styles.badgeText, { color }]}>
            ● {connected === null
              ? 'SCANNING'
              : connected
              ? 'ONLINE'
              : 'OFFLINE'}
          </Text>
        </View>
      </View>

      <View style={[
        styles.radar,
        { width: size, height: size },
      ]}>
        <Svg
          width={size}
          height={size}
          viewBox="0 0 240 240"
        >
          {Array.from({ length: 13 }, (_, i) => (
            <React.Fragment key={i}>
              <Line
                x1={i * 20}
                y1="0"
                x2={i * 20}
                y2="240"
                stroke="#173149"
                strokeWidth="0.7"
              />

              <Line
                x1="0"
                y1={i * 20}
                x2="240"
                y2={i * 20}
                stroke="#173149"
                strokeWidth="0.7"
              />
            </React.Fragment>
          ))}

          {[30, 55, 80, 105].map(radius => (
            <Circle
              key={radius}
              cx="120"
              cy="120"
              r={radius}
              stroke={color}
              strokeOpacity="0.4"
              strokeWidth="1"
              fill="none"
              strokeDasharray={
                radius === 105 ? '4 5' : undefined
              }
            />
          ))}

          <Line
            x1="15"
            y1="120"
            x2="225"
            y2="120"
            stroke={color}
            strokeOpacity="0.25"
          />

          <Line
            x1="120"
            y1="15"
            x2="120"
            y2="225"
            stroke={color}
            strokeOpacity="0.25"
          />
        </Svg>

        <Animated.View
          pointerEvents="none"
          style={[
            styles.sweep,
            {
              width: size,
              height: size,
              transform: [{ rotate }],
            },
          ]}
        >
          <Svg
            width={size}
            height={size}
            viewBox="0 0 240 240"
          >
            <Path
              d="M120 120 L120 15 A105 105 0 0 1 211 67 Z"
              fill={color}
              fillOpacity="0.15"
            />

            <Line
              x1="120"
              y1="120"
              x2="211"
              y2="67"
              stroke={color}
              strokeWidth="2"
            />
          </Svg>
        </Animated.View>

        <View style={[
          styles.center,
          {
            borderColor: color,
            shadowColor: color,
          },
        ]}>
          <MaterialCommunityIcons
            name={
              connected === null
                ? 'radar'
                : connected
                ? 'wifi'
                : 'wifi-off'
            }
            size={35}
            color={color}
          />
        </View>
      </View>

      <Text style={[styles.status, { color }]}>
        {connected === null
          ? 'ĐANG KIỂM TRA'
          : connected
          ? 'ĐÃ KẾT NỐI'
          : 'MẤT KẾT NỐI'}
      </Text>

      <Text style={styles.networkName}>
        {networkName}
      </Text>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <MaterialCommunityIcons
            name="lan-connect"
            size={20}
            color={color}
          />

          <Text style={styles.detailLabel}>
            Kết nối thiết bị
          </Text>

          <Text style={[styles.detailValue, { color }]}>
            {connected === null
              ? 'Đang kiểm tra'
              : connected
              ? 'Đã kết nối'
              : 'Ngắt kết nối'}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <MaterialCommunityIcons
            name="web"
            size={20}
            color={internetColor}
          />

          <Text style={styles.detailLabel}>
            Truy cập Internet
          </Text>

          <Text style={[
            styles.detailValue,
            { color: internetColor },
          ]}>
            {internetLabel}
          </Text>
        </View>
      </View>

      {Platform.OS === 'web' && (
        <Text style={styles.webNote}>
          WEB MODE · Loại mạng phụ thuộc khả năng
          nhận diện của trình duyệt.
        </Text>
      )}

      <View style={styles.bottomRow}>
        <Text style={styles.bottomLabel}>NET / 01</Text>
        <Text style={styles.bottomLabel}>REAL-TIME STATUS</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderRadius: 16,
    padding: 17,
    alignItems: 'center',
    marginBottom: 20,
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    color: COLORS.muted,
    fontSize: 11,
    letterSpacing: 0.6,
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 5,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '900',
  },
  radar: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  sweep: {
    position: 'absolute',
  },
  center: {
    position: 'absolute',
    width: 74,
    height: 74,
    borderRadius: 37,
    borderWidth: 2,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.45,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 0 },
  },
  status: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  networkName: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  details: {
    width: '100%',
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailLabel: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 12,
  },
  detailValue: {
    fontSize: 11,
    fontWeight: '800',
  },
  webNote: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 18,
  },
  bottomLabel: {
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 1,
  },
});
