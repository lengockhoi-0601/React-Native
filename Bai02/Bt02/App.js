
import React, {
  useState,
  useRef,
  useEffect,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import StudentCard from './components/StudentCard';
import StatCard from './components/StatCard';
import ProgressCard from './components/ProgressCard';
import FeaturedCourse from './components/FeaturedCourse';
import CourseFilter from './components/CourseFilter';
import CourseCard from './components/CourseCard';
import StreakCard from './components/StreakCard';
import ManifestoCard from './components/ManifestoCard';
import BottomMenu from './components/BottomMenu';
import Footer from './components/Footer';

import { COLORS } from './constants/theme';
import { COURSES } from './data/courses';

function SectionTitle({ caption, title }) {
  return (
    <View style={styles.section}>
      <View style={{ flex: 1 }}>
        <Text style={styles.caption}>{caption}</Text>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>

      <Ionicons
        name="arrow-down-outline"
        size={23}
        color={COLORS.black}
      />
    </View>
  );
}

export default function App() {
  const [courses, setCourses] = useState(COURSES);
  const [filter, setFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('home');
  const [selectedId, setSelectedId] = useState(null);

  const scrollRef = useRef(null);
  const sections = useRef({});
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 650,
      useNativeDriver: true,
    }).start();
  }, [fade]);

  const completed = courses.filter(
    course => course.status === 'completed'
  ).length;

  const studying = courses.length - completed;

  const average = courses.length
    ? Math.round(
        courses.reduce(
          (sum, course) => sum + course.progress,
          0
        ) / courses.length
      )
    : 0;

  const featured = courses.find(
    course => course.status === 'studying'
  );

  const filteredCourses = courses.filter(
    course =>
      filter === 'all' || course.status === filter
  );

  const selectedCourse = courses.find(
    course => course.id === selectedId
  );

  function navigate(tab) {
    setActiveTab(tab);

    scrollRef.current?.scrollTo({
      y: tab === 'home'
        ? 0
        : sections.current[tab] || 0,
      animated: true,
    });
  }

  function completeLesson() {
    setCourses(previous =>
      previous.map(course => {
        if (course.id !== selectedId) {
          return course;
        }

        const completedLessons = Math.min(
          course.completedLessons + 1,
          course.totalLessons
        );

        return {
          ...course,
          completedLessons,
          progress: Math.round(
            completedLessons / course.totalLessons * 100
          ),
          status:
            completedLessons === course.totalLessons
              ? 'completed'
              : 'studying',
        };
      })
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <View style={styles.shell}>
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Animated.View style={{ opacity: fade }}>

            {/* HEADER */}
            <Header />
            <HeroSection />

            {/* STUDENT PROFILE */}
            <View
              onLayout={event => {
                sections.current.profile =
                  event.nativeEvent.layout.y;
              }}
            >
              <StudentCard />
            </View>

            {/* STATISTICS */}
            <SectionTitle
              caption="01 / THE BIG PICTURE"
              title="Learning in numbers."
            />

            <View style={styles.stats}>
              <StatCard
                title="Tổng môn học"
                subtitle="TOTAL COURSES"
                value={courses.length}
                color={COLORS.blue}
                icon="layers-outline"
              />

              <StatCard
                title="Đang học"
                subtitle="IN PROGRESS"
                value={studying}
                color={COLORS.yellow}
                icon="time-outline"
              />
            </View>

            <StatCard
              title="Môn học đã hoàn thành"
              subtitle="COMPLETED / MILESTONE"
              value={completed}
              color={COLORS.red}
              icon="checkmark-circle-outline"
              wide
            />

            <ProgressCard progress={average} />

            {/* FEATURED COURSE */}
            {featured && (
              <>
                <SectionTitle
                  caption="03 / PICK UP WHERE YOU LEFT OFF"
                  title="Tiếp tục học tập."
                />

                <FeaturedCourse
                  course={featured}
                  onPress={() => setSelectedId(featured.id)}
                />
              </>
            )}

            {/* COURSE LIST */}
            <View
              onLayout={event => {
                sections.current.courses =
                  event.nativeEvent.layout.y;
              }}
            >
              <SectionTitle
                caption="04 / KNOWLEDGE COLLECTION"
                title="My curriculum."
              />

              <CourseFilter
                value={filter}
                onChange={setFilter}
              />

              {filteredCourses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onPress={() => setSelectedId(course.id)}
                />
              ))}

              {filteredCourses.length === 0 && (
                <Text style={styles.empty}>
                  Không có môn học phù hợp.
                </Text>
              )}
            </View>

            {/* LEARNING ACTIVITY */}
            <View
              onLayout={event => {
                sections.current.activity =
                  event.nativeEvent.layout.y;
              }}
            >
              <SectionTitle
                caption="05 / THE LEARNING HABIT"
                title="Nhịp độ của tôi."
              />

              <StreakCard />
            </View>

            {/* PERSONAL MANIFESTO */}
            <ManifestoCard />

            {/* FOOTER */}
            <Footer />

          </Animated.View>
        </ScrollView>

        {/* BOTTOM NAVIGATION */}
        <BottomMenu
          active={activeTab}
          onChange={navigate}
        />
      </View>

      {/* COURSE DETAIL MODAL */}
      <Modal
        visible={!!selectedCourse}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedId(null)}
      >
        <View style={styles.overlay}>
          {selectedCourse && (
            <View style={styles.modal}>
              <View style={styles.modalHeader}>
                <Text style={styles.caption}>
                  COURSE / {selectedCourse.id}
                </Text>

                <TouchableOpacity
                  accessibilityLabel="Đóng"
                  onPress={() => setSelectedId(null)}
                >
                  <Ionicons
                    name="close"
                    size={26}
                    color={COLORS.black}
                  />
                </TouchableOpacity>
              </View>

              <Text style={styles.modalTitle}>
                {selectedCourse.title}.
              </Text>

              <Text style={styles.description}>
                {selectedCourse.description}
              </Text>

              <Text style={styles.modalProgress}>
                {selectedCourse.progress}%
              </Text>

              <View style={styles.modalTrack}>
                <View
                  style={[
                    styles.modalBar,
                    {
                      width: `${selectedCourse.progress}%`,
                    },
                  ]}
                />
              </View>

              <Text style={styles.description}>
                {selectedCourse.completedLessons}
                {' / '}
                {selectedCourse.totalLessons} bài học
              </Text>

              <TouchableOpacity
                disabled={
                  selectedCourse.status === 'completed'
                }
                onPress={completeLesson}
                style={[
                  styles.completeButton,
                  selectedCourse.status === 'completed' && {
                    backgroundColor: COLORS.gray,
                  },
                ]}
              >
                <Text style={styles.completeText}>
                  {selectedCourse.status === 'completed'
                    ? 'Đã hoàn thành môn học'
                    : 'Hoàn thành thêm 1 bài học'}
                </Text>
              </TouchableOpacity>

              <Text style={styles.demoNote}>
                Chức năng cập nhật tiến độ mô phỏng.
              </Text>
            </View>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: StatusBar.currentHeight || 0,
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  content: {
    padding: 18,
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 15,
  },
  caption: {
    fontSize: 9,
    letterSpacing: 1,
    color: COLORS.gray,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.8,
    color: COLORS.black,
    marginTop: 6,
  },
  stats: {
    flexDirection: 'row',
    gap: 10,
  },
  empty: {
    textAlign: 'center',
    color: COLORS.gray,
    padding: 20,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: COLORS.background,
    padding: 24,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    borderTopWidth: 8,
    borderColor: COLORS.red,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.black,
    marginTop: 15,
  },
  description: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 8,
    lineHeight: 21,
  },
  modalProgress: {
    fontSize: 60,
    fontWeight: '900',
    color: COLORS.blue,
    marginTop: 20,
  },
  modalTrack: {
    height: 8,
    backgroundColor: COLORS.line,
    marginVertical: 10,
  },
  modalBar: {
    height: 8,
    backgroundColor: COLORS.blue,
  },
  completeButton: {
    backgroundColor: COLORS.blue,
    padding: 17,
    marginTop: 25,
    alignItems: 'center',
  },
  completeText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  demoNote: {
    fontSize: 11,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 12,
  },
});
