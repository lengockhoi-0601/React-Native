// ==================================================
// KHOI STUDIO - PREMIUM EDITION 2.0
// Shared UI Components
// Sinh viên: Lê Ngọc Khôi
// MSSV: CDCNTT18B16
// ==================================================

import React, { useState } from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../constants/theme';
import CartBadge from './CartBadge';

// ==================================================
// SHARED STYLES
// ==================================================

export const ui = {
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingBottom: 28,
  },

  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  between: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.7,
  },

  h2: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },

  body: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textLight,
  },

  small: {
    fontSize: 12,
    color: COLORS.textLight,
    lineHeight: 18,
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    color: COLORS.primary,
  },

  price: {
    fontSize: 19,
    color: COLORS.primary,
    fontWeight: '800',
  },

  oldPrice: {
    fontSize: 12,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
  },
};

// ==================================================
// BUTTON COMPONENT
// ==================================================

export function Button({
  label,
  icon,
  onPress,
  disabled = false,
  secondary = false,
}) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.button,
        secondary && styles.secondaryButton,
        disabled && styles.disabled,
      ]}
    >
      {!!icon && (
        <Ionicons
          name={icon}
          size={19}
          color={
            secondary
              ? COLORS.primary
              : COLORS.white
          }
        />
      )}

      <Text
        style={[
          styles.buttonText,
          secondary && styles.secondaryButtonText,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

// ==================================================
// ICON BUTTON
// ==================================================

export function IconButton({
  name,
  onPress,
  label,
  color = COLORS.text,
  disabled = false,
  size = 44,
}) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.iconButton,
        {
          width: size,
          height: size,
        },
        disabled && styles.disabled,
      ]}
    >
      <Ionicons
        name={name}
        size={22}
        color={color}
      />
    </TouchableOpacity>
  );
}

// ==================================================
// HEADER
// ==================================================

export function Header({
  navigation,
  title,
  subtitle = 'KHOI STUDIO.',
  isHome = false,
  showCart = true,
}) {
  return (
    <View style={styles.header}>
      {!isHome && (
        <IconButton
          name="arrow-back"
          label="Quay lại"
          onPress={() => navigation.goBack()}
        />
      )}

      <View
        style={[
          styles.headerContent,
          {
            alignItems: isHome
              ? 'flex-start'
              : 'center',
          },
        ]}
      >
        <Text
          style={[
            styles.headerTitle,
            isHome && styles.brand,
          ]}
        >
          {title}
        </Text>

        <Text style={styles.headerSubtitle}>
          {subtitle}
        </Text>
      </View>

      {showCart ? (
        <CartBadge
          onPress={() =>
            navigation.navigate('Cart')
          }
        />
      ) : (
        <View style={styles.headerSpacer} />
      )}
    </View>
  );
}

// ==================================================
// BOTTOM NAVIGATION
// ==================================================

export function BottomNav({
  navigation,
  current,
}) {
  const tabs = [
    {
      name: 'Home',
      icon: 'home-outline',
      activeIcon: 'home',
      label: 'Trang chủ',
    },
    {
      name: 'Favorites',
      icon: 'heart-outline',
      activeIcon: 'heart',
      label: 'Yêu thích',
    },
    {
      name: 'Orders',
      icon: 'receipt-outline',
      activeIcon: 'receipt',
      label: 'Đơn hàng',
    },
    {
      name: 'Profile',
      icon: 'person-outline',
      activeIcon: 'person',
      label: 'Cá nhân',
    },
  ];

  return (
    <View style={styles.nav}>
      {tabs.map((tab) => {
        const active = current === tab.name;

        return (
          <TouchableOpacity
            key={tab.name}
            accessibilityRole="button"
            accessibilityState={{
              selected: active,
            }}
            onPress={() =>
              navigation.navigate(tab.name)
            }
            activeOpacity={0.7}
            style={styles.navItem}
          >
            <View
              style={[
                styles.navIcon,
                active && styles.activeNavIcon,
              ]}
            >
              <Ionicons
                name={
                  active
                    ? tab.activeIcon
                    : tab.icon
                }
                size={22}
                color={
                  active
                    ? COLORS.primary
                    : COLORS.textLight
                }
              />
            </View>

            <Text
              style={[
                styles.navText,
                active &&
                  styles.activeNavText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ==================================================
// SCREEN LAYOUT
// ==================================================

export function Screen({
  children,
  navigation,
  title,
  subtitle,
  current,
  home = false,
  showCart = true,
}) {
  return (
    <View style={ui.screen}>
      <Header
        navigation={navigation}
        title={title}
        subtitle={subtitle}
        isHome={home}
        showCart={showCart}
      />

      <View style={styles.screenContent}>
        {children}
      </View>

      {!!current && (
        <BottomNav
          navigation={navigation}
          current={current}
        />
      )}
    </View>
  );
}

// ==================================================
// SCROLLABLE BODY
// ==================================================

export function Body({
  children,
  style,
  ...props
}) {
  return (
    <ScrollView
      style={styles.screenContent}
      contentContainerStyle={[
        ui.content,
        style,
      ]}
      showsVerticalScrollIndicator={false}
      {...props}
    >
      {children}
    </ScrollView>
  );
}

// ==================================================
// EMPTY STATE
// ==================================================

export function EmptyState({
  icon,
  title,
  description,
  action,
  onPress,
}) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}>
        <Ionicons
          name={icon}
          size={45}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.emptyTitle}>
        {title}
      </Text>

      <Text style={styles.emptyDescription}>
        {description}
      </Text>

      {!!action && (
        <View style={styles.emptyAction}>
          <Button
            label={action}
            onPress={onPress}
            icon="arrow-forward"
          />
        </View>
      )}
    </View>
  );
}

// ==================================================
// PRODUCT IMAGE
// ==================================================

export function ProductImage({
  uri,
  style,
  resizeMode = 'cover',
}) {
  const [failed, setFailed] = useState(false);

  return (
    <View
      style={[
        styles.imageFrame,
        style,
      ]}
    >
      {failed ? (
        <View style={styles.fallback}>
          <Ionicons
            name="image-outline"
            size={30}
            color={COLORS.primary}
          />

          <Text style={ui.small}>
            Ảnh chưa tải
          </Text>
        </View>
      ) : (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFillObject}
          resizeMode={resizeMode}
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

// ==================================================
// RESPONSIVE PRODUCT GRID
// ==================================================

export function ProductGrid({
  products,
  renderCard,
}) {
  const { width } = useWindowDimensions();

  const columns =
    width >= 1000
      ? 4
      : width >= 650
      ? 3
      : 2;

  return (
    <View style={styles.productGrid}>
      {products.map((product) => (
        <View
          key={product.id}
          style={[
            styles.gridItem,
            {
              width: `${100 / columns}%`,
            },
          ]}
        >
          {renderCard(product)}
        </View>
      ))}
    </View>
  );
}

// ==================================================
// COMPONENT STYLES
// ==================================================

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },

  headerContent: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },

  brand: {
    fontSize: 23,
    letterSpacing: 1.4,
  },

  headerSubtitle: {
    fontSize: 9,
    letterSpacing: 1.3,
    color: COLORS.textLight,
    marginTop: 4,
  },

  headerSpacer: {
    width: 44,
  },

  screenContent: {
    flex: 1,
  },

  button: {
    minHeight: 48,
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  buttonText: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: '800',
    textAlign: 'center',
  },

  secondaryButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  secondaryButtonText: {
    color: COLORS.primary,
  },

  disabled: {
    opacity: 0.45,
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },

  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 5,
    paddingVertical: 8,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },

  navIcon: {
    width: 48,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeNavIcon: {
    backgroundColor: COLORS.accent,
  },

  navText: {
    fontSize: 10,
    color: COLORS.textLight,
  },

  activeNavText: {
    fontWeight: '800',
    color: COLORS.primary,
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 55,
    paddingHorizontal: 20,
  },

  emptyIcon: {
    width: 94,
    height: 94,
    borderRadius: 47,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },

  emptyDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textLight,
    textAlign: 'center',
    maxWidth: 325,
  },

  emptyAction: {
    marginTop: 12,
    width: '100%',
    maxWidth: 300,
  },

  imageFrame: {
    backgroundColor: COLORS.secondary,
    overflow: 'hidden',
  },

  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },

  gridItem: {
    paddingHorizontal: 5,
    paddingBottom: 12,
  },
});