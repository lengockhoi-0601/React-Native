
import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar({
  value,
  onChange,
  theme,
}) {
  return (
    <View style={[
      styles.container,
      {
        backgroundColor: theme.paper,
        borderColor: theme.border,
      },
    ]}>
      <View style={[
        styles.margin,
        { backgroundColor: theme.marginLine },
      ]} />

      <Ionicons
        name="search-outline"
        size={22}
        color={theme.primary}
      />

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Tìm trong sổ tay..."
        placeholderTextColor={theme.textSecondary}
        style={[
          styles.input,
          { color: theme.text },
        ]}
      />

      {!!value && (
        <TouchableOpacity
          accessibilityLabel="Xóa từ khóa"
          onPress={() => onChange('')}
        >
          <Ionicons
            name="close-circle-outline"
            size={22}
            color={theme.textSecondary}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingLeft: 20,
    paddingRight: 13,
    borderWidth: 1,
    borderRadius: 7,
    gap: 10,
    marginBottom: 22,
    overflow: 'hidden',
  },
  margin: {
    position: 'absolute',
    left: 8,
    top: 0,
    bottom: 0,
    width: 1,
  },
  input: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 10,
  },
});
