
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import GeometricArt from './GeometricArt';
import { COLORS } from '../constants/theme';

export default function Header() {
  const [showNotification, setShowNotification] = useState(false);

  return (
    <View>
      <View style={styles.container}>
        <GeometricArt size={42} variant="logo" />

        <View style={styles.brand}>
          <Text style={styles.title}>KHOI LEARNING APP</Text>
<Text style={styles.subtitle}>
  PERSONAL LEARNING STUDIO
</Text>
        </View>

        <TouchableOpacity
          accessibilityLabel="Thông báo"
          style={styles.notification}
          onPress={() => setShowNotification(!showNotification)}
        >
          <Ionicons
            name="notifications-outline"
            size={22}
            color={COLORS.black}
          />
        </TouchableOpacity>
      </View>

      {showNotification && (
        <View style={styles.message}>
          <Text style={styles.messageText}>
            Bạn không có thông báo mới.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 18,
    borderBottomWidth: 2,
    borderColor: COLORS.black,
  },
  brand: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -1,
    color: COLORS.black,
  },
  subtitle: {
    fontSize: 8,
    letterSpacing: 0.5,
    color: COLORS.gray,
    marginTop: 3,
  },
  notification: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    backgroundColor: COLORS.yellow,
    padding: 12,
    marginTop: 10,
  },
  messageText: {
    fontSize: 12,
    color: COLORS.black,
  },
});
