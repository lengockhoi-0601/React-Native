
import React, { useEffect, useReducer } from 'react';

import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import ProgressCard from './components/ProgressCard.js';
import AnimatedMessage from './components/AnimatedMessage.js';

const serif = Platform.OS === 'ios'
  ? 'Georgia'
  : 'serif';

const GOALS = [
  {
    id: 'coding',
    icon: '⌘',
    category: 'DEVELOPMENT',
    title: 'Coding Session',
    description: 'Thực hành React Native, củng cố kiến thức và phát triển kỹ năng lập trình.',
    short: 'Thực hành React Native',
    minutes: 30,
    color: '#59694F',
  },
  {
    id: 'reading',
    icon: '✎',
    category: 'KNOWLEDGE',
    title: 'Reading Time',
    description: 'Dành thời gian đọc sách và ghi chú những kiến thức hữu ích.',
    short: 'Đọc sách và ghi chú',
    minutes: 20,
    color: '#98724D',
  },
  {
    id: 'english',
    icon: 'Aa',
    category: 'LANGUAGE',
    title: 'English for IT',
    description: 'Ôn luyện từ vựng tiếng Anh chuyên ngành Công nghệ thông tin.',
    short: 'Tiếng Anh chuyên ngành',
    minutes: 15,
    color: '#873F39',
  },
];

const initialState = {
  selected: 0,
  elapsed: [0, 0, 0],
  active: null,
  demo: true,
  reward: null,
};

function getDuration(index, demo) {
  return demo ? 12 : GOALS[index].minutes * 60;
}

// Cập nhật tiến độ từ thời gian thực tế.
function advance(state, now) {
  if (!state.active) return state;

  const { index, startedAt, base } = state.active;

  const total = getDuration(index, state.demo);

  const value = Math.min(
    total,
    base + Math.max(0, (now - startedAt) / 1000)
  );

  const elapsed = state.elapsed.map(
    (item, i) => i === index ? value : item
  );

  if (value >= total) {
    return {
      ...state,
      elapsed,
      active: null,
      reward: index,
    };
  }

  return {
    ...state,
    elapsed,
  };
}

// Quản lý trạng thái ứng dụng.
function reducer(state, action) {
  switch (action.type) {
    case 'tick':
      return advance(state, action.now);

    case 'select': {
      if (action.index === state.selected) {
        return state;
      }

      const next = advance(state, action.now);

      return {
        ...next,
        selected: action.index,
        active: null,
      };
    }

    case 'toggle': {
      const next = advance(state, action.now);

      const index = next.selected;
      const total = getDuration(index, next.demo);

      if (next.elapsed[index] >= total) {
        return next;
      }

      if (next.active) {
        return {
          ...next,
          active: null,
        };
      }

      return {
        ...next,
        active: {
          index,
          startedAt: action.now,
          base: next.elapsed[index],
        },
      };
    }

    case 'reset':
      return {
        ...state,
        active: null,
        reward: null,
        elapsed: state.elapsed.map(
          (value, index) =>
            index === state.selected ? 0 : value
        ),
      };

    case 'mode':
      return {
        ...initialState,
        selected: state.selected,
        demo: !state.demo,
        elapsed: [0, 0, 0],
      };

    case 'dismiss':
      return {
        ...state,
        reward: null,
      };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  const selected = state.selected;
  const goal = GOALS[selected];
  const duration = getDuration(selected, state.demo);

  const running = state.active !== null;

  // Bộ đếm tự động.
  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      dispatch({
        type: 'tick',
        now: Date.now(),
      });
    }, 200);

    return () => clearInterval(timer);
  }, [running]);

  const completed = GOALS.filter(
    (_, index) =>
      state.elapsed[index] >=
      getDuration(index, state.demo)
  ).length;

  const overall = Math.round(
    GOALS.reduce(
      (sum, _, index) =>
        sum + Math.min(
          state.elapsed[index] /
          getDuration(index, state.demo),
          1
        ),
      0
    ) / GOALS.length * 100
  );

  const today = new Date();

  const dateText =
    String(today.getDate()).padStart(2, '0') +
    '.' +
    String(today.getMonth() + 1).padStart(2, '0') +
    '.' +
    today.getFullYear();

  const rewardGoal =
    state.reward !== null
      ? GOALS[state.reward]
      : null;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#50362B"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.notebook}>

          {/* BÌA SỔ TAY */}
          <View style={styles.cover}>
            <View style={styles.coverFrame}>

              <View style={styles.header}>
                <View style={styles.logo}>
                  <Text style={styles.logoText}>LK</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.brand}>
                    Khoi AnimateApp
                  </Text>

                  <Text style={styles.brandSub}>
PERSONAL STUDY TRACKER
                  </Text>
                </View>
              </View>

              <View style={styles.coverLine} />

              <Text style={styles.coverTitle}>
                Học hôm nay,
              </Text>

              <Text style={styles.coverTitle}>
                tiến bộ ngày mai.
              </Text>

              <Text style={styles.coverSignature}>
                Lê Ngọc Khôi
              </Text>

              <Text style={styles.studentId}>
                CDCNTT18B16 · Information Technology
              </Text>

            </View>
          </View>

          {/* TRANG SỔ TAY */}
          <View style={styles.paper}>

            <View style={styles.binding}>
              {Array.from({ length: 6 }, (_, i) => (
                <View key={i} style={styles.ring} />
              ))}
            </View>

            <View style={styles.dateRow}>
              <Text style={styles.eyebrow}>
                NHẬT KÝ HỌC TẬP
              </Text>

              <Text style={styles.date}>
                {dateText}
              </Text>
            </View>

            <View style={styles.welcome}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.greeting}>
                  Chào Khôi!
                </Text>

                <Text style={styles.caption}>
                  Sẵn sàng cho phiên học hôm nay?
                </Text>
              </View>

              <View style={styles.completion}>
                <Text style={styles.completionValue}>
                  {completed}/3
                </Text>

                <Text style={styles.completionLabel}>
                  Hoàn thành
                </Text>
              </View>
            </View>

            {/* CHẾ ĐỘ THỜI GIAN */}
            <View style={styles.mode}>
              <View style={styles.modeDot} />

              <View style={{ flex: 1 }}>
                <Text style={styles.modeTitle}>
                  {state.demo
                    ? 'Chế độ trình diễn'
                    : 'Phiên học thực tế'}
                </Text>

                <Text style={styles.modeDesc}>
                  {state.demo
                    ? '12 giây / mục tiêu'
                    : 'Theo thời lượng đã chọn'}
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  dispatch({ type: 'mode' })
                }
                style={styles.modeButton}
              >
                <Text style={styles.modeButtonText}>
                  Đổi chế độ
                </Text>
              </Pressable>
            </View>

            {/* THẺ TIẾN ĐỘ VÀ NÚT BẮT ĐẦU */}
            <ProgressCard
              key={goal.id}
              goal={goal}
              elapsed={state.elapsed[selected]}
              duration={duration}
              running={running}
              onAction={() =>
                dispatch({
                  type: 'toggle',
                  now: Date.now(),
                })
              }
              onReset={() =>
                dispatch({ type: 'reset' })
              }
            />

            {/* SỔ MỤC TIÊU */}
            <View style={styles.sectionHeading}>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>
                  Sổ mục tiêu
                </Text>

                <Text style={styles.caption}>
                  Chọn mục tiêu để chuyển phiên học.
                </Text>
              </View>

              <Text style={styles.overall}>
                {overall}%
              </Text>
            </View>

            {GOALS.map((item, index) => {
              const percent = Math.min(
                100,
                Math.floor(
                  state.elapsed[index] /
                  getDuration(index, state.demo) * 100
                )
              );

              const isSelected = index === selected;

              return (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityState={{
                    selected: isSelected,
                  }}
                  onPress={() =>
                    dispatch({
                      type: 'select',
                      index,
                      now: Date.now(),
                    })
                  }
                  style={[
                    styles.goalCard,
                    isSelected && styles.goalSelected,
                  ]}
                >
                  <View
                    style={[
                      styles.goalIcon,
                      { backgroundColor: item.color },
                    ]}
                  >
                    <Text style={styles.goalIconText}>
                      {item.icon}
                    </Text>
                  </View>

                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={styles.goalTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.goalDescription}>
                      {item.short} · {item.minutes} phút
                    </Text>

                    <View style={styles.smallTrack}>
                      <View
                        style={{
                          height: '100%',
                          borderRadius: 3,
                          width: percent + '%',
                          backgroundColor: item.color,
                        }}
                      />
                    </View>
                  </View>

                  <Text
                    style={[
                      styles.goalPercent,
                      { color: item.color },
                    ]}
                  >
                    {percent === 100 ? '✓' : percent + '%'}
                  </Text>
                </Pressable>
              );
            })}

            {/* TỔNG KẾT */}
            <View style={styles.summary}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>
                  {completed}
                </Text>

                <Text style={styles.summaryLabel}>
                  Đã hoàn thành
                </Text>
              </View>

              <View style={styles.summaryLine} />

              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>
                  {3 - completed}
                </Text>

                <Text style={styles.summaryLabel}>
                  Mục tiêu còn lại
                </Text>
              </View>
            </View>

            <Text style={styles.notice}>
              Tiến độ được giữ trong phiên sử dụng.
              Đổi chế độ sẽ đặt lại tất cả mục tiêu.
            </Text>

            {/* CHỮ KÝ CUỐI SỔ */}
            <Text style={styles.quote}>
              “Mỗi ngày một trang,
              mỗi ngày một bước tiến.”
            </Text>

            <View style={styles.footerLine} />

            <Text style={styles.footer}>
              KHOI ANIMATEAPP — SIGNATURE EDITION
            </Text>

            <Text style={styles.footerSub}>
              AnimateApp · Lê Ngọc Khôi
            </Text>

          </View>
        </View>
      </ScrollView>

      {/* THÔNG BÁO HOÀN THÀNH */}
      <AnimatedMessage
        visible={state.reward !== null}
        goal={rewardGoal}
        demo={state.demo}
        onClose={() =>
          dispatch({ type: 'dismiss' })
        }
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#50362B',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },

  container: {
    flexGrow: 1,
    padding: 10,
    paddingBottom: 28,
    alignItems: 'center',
  },

  notebook: {
    width: '100%',
    maxWidth: 480,
    borderRadius: 14,
    backgroundColor: '#F6ECDC',
    overflow: 'hidden',
  },

  cover: {
    backgroundColor: '#50362B',
    borderBottomWidth: 3,
    borderBottomColor: '#C9A574',
    padding: 8,
  },

  coverFrame: {
    borderWidth: 1,
    borderColor: '#A98255',
    borderRadius: 8,
    padding: 16,
    gap: 6,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#C9A574',
    backgroundColor: '#644637',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoText: {
    color: '#E8D0A6',
    fontSize: 25,
    fontFamily: serif,
    fontWeight: '700',
    letterSpacing: -2,
  },

  brand: {
    fontFamily: serif,
    fontSize: 23,
    color: '#F3E5CC',
    fontWeight: '700',
  },

  brandSub: {
    fontSize: 8,
    letterSpacing: 1.8,
    color: '#D5B47D',
    marginTop: 5,
  },

  coverLine: {
    height: 1,
    backgroundColor: '#97724D',
    marginVertical: 7,
  },

  coverTitle: {
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 25,
    color: '#F6ECDC',
    lineHeight: 31,
  },

  coverSignature: {
    color: '#E8D0A6',
    fontFamily: serif,
    fontSize: 17,
    fontStyle: 'italic',
    marginTop: 8,
  },

  studentId: {
    color: '#D5B47D',
    fontSize: 10,
  },

  paper: {
    backgroundColor: '#F6ECDC',
    padding: 16,
    gap: 13,
  },

  binding: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: -25,
    marginBottom: 4,
  },

  ring: {
    width: 8,
    height: 19,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#98724D',
    backgroundColor: '#C9A574',
  },

  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  eyebrow: {
    fontSize: 9,
    color: '#816246',
    letterSpacing: 1.8,
    fontWeight: '700',
  },

  date: {
    fontSize: 11,
    color: '#816246',
    fontWeight: '600',
  },

  welcome: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  greeting: {
    fontFamily: serif,
    fontSize: 29,
    fontWeight: '700',
    color: '#382A21',
  },

  caption: {
    fontSize: 12,
    color: '#816246',
    lineHeight: 17,
  },

  completion: {
    backgroundColor: '#E6D7BE',
    borderWidth: 1,
    borderColor: '#DCC9A9',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    gap: 3,
    minWidth: 83,
  },

  completionValue: {
    fontFamily: serif,
    color: '#50362B',
    fontSize: 23,
    fontWeight: '700',
  },

  completionLabel: {
    fontSize: 9,
    color: '#816246',
  },

  mode: {
    backgroundColor: '#E9DBC1',
    padding: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  modeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#59694F',
  },

  modeTitle: {
    fontSize: 12,
    color: '#50362B',
    fontWeight: '700',
  },

  modeDesc: {
    fontSize: 10,
    color: '#816246',
    marginTop: 3,
  },

  modeButton: {
    borderWidth: 1,
    borderColor: '#B99566',
    paddingHorizontal: 8,
    paddingVertical: 7,
    borderRadius: 5,
  },

  modeButtonText: {
    color: '#50362B',
    fontSize: 10,
    fontWeight: '700',
  },

  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 7,
  },

  sectionTitle: {
    fontFamily: serif,
    fontSize: 24,
    fontWeight: '700',
    color: '#382A21',
    marginBottom: 3,
  },

  overall: {
    fontFamily: serif,
    color: '#98724D',
    fontSize: 24,
    fontWeight: '700',
  },

  goalCard: {
    backgroundColor: '#FBF3E4',
    borderWidth: 1,
    borderColor: '#DCCDB4',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  goalSelected: {
    backgroundColor: '#EADBC0',
    borderColor: '#B99566',
  },

  goalIcon: {
    width: 40,
    height: 43,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },

  goalIconText: {
    fontSize: 21,
    color: '#F6ECDC',
    fontFamily: serif,
    fontWeight: '700',
  },

  goalTitle: {
    fontFamily: serif,
    fontSize: 16,
    fontWeight: '700',
    color: '#382A21',
  },

  goalDescription: {
    fontSize: 11,
    color: '#816246',
  },

  smallTrack: {
    height: 4,
    backgroundColor: '#DCC9A9',
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 3,
  },

  goalPercent: {
    fontSize: 13,
    fontWeight: '800',
    minWidth: 30,
    textAlign: 'right',
  },

  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E9DBC1',
    borderRadius: 9,
    padding: 15,
  },

  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
  },

  summaryValue: {
    fontFamily: serif,
    fontSize: 29,
    color: '#50362B',
    fontWeight: '700',
  },

  summaryLabel: {
    fontSize: 11,
    color: '#816246',
  },

  summaryLine: {
    height: 40,
    width: 1,
    backgroundColor: '#C9A574',
  },

  notice: {
    fontSize: 10,
    lineHeight: 16,
    color: '#816246',
    textAlign: 'center',
  },

  quote: {
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 17,
    color: '#816246',
    textAlign: 'center',
    lineHeight: 24,
    paddingVertical: 8,
  },

  footerLine: {
    height: 1,
    backgroundColor: '#DCC9A9',
  },

  footer: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: '#50362B',
    fontWeight: '700',
    textAlign: 'center',
  },

  footerSub: {
    color: '#816246',
    fontSize: 10,
    textAlign: 'center',
  },
});
