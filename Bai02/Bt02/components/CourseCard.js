
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function CourseCard({ course, onPress }) {
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timing = Animated.timing(animation, {
      toValue: course.progress,
      duration: 800,
      useNativeDriver: false,
    });

    timing.start();

    return () => timing.stop();
  }, [course.progress, animation]);

  const width = animation.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={onPress}
    >
      <View style={styles.row}>
        <View
          style={[
            styles.icon,
            { backgroundColor: course.color },
          ]}
        >
          <Ionicons
            name={course.icon}
            size={25}
            color={
              course.color === COLORS.yellow
                ? COLORS.black
                : COLORS.white
            }
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{course.title}</Text>
          <Text style={styles.subtitle}>{course.subtitle}</Text>

          <Text style={styles.subtitle}>
            {course.completedLessons}/{course.totalLessons} bài học
          </Text>
        </View>

        <Text style={styles.number}>{course.id}</Text>
      </View>

      <View style={styles.progressRow}>
        <View style={styles.track}>
          <Animated.View
            style={[
              styles.bar,
              {
                width,
                backgroundColor: course.color,
              },
            ]}
          />
        </View>

        <Text style={styles.percent}>{course.progress}%</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.status}>
          {course.status === 'completed'
            ? '● COMPLETED / Đã hoàn thành'
            : '○ IN PROGRESS / Đang học'}
        </Text>

        <Ionicons
          name="arrow-forward-outline"
          size={16}
          color={COLORS.black}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.black,
    backgroundColor: COLORS.paper,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.black,
  },
  subtitle: {
    fontSize: 10,
    color: COLORS.gray,
    marginTop: 4,
  },
  number: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.gray,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  track: {
    flex: 1,
    height: 7,
    backgroundColor: COLORS.line,
    overflow: 'hidden',
  },
  bar: {
    height: 7,
  },
  percent: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.black,
    marginLeft: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  status: {
    fontSize: 9,
    color: COLORS.gray,
  },
});
