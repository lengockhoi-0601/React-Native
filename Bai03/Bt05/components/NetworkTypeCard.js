
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import {
  MaterialCommunityIcons,
  Feather,
} from '@expo/vector-icons';

import {
  COLORS,
  NETWORK_TYPES,
} from '../constants/theme';

export default function NetworkTypeCard({ network }) {
  const connected = network.isConnected;

  const color =
    connected === true
      ? COLORS.green
      : connected === false
      ? COLORS.red
      : COLORS.amber;

  const icons = {
    wifi: 'wifi',
    cellular: 'signal-cellular-3',
    ethernet: 'ethernet',
    bluetooth: 'bluetooth',
    vpn: 'shield-lock-outline',
    none: 'wifi-off',
    unknown: 'help-circle-outline',
    other: 'access-point',
  };

  const name =
    connected === false
      ? 'Không có'
      : network.type === 'cellular' &&
        network.generation
      ? network.generation.toUpperCase()
      : NETWORK_TYPES[network.type] ||
        'Chưa xác định';

  const description =
    connected === false
      ? 'Không kết nối mạng'
      : connected === null
      ? 'Đang kiểm tra'
      : network.type === 'wifi'
      ? 'Mạng không dây'
      : network.type === 'cellular'
      ? 'Mạng di động'
      : network.type === 'ethernet'
      ? 'Mạng có dây'
      : 'Đang kết nối';

  return (
    <View style={styles.card}>

      <View style={styles.topRow}>

        <View style={[
          styles.iconBox,
          {
            backgroundColor: color + '15',
            borderColor: color + '35',
          },
        ]}>

          <MaterialCommunityIcons
            name={
              connected === false
                ? 'wifi-off'
                : icons[network.type] ||
                  'access-point'
            }
            size={26}
            color={color}
          />

        </View>

        <View style={[
          styles.dot,
          { backgroundColor: color },
        ]} />

      </View>

      <Text style={styles.label}>
        03 / NETWORK TYPE
      </Text>

      <Text
        style={[styles.value, { color }]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {name}
      </Text>

      <Text style={styles.description}>
        {description}
      </Text>

      <View style={styles.footer}>

        <Feather
          name="radio"
          size={12}
          color={COLORS.dim}
        />

        <Text style={styles.apiLabel}>
          NETINFO API
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    flex: 1,
    minWidth: 0,
    minHeight: 175,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 15,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  iconBox: {
    width: 43,
    height: 43,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  label: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginTop: 13,
  },

  value: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 8,
  },

  description: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 5,
    marginBottom: 12,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    marginTop: 'auto',
  },

  apiLabel: {
    color: COLORS.dim,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

});
