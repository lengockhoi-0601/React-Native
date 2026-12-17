import React, { useState } from 'react';
import {
  Image,
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C, money } from '../data/products';
export function Photo({ uri, style }) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={[styles.photo, style]}>
      {failed ? (
        <Ionicons
          name="cafe-outline"
          size={42}
          color={C.ocean}
        />
      ) : (
        <Image
          source={{ uri }}
          style={[
            StyleSheet.absoluteFillObject,
            { width: '100%', height: '100%' },
          ]}
          resizeMode="cover"
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

export default function ProductCard({
  product,
  favorite,
  onFavorite,
  onAdd,
  onOpen,
  width,
}) {
  return (
    <View style={[styles.card, { width }]}>
      <Pressable onPress={() => onOpen(product)}>
        <Photo
          uri={product.image}
          style={{
            width: '100%',
            height: width * 0.9,
          }}
        />
      </Pressable>

      {product.signature && (
        <View style={styles.tag}>
          <Text style={styles.tagText}>Signature</Text>
        </View>
      )}

      <Pressable
        onPress={() => onFavorite(product.id)}
        style={styles.heart}
      >
        <Ionicons
          name={favorite ? 'heart' : 'heart-outline'}
          size={19}
          color={favorite ? '#B3424D' : C.bay}
        />
      </Pressable>

      <View style={styles.body}>
        <Pressable
          onPress={() => onOpen(product)}
          style={{ flex: 1 }}
        >
          <Text style={styles.collection}>
            {product.collection}
          </Text>

          <Text style={styles.name}>
            {product.name}
          </Text>

          <Text style={styles.description}>
            {product.description}
          </Text>
        </Pressable>

        <View style={styles.row}>
          <Text style={styles.price}>
            {money(product.price)}
          </Text>

          <Pressable
            style={styles.add}
            onPress={() => onAdd(product)}
          >
            <Ionicons
              name="add"
              size={23}
              color="white"
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  photo: {
    backgroundColor: C.foam,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  card: {
    borderRadius: 19,
    overflow: 'hidden',
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    marginBottom: 12,
    elevation: 2,
    shadowColor: C.bay,
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },

  tag: {
    position: 'absolute',
    top: 8,
    left: 8,
    padding: 6,
    backgroundColor: C.pearl,
    borderRadius: 20,
  },

  tagText: {
    color: C.bay,
    fontSize: 10,
    fontWeight: '700',
  },

  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  body: {
    flex: 1,
    padding: 11,
    gap: 10,
  },

  collection: {
    color: C.ocean,
    fontSize: 9,
    fontWeight: '700',
  },

  name: {
    color: C.bay,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 5,
  },

  description: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  price: {
    color: C.bay,
    fontSize: 15,
    fontWeight: '800',
  },

  add: {
    width: 33,
    height: 33,
    borderRadius: 17,
    backgroundColor: C.bay,
    alignItems: 'center',
    justifyContent: 'center',
  },
});