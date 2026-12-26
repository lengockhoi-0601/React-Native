
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function ApiMonitor({
  enabled,
  onToggle,
}) {
  const color = enabled ? COLORS.green : COLORS.red;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Feather
          name="shield"
          size={23}
          color={COLORS.primary}
        />

        <Text style={styles.title}>API MONITOR</Text>

        <Text style={[styles.status, { color }]}>
          ● {enabled ? 'ENABLED' : 'DISABLED'}
        </Text>
      </View>

      <Text style={styles.description}>
        Quản lý vòng đời Component giám sát
      </Text>

      {['AppState Listener', 'NetInfo Listener'].map(
        name => (
          <View key={name} style={styles.row}>
            <Text style={styles.apiName}>{name}</Text>

            <Text style={[styles.status, { color }]}>
              {enabled ? 'ENABLED' : 'DISABLED'}
            </Text>
          </View>
        )
      )}

      <View style={styles.console}>
        <Text style={styles.consoleTitle}>
          SYSTEM CONSOLE
        </Text>

        <Text style={[styles.consoleText, { color }]}>
          {enabled
            ? '> Monitoring component mounted'
            : '> Monitoring component unmounted'}
        </Text>

        <Text style={styles.consoleNote}>
          Kiểm tra Console để xác nhận cleanup listener.
        </Text>
      </View>

      <TouchableOpacity
        accessibilityRole="button"
        activeOpacity={0.7}
        onPress={onToggle}
        style={[
          styles.button,
          {
            borderColor: enabled
              ? COLORS.red
              : COLORS.green,
            backgroundColor: enabled
              ? '#F8717110'
              : '#4ADE8010',
          },
        ]}
      >
        <Feather
          name={enabled ? 'square' : 'play'}
          size={18}
          color={enabled ? COLORS.red : COLORS.green}
        />

        <Text style={[styles.buttonText, { color }]}>
          {enabled ? 'Dừng giám sát' : 'Bắt đầu giám sát'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Dừng giám sát sẽ unmount Component và kết thúc
        phiên theo dõi hiện tại.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    marginTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  title: {
    flex: 1,
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '900',
  },
  status: {
    fontSize: 10,
    fontWeight: '800',
  },
  description: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 8,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  apiName: {
    color: COLORS.white,
    fontSize: 13,
  },
  console: {
    padding: 13,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    marginVertical: 15,
  },
  consoleTitle: {
    color: COLORS.muted,
    fontSize: 10,
    letterSpacing: 1,
  },
  consoleText: {
    fontSize: 11,
    fontFamily: 'monospace',
    marginTop: 10,
  },
  consoleNote: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 8,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    padding: 14,
    borderWidth: 1,
    borderRadius: 9,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '800',
  },
  note: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 12,
  },
});
