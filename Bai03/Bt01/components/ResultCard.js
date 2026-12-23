import React from 'react';
import { View, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import styles from '../styles/styles';

export default function ResultCard({ result }) {
  return (
    <View style={styles.panel} accessibilityLiveRegion="polite">
      <View style={styles.panelHeading}>
        <Text style={styles.heading}>Kết quả thao tác</Text>
        <Feather name="activity" size={19} color={COLORS.dark} />
      </View>
      <View style={styles.resultBody}>
        <View style={[styles.resultIcon, { backgroundColor: result.color }]}>
          <Feather name={result.icon} size={23} color={COLORS.dark} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.resultTitle}>{result.title}</Text>
          <Text style={styles.secondary}>{result.message}</Text>
        </View>
      </View>
      {!!result.time && <View style={styles.timeRow}>
        <Feather name="clock" size={13} color={COLORS.muted} />
        <Text style={styles.secondary}>Cập nhật lúc {result.time}</Text>
      </View>}
    </View>
  );
}