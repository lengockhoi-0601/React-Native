import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function SettingSection({
  title,
  theme,
  scale,
  children,
}) {
  return (
    <View
      style={{
        marginTop: title ? 22 : 15,
      }}
    >
      {title ? (
        <Text
          style={[
            styles.title,
            {
              color: theme.text,
              fontSize: 19 * scale,
            },
          ]}
        >
          {title}
        </Text>
      ) : null}

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontWeight: '700',
    letterSpacing: -0.5,
    marginLeft: 5,
    marginBottom: 10,
  },

  card: {
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
});