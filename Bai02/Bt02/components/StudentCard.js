
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, STUDENT } from '../constants/theme';

export default function StudentCard() {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.caption}>PERSONAL IDENTITY</Text>
        <Text style={styles.yellow}>STUDENT / 001</Text>
      </View>

      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>
            {STUDENT.initials}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{STUDENT.name}</Text>
          <Text style={styles.id}>{STUDENT.id}</Text>
          <Text style={styles.major}>{STUDENT.major}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.caption}>CURRENT FOCUS</Text>
          <Text style={styles.focus}>{STUDENT.focus}</Text>
        </View>

        <Ionicons
          name="arrow-up-outline"
          size={24}
          color={COLORS.yellow}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.black,
    padding: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  caption: {
    fontSize: 9,
    color: '#BBBBBB',
    letterSpacing: 1,
  },
  yellow: {
    fontSize: 10,
    color: COLORS.yellow,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: COLORS.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  initials: {
    fontSize: 27,
    fontWeight: '900',
    color: COLORS.black,
  },
  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  id: {
    fontSize: 13,
    color: COLORS.yellow,
    marginTop: 5,
  },
  major: {
    fontSize: 12,
    color: '#BBBBBB',
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#444444',
    marginBottom: 15,
  },
  focus: {
    fontSize: 13,
    color: COLORS.white,
    marginTop: 5,
  },
});
