import React, { useState } from 'react';

import {
  View,
  Text,
  Modal,
  Pressable,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export const SORT_OPTIONS = [
  {
    id: 'newest',
    label: 'Mới nhất',
    icon: 'time-outline',
    description: 'Ghi chú cập nhật gần đây',
  },
  {
    id: 'oldest',
    label: 'Cũ nhất',
    icon: 'hourglass-outline',
    description: 'Ghi chú cập nhật lâu nhất',
  },
  {
    id: 'az',
    label: 'Tiêu đề A–Z',
    icon: 'arrow-down-outline',
    description: 'Thứ tự bảng chữ cái',
  },
  {
    id: 'za',
    label: 'Tiêu đề Z–A',
    icon: 'arrow-up-outline',
    description: 'Thứ tự bảng chữ cái ngược',
  },
];

export default function SortMenu({
  value = 'newest',
  onChange,
  colors,
}) {
  const [visible, setVisible] = useState(false);

  const selected = SORT_OPTIONS.find(
    (item) => item.id === value
  ) || SORT_OPTIONS[0];

  return (
    <>
      <TouchableOpacity
        onPress={() => setVisible(true)}
        style={[
          styles.trigger,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Ionicons
          name="swap-vertical-outline"
          size={18}
          color={colors.text}
        />

        <Text
          style={[
            styles.triggerText,
            { color: colors.text },
          ]}
        >
          {selected.label}
        </Text>

        <Ionicons
          name="chevron-down"
          size={13}
          color={colors.secondary}
        />
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setVisible(false)}
          />

          <View
            style={[
              styles.panel,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.heading}>
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.eyebrow,
                    { color: colors.secondary },
                  ]}
                >
                  PERSONAL ARCHIVE
                </Text>

                <Text
                  style={[
                    styles.title,
                    { color: colors.text },
                  ]}
                >
                  Sort your notes.
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => setVisible(false)}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={colors.text}
                />
              </TouchableOpacity>
            </View>

            {SORT_OPTIONS.map((item) => {
              const active = value === item.id;

              const foreground = active
                ? colors.onPrimary
                : colors.text;

              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    onChange(item.id);
                    setVisible(false);
                  }}
                  style={[
                    styles.option,
                    {
                      backgroundColor: active
                        ? colors.primary
                        : colors.surfaceAlt,
                    },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={23}
                    color={foreground}
                  />

                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        styles.optionTitle,
                        { color: foreground },
                      ]}
                    >
                      {item.label}
                    </Text>

                    <Text
                      style={[
                        styles.description,
                        {
                          color: active
                            ? foreground
                            : colors.secondary,
                        },
                      ]}
                    >
                      {item.description}
                    </Text>
                  </View>

                  {active && (
                    <Ionicons
                      name="checkmark-circle"
                      size={22}
                      color={foreground}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 7,
  },

  triggerText: {
    fontSize: 12,
    fontWeight: '600',
  },

  overlay: {
    flex: 1,
    backgroundColor: '#00000070',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },

  panel: {
    width: '100%',
    maxWidth: 420,
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
  },

  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  eyebrow: {
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: '700',
  },

  title: {
    fontSize: 25,
    fontWeight: '700',
    marginTop: 8,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 15,
    borderRadius: 12,
    marginBottom: 9,
  },

  optionTitle: {
    fontSize: 14,
    fontWeight: '700',
  },

  description: {
    fontSize: 11,
    marginTop: 5,
  },
});