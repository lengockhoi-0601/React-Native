
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from 'react';

import AsyncStorage from
  '@react-native-async-storage/async-storage';

import {
  lightTheme,
  darkTheme,
  STUDENT,
  APP_CONFIG,
} from '../constants/theme';

import {
  destinations,
  achievements,
} from '../data/destinations';

const AppContext = createContext(null);

const STORAGE_KEY = APP_CONFIG.storageKey;

const defaultProfile = {
  name: STUDENT.name,
  shortName: STUDENT.shortName,
  avatar: STUDENT.avatar,
  bio: STUDENT.bio,
  explorerTitle: STUDENT.explorerTitle,
};

const validIds = new Set(
  destinations.map((item) => item.id)
);

function normalizeIds(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return [...new Set(value.map(String))].filter(
    (id) => validIds.has(id)
  );
}

export function AppProvider({ children }) {
  // =====================================
  // 1. GLOBAL STATE
  // =====================================

  const [favoriteIds, setFavoriteIds] = useState([]);
  const [visitedIds, setVisitedIds] = useState([]);
  const [recentIds, setRecentIds] = useState([]);
  const [trips, setTrips] = useState([]);

  const [profile, setProfile] = useState(
    defaultProfile
  );

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [toast, setToast] = useState(null);

  const toastTimer = useRef(null);

  const theme = isDarkMode
    ? darkTheme
    : lightTheme;

  // =====================================
  // 2. LOAD SAVED DATA
  // =====================================

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        const raw = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        if (!raw || !mounted) {
          return;
        }

        const saved = JSON.parse(raw);

        setFavoriteIds(
          normalizeIds(saved.favoriteIds)
        );

        setVisitedIds(
          normalizeIds(saved.visitedIds)
        );

        setRecentIds(
          normalizeIds(saved.recentIds).slice(
            0,
            APP_CONFIG.maxRecentItems
          )
        );

        setTrips(
          Array.isArray(saved.trips)
            ? saved.trips.filter(
                (trip) =>
                  trip &&
                  validIds.has(
                    String(trip.destinationId)
                  )
              )
            : []
        );

        setProfile({
          ...defaultProfile,
          ...(saved.profile || {}),
        });

        setIsDarkMode(
          saved.isDarkMode === true
        );

      } catch (error) {
        console.warn(
          'Không thể tải dữ liệu:',
          error
        );

      } finally {
        if (mounted) {
          setIsReady(true);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  // =====================================
  // 3. AUTO SAVE
  // =====================================

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const saveData = async () => {
      try {
        const data = {
          version: 2,
          favoriteIds,
          visitedIds,
          recentIds,
          trips,
          profile,
          isDarkMode,
        };

        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(data)
        );

      } catch (error) {
        console.warn(
          'Không thể lưu dữ liệu:',
          error
        );
      }
    };

    saveData();

  }, [
    favoriteIds,
    visitedIds,
    recentIds,
    trips,
    profile,
    isDarkMode,
    isReady,
  ]);

  // =====================================
  // 4. TOAST NOTIFICATIONS
  // =====================================

  const hideToast = useCallback(() => {
    clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      clearTimeout(toastTimer.current);

      setToast({
        message,
        type,
        id: Date.now(),
      });

      toastTimer.current = setTimeout(() => {
        setToast(null);
      }, APP_CONFIG.toastDuration);
    },
    []
  );

  useEffect(() => {
    return () => {
      clearTimeout(toastTimer.current);
    };
  }, []);

  // =====================================
  // 5. FAVORITES
  // =====================================

  const favorites = useMemo(
    () =>
      destinations.filter((item) =>
        favoriteIds.includes(item.id)
      ),
    [favoriteIds]
  );

  const favoriteCount = favorites.length;

  const isFavorite = (id) =>
    favoriteIds.includes(String(id));

  const toggleFavorite = (id) => {
    const key = String(id);

    if (!validIds.has(key)) {
      return;
    }

    const exists = favoriteIds.includes(key);

    setFavoriteIds((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );

    showToast(
      exists
        ? 'Đã bỏ khỏi danh sách yêu thích'
        : 'Đã lưu vào bộ sưu tập của bạn',
      exists ? 'info' : 'success'
    );
  };

  const removeFavorite = (id) => {
    setFavoriteIds((previous) =>
      previous.filter(
        (item) => item !== String(id)
      )
    );

    showToast(
      'Đã xóa địa điểm yêu thích',
      'info'
    );
  };

  const clearFavorites = () => {
    setFavoriteIds([]);

    showToast(
      'Đã xóa toàn bộ yêu thích',
      'info'
    );
  };

  // =====================================
  // 6. VISITED DESTINATIONS
  // =====================================

  const visited = useMemo(
    () =>
      destinations.filter((item) =>
        visitedIds.includes(item.id)
      ),
    [visitedIds]
  );

  const visitedCount = visited.length;

  const isVisited = (id) =>
    visitedIds.includes(String(id));

  const toggleVisited = (id) => {
    const key = String(id);

    if (!validIds.has(key)) {
      return;
    }

    const exists = visitedIds.includes(key);

    setVisitedIds((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );

    showToast(
      exists
        ? 'Đã bỏ đánh dấu địa điểm'
        : 'Chúc mừng hành trình mới!',
      exists ? 'info' : 'success'
    );
  };

  // =====================================
  // 7. RECENTLY VIEWED
  // =====================================

  const recentDestinations = useMemo(
    () =>
      recentIds
        .map((id) =>
          destinations.find(
            (item) => item.id === id
          )
        )
        .filter(Boolean),
    [recentIds]
  );

  const addRecent = useCallback((id) => {
    const key = String(id);

    if (!validIds.has(key)) {
      return;
    }

    setRecentIds((previous) =>
      [
        key,
        ...previous.filter(
          (item) => item !== key
        ),
      ].slice(0, APP_CONFIG.maxRecentItems)
    );
  }, []);

  const clearRecent = () => {
    setRecentIds([]);

    showToast(
      'Đã xóa lịch sử khám phá',
      'info'
    );
  };

  // =====================================
  // 8. PERSONAL PROFILE
  // =====================================

  const updateProfile = (data) => {
    setProfile((previous) => ({
      ...previous,
      ...data,
    }));

    showToast('Đã cập nhật hồ sơ cá nhân');
  };

  const resetProfile = () => {
    setProfile({ ...defaultProfile });

    showToast(
      'Đã khôi phục hồ sơ mặc định',
      'info'
    );
  };

  // =====================================
  // 9. TRIP PLANNER
  // =====================================

  const addTrip = (data) => {
    const destinationId = String(
      data.destinationId
    );

    if (!validIds.has(destinationId)) {
      showToast(
        'Địa điểm không hợp lệ',
        'error'
      );

      return null;
    }

    const days = Math.max(
      1,
      Math.min(
        APP_CONFIG.maxTripDays,
        Math.floor(Number(data.days) || 1)
      )
    );

    const trip = {
      id:
        Date.now().toString() +
        Math.random().toString(36).slice(2, 7),

      destinationId,

      title:
        data.title ||
        'Hành trình khám phá',

      date: data.date || '',
      days,
      note: data.note || '',
      status: 'planned',

      createdAt: new Date().toISOString(),
    };

    setTrips((previous) => [
      trip,
      ...previous,
    ]);

    showToast('Đã tạo kế hoạch chuyến đi');

    return trip;
  };

  const updateTrip = (id, data) => {
    const { id: ignoredId, ...changes } = data;

    if (
      changes.destinationId !== undefined &&
      !validIds.has(String(changes.destinationId))
    ) {
      showToast('Địa điểm không hợp lệ', 'error');
      return;
    }

    if (changes.destinationId !== undefined) {
      changes.destinationId = String(
        changes.destinationId
      );
    }

    if (changes.days !== undefined) {
      changes.days = Math.max(
        1,
        Math.min(
          APP_CONFIG.maxTripDays,
          Math.floor(Number(changes.days) || 1)
        )
      );
    }

    setTrips((previous) =>
      previous.map((trip) =>
        trip.id === id
          ? { ...trip, ...changes }
          : trip
      )
    );

    showToast('Đã cập nhật chuyến đi');
  };

  const removeTrip = (id) => {
    setTrips((previous) =>
      previous.filter(
        (trip) => trip.id !== id
      )
    );

    showToast(
      'Đã xóa kế hoạch chuyến đi',
      'info'
    );
  };

  // =====================================
  // 10. ACHIEVEMENTS
  // =====================================

  const achievementList = useMemo(() => {
    const counts = {
      favorite: favoriteCount,
      visited: visitedCount,
      trip: trips.length,
    };

    return achievements.map((item) => {
      const progress = counts[item.type] || 0;

      return {
        ...item,
        progress,
        unlocked: progress >= item.target,
        percentage: Math.min(
          100,
          Math.round(
            (progress / item.target) * 100
          )
        ),
      };
    });

  }, [
    favoriteCount,
    visitedCount,
    trips.length,
  ]);

  const unlockedAchievements =
    achievementList.filter(
      (item) => item.unlocked
    );

  const explorerProgress = Math.round(
    (visitedCount / destinations.length) * 100
  );

  const explorerLevel =
    visitedCount >= destinations.length
      ? 'Huyền thoại'
      : visitedCount >= 5
      ? 'Nhà thám hiểm'
      : visitedCount >= 1
      ? 'Người khám phá'
      : 'Tân binh';

  // =====================================
  // 11. THEME
  // =====================================

  const toggleTheme = () => {
    setIsDarkMode((previous) => !previous);
  };

  // =====================================
  // 12. RESET APPLICATION
  // =====================================

  const resetAllData = () => {
    setFavoriteIds([]);
    setVisitedIds([]);
    setRecentIds([]);
    setTrips([]);
    setProfile({ ...defaultProfile });
    setIsDarkMode(false);

    showToast(
      'Đã khôi phục dữ liệu mặc định',
      'info'
    );
  };

  // =====================================
  // 13. CONTEXT VALUE
  // =====================================

  const value = {
    theme,
    isDarkMode,
    isReady,
    toggleTheme,

    favoriteIds,
    favorites,
    favoriteCount,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearFavorites,

    visitedIds,
    visited,
    visitedCount,
    isVisited,
    toggleVisited,

    recentIds,
    recentDestinations,
    addRecent,
    clearRecent,

    profile,
    updateProfile,
    resetProfile,

    trips,
    tripCount: trips.length,
    addTrip,
    updateTrip,
    removeTrip,

    achievements: achievementList,
    unlockedAchievements,
    achievementCount:
      unlockedAchievements.length,

    explorerProgress,
    explorerLevel,

    toast,
    showToast,
    hideToast,

    resetAllData,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      'useApp phải được sử dụng bên trong AppProvider'
    );
  }

  return context;
}

export default AppContext;
