
import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
} from 'react';

import {
  View,
  Text,
  StatusBar,
  SafeAreaView,
  Platform,
  BackHandler,
  Animated,
} from 'react-native';

// ========================================
// THEME VÀ DỮ LIỆU
// ========================================

import {
  ThemeProvider,
  useTheme,
} from './constants/theme';

import {
  ALL_WORDS,
  shuffleWords,
} from './data/vocabulary';

import {
  STORAGE_KEY,
  LEGACY_KEY,
  emptyProgress,
  normalizeProgress,
  markWord,
  toggleFavorite,
  addHistory,
  buildQuiz,
} from './utils/studyState';

// ========================================
// COMPONENTS
// ========================================

import BottomNav from './components/BottomNav';

// ========================================
// SCREENS
// ========================================

import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import GardenScreen from './screens/GardenScreen';
import DeckDetailScreen from './screens/DeckDetailScreen';
import StudyScreen from './screens/StudyScreen';
import ResultScreen from './screens/ResultScreen';
import ReviewScreen from './screens/ReviewScreen';
import LibraryScreen from './screens/LibraryScreen';
import QuizScreen from './screens/QuizScreen';
import StatisticsScreen from './screens/StatisticsScreen';
import HistoryScreen from './screens/HistoryScreen';
import ProfileScreen from './screens/ProfileScreen';

// ========================================
// TẢI DỮ LIỆU HỌC TẬP
// ========================================

const loadProgress = () => {
  if (
    Platform.OS !== 'web' ||
    typeof window === 'undefined'
  ) {
    return emptyProgress();
  }

  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_KEY);

    return normalizeProgress(
      raw ? JSON.parse(raw) : null
    );
  } catch (error) {
    console.warn(
      'Không thể tải tiến độ học tập:',
      error
    );

    return emptyProgress();
  }
};

// ========================================
// DỪNG PHÁT ÂM
// ========================================

const stopSpeech = () => {
  if (
    Platform.OS === 'web' &&
    typeof window !== 'undefined' &&
    window.speechSynthesis
  ) {
    window.speechSynthesis.cancel();
  }
};

// ========================================
// ỨNG DỤNG CHÍNH
// ========================================

export default function App() {
  const [progress, setProgress] =
    useState(loadProgress);

  // Lưu dữ liệu trên trình duyệt
  useEffect(() => {
    if (
      Platform.OS === 'web' &&
      typeof window !== 'undefined'
    ) {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(progress)
        );
      } catch (error) {
        console.warn(
          'Không thể lưu tiến độ học tập:',
          error
        );
      }
    }
  }, [progress]);

  return (
    <ThemeProvider mode={progress.theme}>
      <Application
        progress={progress}
        setProgress={setProgress}
      />
    </ThemeProvider>
  );
}

// ========================================
// QUẢN LÝ GIAO DIỆN VÀ CHỨC NĂNG
// ========================================

function Application({
  progress,
  setProgress,
}) {
  const t = useTheme();

  const [screen, setScreen] =
    useState('splash');

  const [deck, setDeck] =
    useState(null);

  const [detailOrigin, setDetailOrigin] =
    useState('home');

  const [session, setSession] =
    useState(null);

  const [flipped, setFlipped] =
    useState(false);

  const [quiz, setQuiz] =
    useState(null);

  const [historyOrigin, setHistoryOrigin] =
    useState('statistics');

  const quizCounter = useRef(0);
  const endLock = useRef(false);

  const transition = useRef(
    new Animated.Value(1)
  ).current;

  // ======================================
  // ĐIỀU HƯỚNG MÀN HÌNH
  // ======================================

  const navigate = useCallback(
    (nextScreen) => {
      stopSpeech();
      setFlipped(false);
      setScreen(nextScreen);
    },
    []
  );

  const finishSplash = useCallback(() => {
    navigate('home');
  }, [navigate]);

  // ======================================
  // HIỆU ỨNG CHUYỂN MÀN HÌNH
  // ======================================

  useEffect(() => {
    if (screen === 'splash') {
      return;
    }

    transition.setValue(0);

    const animation = Animated.timing(
      transition,
      {
        toValue: 1,
        duration: 230,
        useNativeDriver:
          Platform.OS !== 'web',
      }
    );

    animation.start();

    return () => animation.stop();
  }, [screen, transition]);

  // ======================================
  // MỞ BỘ TỪ VỰNG
  // ======================================

  const openDeck = (
    selected,
    origin = 'home'
  ) => {
    setDeck(selected);
    setDetailOrigin(origin);
    navigate('detail');
  };

  // ======================================
  // BẮT ĐẦU LƯỢT HỌC
  // ======================================

  const startStudy = (
    selected,
    words = selected.words,
    exitTo = 'detail'
  ) => {
    if (!words || words.length === 0) {
      return;
    }

    endLock.current = false;

    setDeck(selected);

    setSession({
      deck: selected,
      words: [...words],
      index: 0,
      ratings: {},
      exitTo,
    });

    setFlipped(false);

    navigate('study');
  };

  // ======================================
  // ĐÁNH GIÁ TỪ VỰNG
  // ======================================

  const rate = (rating) => {
    if (
      !session ||
      screen !== 'study'
    ) {
      return;
    }

    if (
      rating !== 'known' &&
      rating !== 'review'
    ) {
      return;
    }

    const currentWord =
      session.words[session.index];

    if (!currentWord) {
      return;
    }

    const id = currentWord.id;

    // Cập nhật kết quả của lượt học
    setSession((previous) => ({
      ...previous,
      ratings: {
        ...previous.ratings,
        [id]: rating,
      },
    }));

    // Cập nhật tiến độ khu vườn
    setProgress((previous) =>
      markWord(previous, id, rating)
    );
  };

  // ======================================
  // TỪ VỰNG YÊU THÍCH
  // ======================================

  const favorite = (id) => {
    setProgress((previous) =>
      toggleFavorite(previous, id)
    );
  };

  // ======================================
  // QUAY LẠI THẺ TRƯỚC
  // ======================================

  const previous = () => {
    if (
      !session ||
      session.index <= 0
    ) {
      return;
    }

    stopSpeech();

    setFlipped(false);

    setSession((previousSession) => ({
      ...previousSession,
      index: Math.max(
        0,
        previousSession.index - 1
      ),
    }));
  };

  // ======================================
  // TIẾP THEO - BẢN ĐÃ NÂNG CẤP
  // ======================================

  const next = () => {
    if (
      !session ||
      screen !== 'study' ||
      endLock.current
    ) {
      return;
    }

    const currentWord =
      session.words[session.index];

    if (!currentWord) {
      return;
    }

    const currentRating =
      session.ratings[currentWord.id];

    // Bắt buộc đánh giá trước khi chuyển thẻ
    if (
      currentRating !== 'known' &&
      currentRating !== 'review'
    ) {
      return;
    }

    stopSpeech();

    setFlipped(false);

    const isLastCard =
      session.index ===
      session.words.length - 1;

    if (isLastCard) {
      // Tìm thẻ chưa được đánh giá
      const unmarkedIndex =
        session.words.findIndex(
          (word) =>
            session.ratings[word.id] !==
              'known' &&
            session.ratings[word.id] !==
              'review'
        );

      // Quay lại thẻ chưa đánh giá
      if (unmarkedIndex !== -1) {
        setSession((previousSession) => ({
          ...previousSession,
          index: unmarkedIndex,
        }));

        return;
      }

      // Chặn ghi kết quả nhiều lần
      endLock.current = true;

      const correct =
        session.words.filter(
          (word) =>
            session.ratings[word.id] ===
            'known'
        ).length;

      // Lưu lịch sử học tập
      setProgress((previousProgress) =>
        addHistory(previousProgress, {
          type: 'study',
          title: session.deck.title,
          total: session.words.length,
          correct,
          date: new Date().toISOString(),
        })
      );

      navigate('result');
    } else {
      // Chuyển sang thẻ tiếp theo
      setSession((previousSession) => {
        // Hạn chế bỏ qua thẻ khi nhấn liên tục
        if (
          previousSession.index !==
          session.index
        ) {
          return previousSession;
        }

        return {
          ...previousSession,
          index: Math.min(
            previousSession.words.length - 1,
            previousSession.index + 1
          ),
        };
      });
    }
  };

  // ======================================
  // BẮT ĐẦU TRẮC NGHIỆM
  // ======================================

  const startQuiz = (
    selected = null,
    exitTo = 'home'
  ) => {
    const questions = buildQuiz(
      selected
        ? selected.words
        : ALL_WORDS
    );

    if (questions.length === 0) {
      return;
    }

    quizCounter.current += 1;

    setQuiz({
      id: quizCounter.current,
      questions,
      title: selected
        ? selected.title
        : 'Tổng hợp 6 chủ đề',
      deck: selected,
      exitTo,
    });

    navigate('quiz');
  };

  // ======================================
  // LƯU KẾT QUẢ TRẮC NGHIỆM
  // ======================================

  const finishQuiz = (
    score,
    total,
    title
  ) => {
    setProgress((previousProgress) =>
      addHistory(previousProgress, {
        type: 'quiz',
        title,
        total,
        correct: score,
        date: new Date().toISOString(),
      })
    );
  };

  // ======================================
  // LỊCH SỬ HỌC TẬP
  // ======================================

  const openHistory = (origin) => {
    setHistoryOrigin(origin);
    navigate('history');
  };

  // ======================================
  // XỬ LÝ NÚT BACK ANDROID
  // ======================================

  const back = useCallback(() => {
    if (screen === 'home') {
      return false;
    }

    if (screen === 'detail') {
      navigate(detailOrigin);
    } else if (screen === 'study') {
      navigate(
        session?.exitTo || 'home'
      );
    } else if (screen === 'quiz') {
      navigate(
        quiz?.exitTo || 'home'
      );
    } else if (screen === 'history') {
      navigate(historyOrigin);
    } else {
      navigate('home');
    }

    return true;
  }, [
    screen,
    detailOrigin,
    session,
    quiz,
    historyOrigin,
    navigate,
  ]);

  useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }

    const listener =
      BackHandler.addEventListener(
        'hardwareBackPress',
        back
      );

    return () => listener.remove();
  }, [back]);

  // ======================================
  // THANH ĐIỀU HƯỚNG
  // ======================================

  const tabs = [
    'home',
    'review',
    'library',
    'statistics',
    'profile',
  ];

  // ======================================
  // HIỂN THỊ CÁC MÀN HÌNH
  // ======================================

  let content;

  switch (screen) {
    // SPLASH SCREEN
    case 'splash':
      content = (
        <SplashScreen
          onDone={finishSplash}
        />
      );

      break;

    // KHU VƯỜN TƯƠNG TÁC
    case 'garden':
      content = (
        <GardenScreen
          progress={progress}
          onBack={() =>
            navigate('home')
          }
          onSelectDeck={(selected) =>
            openDeck(selected, 'garden')
          }
        />
      );

      break;

    // CHI TIẾT BỘ TỪ VỰNG
    case 'detail':
      content = deck ? (
        <DeckDetailScreen
          deck={deck}
          progress={progress}
          onBack={() =>
            navigate(detailOrigin)
          }
          onStart={(random) =>
            startStudy(
              deck,
              random
                ? shuffleWords(deck.words)
                : deck.words,
              'detail'
            )
          }
          onQuiz={(selected) =>
            startQuiz(selected, 'detail')
          }
        />
      ) : null;

      break;

    // HỌC FLASHCARD
    case 'study':
      content = session ? (
        <StudyScreen
          session={session}
          flipped={flipped}
          onFlip={() =>
            setFlipped((value) => !value)
          }
          onRate={rate}
          onPrevious={previous}
          onNext={next}
          onExit={() =>
            navigate(session.exitTo)
          }
          favorites={progress.favorites}
          onFavorite={favorite}
        />
      ) : null;

      break;

    // KẾT QUẢ HỌC
    case 'result':
      content = session ? (
        <ResultScreen
          session={session}
          onReview={(words) =>
            startStudy(
              session.deck,
              words,
              session.exitTo
            )
          }
          onRetry={() =>
            startStudy(
              session.deck,
              session.deck.words,
              session.exitTo
            )
          }
          onHome={() =>
            navigate('home')
          }
        />
      ) : null;

      break;

    // ÔN TẬP
    case 'review':
      content = (
        <ReviewScreen
          progress={progress}
          onStart={(selected, words) =>
            startStudy(
              selected,
              words,
              'review'
            )
          }
          onHome={() =>
            navigate('home')
          }
        />
      );

      break;

    // THƯ VIỆN TỪ VỰNG
    case 'library':
      content = (
        <LibraryScreen
          progress={progress}
          onFavorite={favorite}
          onStudyWord={(
            selected,
            word
          ) =>
            startStudy(
              selected,
              [word],
              'library'
            )
          }
        />
      );

      break;

    // TRẮC NGHIỆM
    case 'quiz':
      content = quiz ? (
        <QuizScreen
          key={quiz.id}
          quiz={quiz}
          onFinish={finishQuiz}
          onExit={() =>
            navigate(quiz.exitTo)
          }
          onRetry={() =>
            startQuiz(
              quiz.deck,
              quiz.exitTo
            )
          }
          onHome={() =>
            navigate('home')
          }
        />
      ) : null;

      break;

    // THỐNG KÊ
    case 'statistics':
      content = (
        <StatisticsScreen
          progress={progress}
          onHistory={() =>
            openHistory('statistics')
          }
        />
      );

      break;

    // LỊCH SỬ HỌC TẬP
    case 'history':
      content = (
        <HistoryScreen
          history={progress.history}
          onBack={() =>
            navigate(historyOrigin)
          }
          onHome={() =>
            navigate('home')
          }
        />
      );

      break;

    // TRANG CÁ NHÂN
    case 'profile':
      content = (
        <ProfileScreen
          progress={progress}
          onTheme={(theme) =>
            setProgress(
              (previousProgress) => ({
                ...previousProgress,
                theme,
              })
            )
          }
          onGoal={(dailyGoal) =>
            setProgress(
              (previousProgress) => ({
                ...previousProgress,
                dailyGoal,
              })
            )
          }
          onReset={() =>
            setProgress(
              (previousProgress) => ({
                ...emptyProgress(),
                theme:
                  previousProgress.theme,
              })
            )
          }
          onHistory={() =>
            openHistory('profile')
          }
        />
      );

      break;

    // TRANG CHỦ
    default:
      content = (
        <HomeScreen
          progress={progress}
          onSelectDeck={(selected) =>
            openDeck(selected)
          }
          onProfile={() =>
            navigate('profile')
          }
          onQuiz={() =>
            startQuiz()
          }
          onGarden={() =>
            navigate('garden')
          }
          onLibrary={() =>
            navigate('library')
          }
        />
      );
  }

  // ======================================
  // GIAO DIỆN CHÍNH
  // ======================================

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: t.background,
        paddingTop:
          Platform.OS === 'android'
            ? StatusBar.currentHeight || 0
            : 0,
      }}
    >
      <StatusBar
        barStyle={
          t.dark || screen === 'splash'
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={
          screen === 'splash'
            ? t.hero
            : t.background
        }
      />

      <View
        style={{
          flex: 1,
          width: '100%',
          maxWidth: 540,
          alignSelf: 'center',
          backgroundColor: t.background,
        }}
      >
        {screen === 'splash' ? (
          <View style={{ flex: 1 }}>
            {content}
          </View>
        ) : (
          <Animated.View
            key={screen}
            style={{
              flex: 1,
              opacity: transition,
              transform: [
                {
                  translateY:
                    transition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [8, 0],
                    }),
                },
              ],
            }}
          >
            {content || (
              <Text
                style={{
                  padding: 20,
                  color: t.text,
                }}
              >
                Đang tải KhoiForest...
              </Text>
            )}
          </Animated.View>
        )}

        {tabs.includes(screen) && (
          <BottomNav
            active={screen}
            onChange={navigate}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
