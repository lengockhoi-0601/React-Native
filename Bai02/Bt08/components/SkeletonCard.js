import React, { useEffect, useRef } from 'react';
import {
  Animated, View, StyleSheet, Platform,
} from 'react-native';
import { useApp } from '../context/AppContext';

export default function SkeletonCard({
  imageOnly = false,
  style,
}) {
  const { theme } = useApp();
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 750,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(opacity, {
          toValue: 0.5,
          duration: 750,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [opacity]);

  const color = theme.skeleton;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity,
          backgroundColor: imageOnly
            ? color
            : theme.surface,
        },
        imageOnly && styles.imageOnly,
        style,
      ]}
    >
      {!imageOnly && (
        <>
          <View style={[
            styles.image,
            { backgroundColor: color },
          ]}/>

          <View style={styles.body}>
            <View style={[
              styles.line,
              { width: '65%', backgroundColor: color },
            ]}/>

            <View style={[
              styles.line,
              { width: '85%', backgroundColor: color },
            ]}/>

            <View style={[
              styles.button,
              { backgroundColor: color },
            ]}/>
          </View>
        </>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  imageOnly: {
    width: '100%',
    height: '100%',
    borderRadius: 0,
  },
  image: {
    width: '100%',
    aspectRatio: 1.5,
  },
  body: {
    padding: 16,
    gap: 12,
  },
  line: {
    height: 13,
    borderRadius: 8,
  },
  button: {
    height: 40,
    borderRadius: 12,
  },
});