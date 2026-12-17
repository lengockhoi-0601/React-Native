
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../constants/theme';

export default function CourseFilter({ value, onChange }) {
  const filters = [
    { id: 'all', label: 'Tất cả' },
    { id: 'studying', label: 'Đang học' },
    { id: 'completed', label: 'Hoàn thành' },
  ];

  return (
    <View style={styles.row}>
      {filters.map(item => {
        const active = value === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            onPress={() => onChange(item.id)}
            style={[
              styles.button,
              {
                backgroundColor: active
                  ? COLORS.black
                  : COLORS.background,
              },
            ]}
          >
            <Text
              style={{
                fontSize: 11,
                fontWeight: '600',
                color: active
                  ? COLORS.white
                  : COLORS.black,
              }}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 14,
  },
  button: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.black,
    paddingVertical: 12,
    alignItems: 'center',
  },
});
