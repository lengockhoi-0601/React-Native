import React, { useEffect, useRef } from 'react';

import {
  Animated,
  Easing,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import ActionButton from './ActionButton.js';

const serif = Platform.OS === 'ios'
  ? 'Georgia'
  : 'serif';

export default function ProgressCard({
  goal,
  elapsed,
  duration,
  running,
  onAction,
  onReset,
}) {
  const progress = Math.min(elapsed / duration, 1);
  const completed = progress >= 1;

  const fill = useRef(new Animated.Value(0)).current;
  const appear = useRef(new Animated.Value(0)).current;
  const note = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(appear, {
      toValue: 1,
      duration: 450,
      useNativeDriver: Platform.OS !== 'web',
    });

    animation.start();
    return () => animation.stop();
  }, [appear]);

  useEffect(() => {
    const animation = Animated.timing(fill, {
      toValue: progress,
      duration: 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    });

    animation.start();
    return () => animation.stop();
  }, [progress, fill]);

  useEffect(() => {
    const animation = Animated.timing(note, {
      toValue: running || completed ? 1 : 0,
      duration: 300,
      useNativeDriver: Platform.OS !== 'web',
    });

    animation.start();
    return () => animation.stop();
  }, [running, completed, note]);

  const remaining = Math.max(
    0,
    Math.ceil(duration - elapsed)
  );

  const time =
    String(Math.floor(remaining / 60)).padStart(2, '0') +
    ':' +
    String(remaining % 60).padStart(2, '0');

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: appear,
          transform: [{
            translateY: appear.interpolate({
              inputRange: [0, 1],
              outputRange: [16, 0],
            }),
          }],
        },
      ]}
    >
      <View style={styles.heading}>
        <View
          style={[
            styles.symbol,
            { backgroundColor: goal.color },
          ]}
        >
          <Text style={styles.symbolText}>
            {goal.icon}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.category}>
            {goal.category}
          </Text>

          <Text style={styles.title}>
            {goal.title}
          </Text>
        </View>

        <Text style={styles.minutes}>
          {goal.minutes} phút
        </Text>
      </View>

      <Text style={styles.description}>
        {goal.description}
      </Text>

      {/* Mặt đồng hồ trên trang giấy */}
      <View style={styles.clockPaper}>
        <View
          pointerEvents="none"
          style={StyleSheet.absoluteFillObject}
        >
          {Array.from({ length: 7 }, (_, i) => (
            <View
              key={i}
              style={[
                styles.paperLine,
                { top: 15 + i * 23 },
              ]}
            />
          ))}

          <View style={styles.redMargin} />
        </View>

        <Text style={styles.clockTitle}>
          {completed
            ? 'MỤC TIÊU HOÀN THÀNH'
            : 'THỜI GIAN CÒN LẠI'}
        </Text>

        <Text style={styles.clock}>
          {time}
        </Text>

        <Animated.View
          style={{
            opacity: note,
            transform: [{
              translateY: note.interpolate({
                inputRange: [0, 1],
                outputRange: [8, 0],
              }),
            }],
          }}
        >
          <Text style={styles.sessionStatus}>
            {completed
              ? '✓ Đã hoàn thành phiên học'
              : '●  Đang tập trung'}
          </Text>
        </Animated.View>
      </View>

      <View style={styles.progressRow}>
        <Text style={styles.progressLabel}>
          Tiến độ phiên học
        </Text>

        <Text style={styles.percent}>
          {Math.floor(progress * 100)}%
        </Text>
      </View>

      <View
        accessibilityRole="progressbar"
        accessibilityValue={{
          min: 0,
          max: 100,
          now: Math.floor(progress * 100),
        }}
        style={styles.track}
      >
        <Animated.View
          style={[
            styles.fill,
            {
              backgroundColor: completed
                ? '#59694F'
                : '#98724D',
              width: fill.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>

      <ActionButton
        title={
          completed
            ? 'Mục tiêu hoàn thành'
            : running
            ? 'Tạm dừng'
            : elapsed > 0
            ? 'Tiếp tục học tập'
            : 'Bắt đầu học tập'
        }
        running={running}
        disabled={completed}
        onPress={onAction}
      />

      <Text
        accessibilityRole="button"
        onPress={onReset}
        style={styles.reset}
      >
        ↻  Đặt lại phiên học
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FBF3E4',
    borderWidth: 1,
    borderColor: '#CBB18A',
    borderRadius: 12,
    padding: 16,
    gap: 13,
    shadowColor: '#50362B',
    shadowOpacity: 0.09,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },

  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  symbol: {
    width: 43,
    height: 46,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },

  symbolText: {
    color: '#F6ECDC',
    fontSize: 22,
    fontFamily: serif,
    fontWeight: '700',
  },

  category: {
    color: '#8A6C51',
    fontSize: 9,
    letterSpacing: 1.4,
    fontWeight: '700',
  },

  title: {
    fontFamily: serif,
    color: '#382A21',
    fontSize: 21,
    fontWeight: '700',
    marginTop: 3,
  },

  minutes: {
    color: '#8A6C51',
    fontSize: 11,
  },

  description: {
    color: '#79634D',
    fontSize: 13,
    lineHeight: 21,
  },

  clockPaper: {
    backgroundColor: '#EEE1CA',
    borderWidth: 1,
    borderColor: '#DCC9A9',
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 17,
    minHeight: 160,
    overflow: 'hidden',
  },

  paperLine: {
    position: 'absolute',
    height: 1,
    backgroundColor: '#CBB18A50',
    left: 0,
    right: 0,
  },

  redMargin: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 19,
    width: 1,
    backgroundColor: '#B8736570',
  },

  clockTitle: {
    color: '#816246',
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: '700',
  },

  clock: {
    fontSize: 61,
    fontFamily: serif,
    color: '#382A21',
    letterSpacing: -3,
    fontVariant: ['tabular-nums'],
  },

  sessionStatus: {
    fontSize: 11,
    color: '#59694F',
    fontWeight: '600',
  },

  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  progressLabel: {
    color: '#816246',
    fontSize: 12,
  },

  percent: {
    color: '#50362B',
    fontSize: 18,
    fontWeight: '700',
  },

  track: {
    height: 9,
    borderRadius: 5,
    backgroundColor: '#DCC9A9',
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    borderRadius: 5,
  },

  reset: {
    fontSize: 12,
    color: '#816246',
    textAlign: 'center',
    padding: 5,
  },
});