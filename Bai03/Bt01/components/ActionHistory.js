import React from 'react';
import { View, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import styles from '../styles/styles';

export default function ActionHistory({ history }) {
  return (
    <View style={styles.panel}>
      <View style={styles.panelHeading}>
        <Text style={styles.heading}>Lịch sử thao tác</Text>
        <Feather name="clock" size={19} color={COLORS.dark} />
      </View>
      {history.length === 0 ? (
        <View style={styles.emptyHistory}>
          <Feather name="inbox" size={28} color={COLORS.muted} />
          <Text style={styles.resultTitle}>Chưa có thao tác</Text>
          <Text style={styles.secondary}>Các lựa chọn sẽ xuất hiện tại đây.</Text>
        </View>
      ) : history.slice(0, 5).map((item, index) => (
        <View key={item.id} style={[styles.historyRow, index > 0 && styles.historyBorder]}>
          <View style={[styles.historyIcon, { backgroundColor: item.color }]}>
            <Feather name={item.icon} size={17} color={COLORS.dark} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.historyTitle}>{item.title}</Text>
            <Text style={styles.secondary}>{item.time}</Text>
          </View>
          <Feather name={item.outcome === 'cancelled' ? 'x' : 'check'} size={16} color={COLORS.muted} />
        </View>
      ))}
      {history.length > 5 && <Text style={styles.secondary}>Hiển thị 5 thao tác gần nhất.</Text>}
    </View>
  );
}