import React from 'react';
import { View, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { summarize } from '../utils/session';
import styles from '../styles/styles';

export default function SessionStats({ history }) {
  const { total, confirmed, cancelled } = summarize(history);
  const metrics = [
    { label: 'Thao tác', value: total, icon: 'activity', color: COLORS.yellow },
    { label: 'Xác nhận', value: confirmed, icon: 'check-circle', color: COLORS.green },
    { label: 'Hủy bỏ', value: cancelled, icon: 'x-circle', color: COLORS.coral },
  ];
  return (
    <View>
      <Text style={styles.sectionTitle}>Thống kê phiên</Text>
      <View style={styles.statsRow}>
        {metrics.map(metric => (
          <View key={metric.label} style={[styles.statCard, { backgroundColor: metric.color }]}>
            <Feather name={metric.icon} size={19} color={COLORS.dark} />
            <Text style={styles.statValue}>{metric.value}</Text>
            <Text style={styles.statLabel}>{metric.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}