
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScreenInfo({
  width,
  height,
  columns,
}) {
  const landscape = width > height;

  const device =
    columns === 3
      ? 'DESKTOP'
      : columns === 2
      ? 'TABLET'
      : 'MOBILE';

  const deviceIcon =
    columns === 3 ? '▣' : columns === 2 ? '▤' : '▯';

  const metrics = [
    {
      label: '01 / WIDTH',
      value: Math.round(width),
      unit: 'Logical px',
    },
    {
      label: '02 / HEIGHT',
      value: Math.round(height),
      unit: 'Logical px',
    },
    {
      label: '03 / ORIENTATION',
      value: landscape ? 'NGANG' : 'DỌC',
      unit: landscape ? 'Landscape' : 'Portrait',
    },
    {
      label: '04 / GRID SYSTEM',
      value: '0' + columns,
      unit: 'Columns',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>SCREEN LAB.</Text>
          <Text style={styles.subtitle}>
            RESPONSIVE MONITOR / V2.0
          </Text>
        </View>

        <View style={styles.liveBadge}>
          <Text style={styles.live}>● LIVE</Text>
        </View>
      </View>

      <View style={styles.metrics}>
        {metrics.map((item) => (
          <View
            key={item.label}
            style={[
              styles.metric,
              { width: width >= 900 ? '25%' : '50%' },
            ]}
          >
            <Text style={styles.label}>{item.label}</Text>

            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              style={styles.value}
            >
              {item.value}
            </Text>

            <Text style={styles.unit}>{item.unit}</Text>
          </View>
        ))}
      </View>

      <View style={styles.deviceRow}>
        <Text style={styles.deviceIcon}>{deviceIcon}</Text>

        <View style={{ flex: 1 }}>
          <Text style={styles.device}>{device} VIEW</Text>

          <Text style={styles.subtitle}>
            {columns === 1
              ? 'BREAKPOINT / < 600'
              : columns === 2
              ? 'BREAKPOINT / 600 - 899'
              : 'BREAKPOINT / >= 900'}
          </Text>
        </View>

        <Text style={styles.ratio}>
          {(width / Math.max(height, 1)).toFixed(2)}:1
        </Text>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.progress,
            {
              width:
                Math.min((width / 1440) * 100, 100) + '%',
            },
          ]}
        />
      </View>

      <View style={styles.scale}>
        {['0', '600', '900', '1440+'].map((item) => (
          <Text key={item} style={styles.scaleText}>
            {item}
          </Text>
        ))}
      </View>

      <Text style={styles.previewTitle}>
        LIVE GRID PREVIEW
      </Text>

      <View style={styles.preview}>
        {Array.from({ length: 6 }, (_, index) => (
          <View
            key={index}
            style={{
              width: 100 / columns + '%',
              padding: 3,
            }}
          >
            <View style={styles.previewCell}>
              <Text style={styles.cellText}>
                0{index + 1}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.status}>
        <Text style={styles.statusText}>
          ● RESPONSIVE SYSTEM ACTIVE
        </Text>
        <Text style={styles.statusText}>
          AUTO / ON
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#171717',
    padding: 20,
    marginBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    gap: 8,
  },
  title: {
    color: '#F5F0E8',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  subtitle: {
    color: '#999999',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginTop: 5,
  },
  liveBadge: {
    backgroundColor: '#D9F54A',
    padding: 8,
  },
  live: {
    color: '#171717',
    fontWeight: '900',
    fontSize: 10,
  },
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  metric: {
    padding: 12,
    borderWidth: 0.5,
    borderColor: '#555555',
  },
  label: {
    color: '#AAAAAA',
    fontSize: 9,
    fontWeight: '800',
  },
  value: {
    color: '#D9F54A',
    fontSize: 28,
    fontWeight: '900',
    marginVertical: 8,
  },
  unit: {
    color: '#F5F0E8',
    fontSize: 11,
  },
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 20,
  },
  deviceIcon: {
    color: '#D9F54A',
    fontSize: 42,
  },
  device: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
  },
  ratio: {
    color: '#D9F54A',
    fontSize: 14,
    fontWeight: '900',
  },
  track: {
    height: 8,
    backgroundColor: '#454545',
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    backgroundColor: '#FF531F',
  },
  scale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 7,
  },
  scaleText: {
    color: '#999999',
    fontSize: 10,
  },
  previewTitle: {
    color: '#AAAAAA',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 22,
    marginBottom: 8,
  },
  preview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  previewCell: {
    backgroundColor: '#D9F54A',
    padding: 7,
    alignItems: 'center',
  },
  cellText: {
    color: '#171717',
    fontSize: 10,
    fontWeight: '900',
  },
  status: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#454545',
    paddingTop: 15,
    marginTop: 20,
  },
  statusText: {
    color: '#D9F54A',
    fontSize: 9,
    fontWeight: '800',
  },
});
