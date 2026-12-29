
import React from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  Modal, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export const page = {
  padding: 18,
  paddingBottom: 30,
};

export function Card({ theme: t, children, style }) {
  return (
    <View style={[{
      backgroundColor: t.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: t.border,
      padding: 16,
      marginBottom: 12,
    }, style]}>
      {children}
    </View>
  );
}

export function Heading({ theme: t, children, subtitle }) {
  return (
    <View style={{ marginTop: 8, marginBottom: 16 }}>
      <Text style={{
        fontSize: 25,
        fontWeight: '800',
        letterSpacing: -0.8,
        color: t.text,
      }}>
        {children}
      </Text>

      {subtitle ? (
        <Text style={{
          fontSize: 13,
          color: t.muted,
          marginTop: 5,
          lineHeight: 19,
        }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

export function Section({ theme: t, title, action, onPress }) {
  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 12,
      marginBottom: 12,
    }}>
      <View style={{
        width: 3,
        height: 20,
        borderRadius: 2,
        backgroundColor: t.secondary,
        marginRight: 9,
      }} />

      <Text style={{
        flex: 1,
        color: t.text,
        fontSize: 18,
        fontWeight: '800',
      }}>
        {title}
      </Text>

      {action && (
        <TouchableOpacity onPress={onPress}>
          <Text style={{
            color: t.primary,
            fontWeight: '700',
            fontSize: 13,
          }}>
            {action} ›
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export function IconButton({
  theme: t, icon, onPress, label, danger = false,
}) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={{
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: danger
          ? t.danger + '18'
          : t.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons
        name={icon}
        size={21}
        color={danger ? t.danger : t.primary}
      />
    </TouchableOpacity>
  );
}

export function Button({
  theme: t, title, icon, onPress,
  danger = false, secondary = false,
  disabled = false, style,
}) {
  const color = secondary
    ? t.primary
    : danger ? '#FFFFFF' : t.onPrimary;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      activeOpacity={0.8}
      style={[{
        minHeight: 48,
        padding: 13,
        borderRadius: 12,
        backgroundColor: secondary
          ? t.primarySoft
          : danger ? t.danger : t.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        opacity: disabled ? 0.55 : 1,
      }, style]}
    >
      {icon && (
        <Ionicons name={icon} size={20} color={color} />
      )}

      <Text style={{
        fontWeight: '800',
        color,
        fontSize: 14,
      }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export function Field({ theme: t, label, style, ...props }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{
        color: t.text,
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 7,
      }}>
        {label}
      </Text>

      <TextInput
        {...props}
        placeholderTextColor={t.muted}
        style={[{
          backgroundColor: t.background,
          borderWidth: 1,
          borderColor: t.border,
          borderRadius: 12,
          padding: 14,
          color: t.text,
          fontSize: 15,
        }, style]}
      />
    </View>
  );
}

export function Chip({ theme: t, title, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={{
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 24,
        backgroundColor: selected ? t.primary : t.surface,
        borderWidth: 1,
        borderColor: selected ? t.primary : t.border,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text style={{
        color: selected ? t.onPrimary : t.muted,
        fontSize: 13,
        fontWeight: '700',
      }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export function StatCard({ theme: t, title, value, icon, color = t.primary }) {
  return (
    <Card theme={t} style={{ flex: 1, minWidth: 0 }}>
      <Ionicons name={icon} size={25} color={color} />

      <Text style={{
        fontSize: 29,
        fontWeight: '800',
        color: t.text,
        marginTop: 13,
      }}>
        {value}
      </Text>

      <Text style={{
        fontSize: 12,
        color: t.muted,
        marginTop: 4,
      }}>
        {title}
      </Text>
    </Card>
  );
}

export function Progress({ theme: t, value, color = t.primary }) {
  const percent = Math.max(0, Math.min(100, Number(value) || 0));

  return (
    <View style={{
      height: 8,
      backgroundColor: t.border,
      borderRadius: 8,
      overflow: 'hidden',
    }}>
      <View style={{
        height: 8,
        width: `${percent}%`,
        backgroundColor: color,
        borderRadius: 8,
      }} />
    </View>
  );
}

export function Empty({ theme: t, message }) {
  return (
    <View style={{ alignItems: 'center', padding: 36 }}>
      <Ionicons
        name="file-tray-outline"
        size={44}
        color={t.muted}
      />

      <Text style={{
        color: t.muted,
        textAlign: 'center',
        marginTop: 12,
      }}>
        {message}
      </Text>
    </View>
  );
}

export function Sheet({
  theme: t, visible, title, onClose,
  children, busy = false,
}) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={() => !busy && onClose()}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          backgroundColor: '#00000080',
        }}
      >
        <SafeAreaView
          edges={['bottom']}
          style={{
            maxHeight: '94%',
            backgroundColor: t.surface,
            borderTopLeftRadius: 26,
            borderTopRightRadius: 26,
            paddingHorizontal: 20,
            paddingTop: 12,
          }}
        >
          <View style={{
            alignSelf: 'center',
            width: 42,
            height: 4,
            backgroundColor: t.border,
            borderRadius: 4,
            marginBottom: 12,
          }} />

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
            gap: 10,
          }}>
            <Text style={{
              color: t.text,
              fontSize: 21,
              fontWeight: '800',
              flex: 1,
            }}>
              {title}
            </Text>

            <IconButton
              theme={t}
              icon="close"
              label="Đóng"
              onPress={() => !busy && onClose()}
            />
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            {children}
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
