
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function BottomMenu({ active, onChange }) {
  const menus = [
    { id: 'home', label: 'Home', icon: 'home-outline' },
    { id: 'courses', label: 'Courses', icon: 'book-outline' },
    { id: 'activity', label: 'Activity', icon: 'stats-chart-outline' },
    { id: 'profile', label: 'Profile', icon: 'person-outline' },
  ];

  return (
    <View style={styles.container}>
      {menus.map(item => (
        <TouchableOpacity
          key={item.id}
          accessibilityLabel={item.label}
          onPress={() => onChange(item.id)}
          activeOpacity={0.8}
          style={[
            styles.item,
            active === item.id && styles.active,
          ]}
        >
          <Ionicons
            name={item.icon}
            size={22}
            color={COLORS.white}
          />

          <Text style={styles.label}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.black,
    padding: 7,
  },
  item: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {
    backgroundColor: COLORS.red,
  },
  label: {
    fontSize: 10,
    color: COLORS.white,
    marginTop: 5,
  },
});
