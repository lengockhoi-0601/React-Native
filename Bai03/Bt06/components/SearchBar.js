import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar({
  value = '',
  onChangeText,
  resultCount = 0,
  colors,
}) {
  return (
    <View style={styles.container}>
      <View style={[
        styles.searchBox,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}>
        <Ionicons
          name="search-outline"
          size={23}
          color={colors.text}
        />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Tìm kiếm trong sổ tay..."
          placeholderTextColor={colors.secondary}
          returnKeyType="search"
          onSubmitEditing={Keyboard.dismiss}
          style={[
            styles.input,
            { color: colors.text },
          ]}
        />

        {value.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              onChangeText('');
              Keyboard.dismiss();
            }}
          >
            <Ionicons
              name="close-circle-outline"
              size={22}
              color={colors.secondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {value.trim().length > 0 && (
        <Text style={[
          styles.result,
          { color: colors.secondary },
        ]}>
          {resultCount} kết quả tìm kiếm
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 55,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 13,
    paddingVertical: 15,
  },
  result: {
    fontSize: 11,
    marginTop: 9,
  },
});