import React, { useEffect, useRef } from 'react';

import {
  Animated,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const serif = Platform.OS === 'ios'
  ? 'Georgia'
  : 'serif';

const native = Platform.OS !== 'web';

export default function AnimatedMessage({
  visible,
  goal,
  demo,
  onClose,
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.7)).current;
  const slide = useRef(new Animated.Value(45)).current;
  const stamp = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) return;

    opacity.setValue(0);
    scale.setValue(0.7);
    slide.setValue(45);
    stamp.setValue(0);

    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 350,
        useNativeDriver: native,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 55,
        useNativeDriver: native,
      }),

      Animated.timing(slide, {
        toValue: 0,
        duration: 450,
        useNativeDriver: native,
      }),

      Animated.sequence([
        Animated.delay(250),
        Animated.spring(stamp, {
          toValue: 1,
          friction: 4,
          tension: 50,
          useNativeDriver: native,
        }),
      ]),
    ]);

    animation.start();

    return () => animation.stop();
  }, [visible, opacity, scale, slide, stamp]);

  if (!visible || !goal) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.paper,
            {
              opacity,
              transform: [
                { translateY: slide },
                { scale },
              ],
            },
          ]}
        >
          <View style={styles.frame}>
            <Text style={styles.brand}>
  KHOI ANIMATEAPP
</Text>

            <Text style={styles.subtitle}>
              {demo
                ? 'CHỨNG NHẬN PHIÊN DEMO'
                : 'CHỨNG NHẬN HOÀN THÀNH'}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.title}>
              Một trang mới,
            </Text>

            <Text style={styles.title}>
              một bước tiến mới.
            </Text>

            <Text style={styles.message}>
              Chúc mừng Khôi đã hoàn thành:
            </Text>

            <Text style={styles.goal}>
              {goal.title}
            </Text>

            <View style={styles.result}>
              <Text style={styles.resultValue}>
                {demo ? '12 giây' : goal.minutes + ' phút'}
              </Text>

              <Text style={styles.resultLabel}>
                {demo
                  ? 'Thời gian minh họa'
                  : 'Thời gian học tập'}
              </Text>
            </View>

            {/* Con dấu sáp chuyển động */}
            <Animated.View
              style={[
                styles.seal,
                {
                  opacity: stamp,
                  transform: [{ scale: stamp }],
                },
              ]}
            >
              <View style={styles.sealInner}>
                <Text style={styles.sealIcon}>✓</Text>
                <Text style={styles.sealText}>
                  COMPLETED
                </Text>
              </View>
            </Animated.View>

            <Text style={styles.signature}>
              Lê Ngọc Khôi
            </Text>

            <Text style={styles.student}>
              CDCNTT18B16
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={onClose}
              style={styles.button}
            >
              <Text style={styles.buttonText}>
                Tiếp tục hành trình
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#241811B8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
  },

  paper: {
    width: '100%',
    maxWidth: 390,
    borderRadius: 12,
    backgroundColor: '#F6ECDC',
    padding: 8,
    shadowColor: '#201710',
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 12,
  },

  frame: {
    borderWidth: 1,
    borderColor: '#B99566',
    borderRadius: 6,
    padding: 19,
    alignItems: 'center',
    gap: 10,
  },

  brand: {
    color: '#50362B',
    fontFamily: serif,
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: 2,
  },

  subtitle: {
    color: '#816246',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
  },

  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#CBB18A',
    marginVertical: 5,
  },

  title: {
    color: '#50362B',
    fontFamily: serif,
    fontSize: 25,
    fontStyle: 'italic',
    textAlign: 'center',
  },

  message: {
    fontSize: 13,
    color: '#816246',
    textAlign: 'center',
  },

  goal: {
    color: '#382A21',
    fontFamily: serif,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },

  result: {
    backgroundColor: '#E9DBC1',
    borderRadius: 7,
    paddingHorizontal: 25,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 4,
  },

  resultValue: {
    fontFamily: serif,
    fontSize: 25,
    fontWeight: '700',
    color: '#50362B',
  },

  resultLabel: {
    fontSize: 10,
    color: '#816246',
  },

  seal: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#873F39',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
    shadowColor: '#50362B',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },

  sealInner: {
    width: 75,
    height: 75,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: '#B76F59',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sealIcon: {
    fontSize: 32,
    color: '#F6ECDC',
    fontWeight: '700',
  },

  sealText: {
    color: '#E8C7A8',
    fontSize: 7,
    letterSpacing: 1,
    fontWeight: '700',
  },

  signature: {
    color: '#50362B',
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 23,
  },

  student: {
    color: '#816246',
    fontSize: 10,
  },

  button: {
    width: '100%',
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#50362B',
    alignItems: 'center',
    marginTop: 6,
  },

  buttonText: {
    color: '#F6ECDC',
    fontWeight: '700',
    fontSize: 13,
  },
});