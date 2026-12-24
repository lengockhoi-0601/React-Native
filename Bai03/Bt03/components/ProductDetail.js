
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { formatPrice } from '../data/products';

export default function ProductDetail({
  product,
  theme,
  width,
  height,
  favorite,
  onFavorite,
  onClose,
}) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [imageError, setImageError] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  if (!product) return null;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Đóng chi tiết"
        />

        <View
          style={[
            styles.modal,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              width: Math.min(width - 32, 650),
              maxHeight: height * 0.9,
            },
          ]}
        >
          <View
            style={[
              styles.header,
              { borderColor: theme.border },
            ]}
          >
            <Text style={[styles.headerText, { color: theme.text }]}>
              KHOI® / PRODUCT DETAILS
            </Text>

            <Pressable
              onPress={onClose}
              accessibilityLabel="Đóng"
              style={[
                styles.close,
                { backgroundColor: theme.secondary },
              ]}
            >
              <Text style={{ color: theme.text, fontSize: 24 }}>
                ×
              </Text>
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View
              style={[
                styles.imageBox,
                { backgroundColor: product.color },
              ]}
            >
              {!imageError ? (
                <Image
                  source={{ uri: product.image }}
                  onError={() => setImageError(true)}
                  resizeMode="contain"
                  style={styles.image}
                />
              ) : (
                <Text style={{ fontSize: 90 }}>👟</Text>
              )}
            </View>

            <View style={styles.content}>
              <Text style={styles.kicker}>
                NO. {product.id} / {product.category}
              </Text>

              <Text style={[styles.name, { color: theme.text }]}>
                {product.name}
              </Text>

              <Text style={[styles.oldPrice, { color: theme.muted }]}>
                {formatPrice(product.oldPrice)}
              </Text>

              <Text style={[styles.price, { color: theme.text }]}>
                {formatPrice(product.price)}
              </Text>

              <Text style={[styles.description, { color: theme.muted }]}>
                {product.description}
              </Text>

              <Text style={[styles.label, { color: theme.text }]}>
                SELECT SIZE / EU
              </Text>

              <View style={styles.sizes}>
                {product.sizes.map((size) => (
                  <Pressable
                    key={size}
                    onPress={() => {
                      setSelectedSize(size);
                      setConfirmed(false);
                    }}
                    style={[
                      styles.size,
                      {
                        borderColor: theme.border,
                        backgroundColor:
                          selectedSize === size
                            ? theme.accent
                            : theme.secondary,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        fontWeight: '900',
                        color:
                          selectedSize === size
                            ? '#171717'
                            : theme.text,
                      }}
                    >
                      {size}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Pressable
                disabled={!selectedSize}
                onPress={() => setConfirmed(true)}
                style={[
                  styles.selectButton,
                  { opacity: selectedSize ? 1 : 0.45 },
                ]}
              >
                <Text style={styles.selectText}>
                  {selectedSize
                    ? `CONFIRM SIZE / EU ${selectedSize}`
                    : 'VUI LÒNG CHỌN SIZE'}
                </Text>
              </Pressable>

              {confirmed && (
                <Text style={[styles.confirmed, { color: theme.text }]}>
                  ✓ Đã chọn size EU {selectedSize}.
                  Đây là chức năng minh họa, không tạo đơn hàng.
                </Text>
              )}

              <Pressable
                onPress={() => onFavorite(product.id)}
                style={[
                  styles.favoriteButton,
                  { borderColor: theme.border },
                ]}
              >
                <Text style={[styles.favoriteText, { color: theme.text }]}>
                  {favorite
                    ? '♥ ĐÃ YÊU THÍCH'
                    : '♡ THÊM VÀO YÊU THÍCH'}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  modal: {
    borderWidth: 2,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    padding: 12,
  },
  headerText: {
    fontSize: 11,
    fontWeight: '900',
  },
  close: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageBox: {
    height: 230,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '90%',
    height: '90%',
  },
  content: {
    padding: 20,
  },
  kicker: {
    color: '#FF531F',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  name: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -1,
    marginTop: 8,
  },
  oldPrice: {
    fontSize: 13,
    textDecorationLine: 'line-through',
    marginTop: 12,
  },
  price: {
    fontSize: 27,
    fontWeight: '900',
    marginTop: 5,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    marginVertical: 18,
  },
  label: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 12,
  },
  sizes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  size: {
    width: 44,
    height: 44,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectButton: {
    backgroundColor: '#171717',
    padding: 16,
    marginTop: 22,
    alignItems: 'center',
  },
  selectText: {
    color: '#D9F54A',
    fontSize: 12,
    fontWeight: '900',
  },
  confirmed: {
    fontSize: 12,
    lineHeight: 20,
    marginTop: 12,
  },
  favoriteButton: {
    borderWidth: 1,
    padding: 14,
    marginTop: 12,
    alignItems: 'center',
  },
  favoriteText: {
    fontSize: 11,
    fontWeight: '900',
  },
});
