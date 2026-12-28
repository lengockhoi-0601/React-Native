
import React from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';

export default function SpiralBinding({
  theme,
  count = 9,
}) {
  return (
    <View
      pointerEvents="none"
      style={[
        styles.container,
        { backgroundColor: theme.cover },
      ]}
    >
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={styles.bindingItem}
        >
          <View
            style={[
              styles.hole,
              { backgroundColor: theme.hole },
            ]}
          />

          <View
            style={[
              styles.ring,
              {
                backgroundColor: theme.binding,
                borderColor: theme.textSecondary,
              },
            ]}
          >
            <View style={styles.highlight} />
          </View>

          <View
            style={[
              styles.hole,
              { backgroundColor: theme.hole },
            ]}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: 8,
  },

  bindingItem: {
    width: 19,
    height: 34,
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  hole: {
    width: 15,
    height: 9,
    borderRadius: 4,
  },

  ring: {
    position: 'absolute',
    top: 2,
    width: 9,
    height: 30,
    borderRadius: 5,
    borderWidth: 1,
    zIndex: 2,
    shadowColor: '#000000',
    shadowOffset: {
      width: 1,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 3,
  },

  highlight: {
    position: 'absolute',
    left: 1,
    top: 3,
    bottom: 3,
    width: 2,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
});
