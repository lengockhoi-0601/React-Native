import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import AcademicBackground from './components/AcademicBackground';
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNavigation from './components/BottomNavigation';

import HomeScreen from './screens/HomeScreen';
import ScheduleScreen from './screens/ScheduleScreen';
import CurriculumScreen from './screens/CurriculumScreen';
import ProfileScreen from './screens/ProfileScreen';

import { COLORS } from './constants/theme';
import { getSchedulesByDay } from './data/scheduleData';
import { getCurrentWeek } from './utils/dateUtils';

function ScheduleApp() {
  const { width } = useWindowDimensions();
  const desktop = width >= 850;

  const [tab, setTab] = useState('schedule');
  const [now, setNow] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState(
    () => new Date().getDay()
  );
  const [offset, setOffset] = useState(0);

  const scroll = useRef(null);

  useEffect(() => {
    const timer = setInterval(
      () => setNow(new Date()),
      15000
    );

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    scroll.current?.scrollTo({
      y: 0,
      animated: false,
    });
  }, [tab]);

  const week = getCurrentWeek(now, offset);

  const selectedDate = week.find(
    item => item.id === selectedDay
  ).fullDate;

  const schedules = getSchedulesByDay(selectedDay);

  const onToday = () => {
    setOffset(0);
    setSelectedDay(now.getDay());
  };

  const onOpenSchedule = (day, date) => {
    const currentMonday = getCurrentWeek(now)[0].fullDate;

    const targetMonday = date
      ? getCurrentWeek(date)[0].fullDate
      : currentMonday;

    setOffset(
      Math.round(
        (targetMonday - currentMonday) / (7 * 86400000)
      )
    );

    setSelectedDay(day);
    setTab('schedule');

    scroll.current?.scrollTo({
      y: 0,
      animated: false,
    });
  };

  const onOpenCurriculum = () => {
    setTab('curriculum');
  };

  const onChartDay = day => {
    setSelectedDay(day);

    scroll.current?.scrollTo({
      y: 0,
      animated: true,
    });
  };

  return (
    <AcademicBackground>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
      />

      <SafeAreaView style={s.safe}>

        {/* HEADER CỐ ĐỊNH */}
        <View style={s.topBar}>
          <View style={s.topInner}>

            <Header now={now} desktop={desktop} />

            {desktop && (
              <BottomNavigation
                active={tab}
                onChange={setTab}
                desktop
              />
            )}

          </View>
        </View>

        {/* NỘI DUNG MÀN HÌNH */}
        <ScrollView
          ref={scroll}
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View
            style={[
              s.content,
              desktop && s.desktopContent,
            ]}
          >

            {tab === 'home' && (
              <HomeScreen
                now={now}
                selectedDay={selectedDay}
                onOpenSchedule={onOpenSchedule}
                onOpenCurriculum={onOpenCurriculum}
              />
            )}

            {tab === 'schedule' && (
              <ScheduleScreen
                week={week}
                selectedDay={selectedDay}
                selectedDate={selectedDate}
                schedules={schedules}
                now={now}
                offset={offset}
                onSelectDay={setSelectedDay}
                onShiftWeek={step =>
                  setOffset(v => v + step)
                }
                onToday={onToday}
                onChartDay={onChartDay}
                onOpenSchedule={onOpenSchedule}
              />
            )}

            {tab === 'curriculum' && (
              <CurriculumScreen
                onOpenSchedule={onOpenSchedule}
              />
            )}

            {tab === 'profile' && (
              <ProfileScreen
                now={now}
                onOpenSchedule={onOpenSchedule}
                onOpenCurriculum={onOpenCurriculum}
              />
            )}

            <Footer now={now} />

          </View>
        </ScrollView>

        {/* THANH ĐIỀU HƯỚNG ĐIỆN THOẠI */}
        {!desktop && (
          <BottomNavigation
            active={tab}
            onChange={setTab}
          />
        )}

      </SafeAreaView>
    </AcademicBackground>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ScheduleApp />
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  safe: {
    flex: 1,
  },

  topBar: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: 'center',
  },

  topInner: {
    width: '100%',
    maxWidth: 1200,
    paddingHorizontal: 16,
  },

  scroll: {
    flexGrow: 1,
    alignItems: 'center',
  },

  content: {
    width: '100%',
    maxWidth: 1200,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 20,
    gap: 18,
  },

  desktopContent: {
    paddingHorizontal: 22,
    paddingTop: 22,
  },
});