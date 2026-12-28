
import React from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';

export default function LinedPaper({
  theme,
  children,
  style,
  lines = 20,
  lineHeight = 28,
  showHoles = true,
}) {
  return (
    <View
      style={[
        styles.paper,
        {
          backgroundColor: theme.paper,
          borderColor: theme.border,
        },
        style,
      ]}
    >
      <View
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      >
        {Array.from({ length: lines }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.line,
              {
                top: (index + 1) * lineHeight,
                backgroundColor: theme.paperLine,
              },
            ]}
          />
        ))}

        <View
          style={[
            styles.margin,
            { backgroundColor: theme.marginLine },
          ]}
        />

        {showHoles &&
          Array.from({ length: 10 }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.hole,
                {
                  top: 20 + index * 48,
                  backgroundColor: theme.hole,
                },
              ]}
            />
          ))}
      </View>

      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  paper: {
    position: 'relative',
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },

  line: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
  },

  margin: {
    position: 'absolute',
    left: 31,
    top: 0,
    bottom: 0,
    width: 1,
    opacity: 0.8,
  },

  hole: {
    position: 'absolute',
    left: 9,
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  content: {
    paddingLeft: 44,
    paddingRight: 16,
    paddingVertical: 14,
  },
});
