
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function FeaturedCourse({ course, onPress }) {
  if (!course) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.caption}>
        FEATURED COURSE / {course.id}
      </Text>

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{course.title}.</Text>
          <Text style={styles.subtitle}>{course.subtitle}</Text>
          <Text style={styles.subtitle}>
            {course.completedLessons} / {course.totalLessons} bài học
          </Text>
        </View>

        <Ionicons
          name={course.icon}
          size={65}
          color={COLORS.white}
        />
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.bar,
            { width: `${course.progress}%` },
          ]}
        />
      </View>

      <Text style={styles.percent}>
        {course.progress}% COMPLETED
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          Tiếp tục học tập
        </Text>

        <Ionicons
          name="arrow-forward"
          size={20}
          color={COLORS.black}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.blue,
    padding: 18,
  },
  caption: {
    color: COLORS.white,
    fontSize: 10,
    letterSpacing: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 27,
    fontWeight: '900',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: 12,
    color: '#DCE5F7',
    marginTop: 6,
  },
  track: {
    height: 8,
    backgroundColor: '#5273B6',
  },
  bar: {
    height: 8,
    backgroundColor: COLORS.yellow,
  },
  percent: {
    color: COLORS.white,
    fontSize: 10,
    marginTop: 8,
  },
  button: {
    backgroundColor: COLORS.yellow,
    padding: 13,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonText: {
    color: COLORS.black,
    fontWeight: 'bold',
  },
});
