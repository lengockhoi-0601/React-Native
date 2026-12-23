import React from 'react';
import { View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import styles from '../styles/styles';

export default function GeometryArt({ compact = false }) {
  return (
    <View style={[styles.geometryArt, compact && styles.geometryCompact]} accessible={false}>
      <View style={styles.geometryCircle} />
      <View style={styles.geometrySquare} />
      <View style={styles.geometryCheck}>
        <Feather name="check" size={54} color={COLORS.dark} />
      </View>
      <View style={styles.geometryDot} />
    </View>
  );
}