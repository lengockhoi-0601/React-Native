import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
  AppState,
  Platform,
  Linking,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles, { COLORS } from './styles';

// ========================================
// KHOI GPSAPP - EXPEDITION PRO V2
// Sinh viên: Lê Ngọc Khôi
// MSSV: CDCNTT18B16
// ========================================

const STORAGE_KEY = '@GPSApp/trips-v1';

const GPS_OPTIONS = {
  accuracy: Location.Accuracy.High,
  timeInterval: 2000,
  distanceInterval: 3,
};

// ========================================
// CÁC HÀM TIỆN ÍCH
// ========================================

function notify(title, message) {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}

function confirmAction(title, message, onConfirm) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }
  } else {
    Alert.alert(title, message, [
      {
        text: 'Hủy',
        style: 'cancel',
      },
      {
        text: 'Xác nhận',
        style: 'destructive',
        onPress: onConfirm,
      },
    ]);
  }
}

function formatDate(timestamp) {
  if (!timestamp) return '—';

  const date = new Date(timestamp);
  const pad = n => String(n).padStart(2, '0');

  return (
    `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}` +
    ` ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

function formatDuration(ms) {
  const seconds = Math.floor(Math.max(0, ms) / 1000);

  return [
    Math.floor(seconds / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ]
    .map(n => String(n).padStart(2, '0'))
    .join(':');
}

function formatDistance(meters) {
  return meters >= 1000
    ? `${(meters / 1000).toFixed(2)} km`
    : `${Math.round(meters)} m`;
}

function formatSpeed(speed) {
  if (!Number.isFinite(speed) || speed < 0) {
    return '—';
  }

  return `${(speed * 3.6).toFixed(1)} km/h`;
}

function formatCoordinates(point) {
  if (!point) return 'Không có tọa độ';

  return (
    `${point.latitude.toFixed(6)}, ` +
    `${point.longitude.toFixed(6)}`
  );
}

function getGPSQuality(accuracy) {
  if (!Number.isFinite(accuracy) || accuracy < 0) {
    return 'Chưa rõ';
  }

  if (accuracy <= 10) return 'Tốt';
  if (accuracy <= 30) return 'Trung bình';

  return 'Yếu';
}

// Công thức Haversine
function calculateDistance(a, b) {
  const rad = n => (n * Math.PI) / 180;

  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
    Math.cos(rad(b.latitude)) *
    Math.sin(dLon / 2) ** 2;

  return (
    6371000 *
    2 *
    Math.asin(
      Math.sqrt(Math.min(1, Math.max(0, h)))
    )
  );
}

function toPoint(location) {
  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
    accuracy: location.coords.accuracy,
    speed: location.coords.speed,
    timestamp: location.timestamp,
  };
}

function isPoint(point) {
  return (
    point &&
    Number.isFinite(point.latitude) &&
    Number.isFinite(point.longitude) &&
    Math.abs(point.latitude) <= 90 &&
    Math.abs(point.longitude) <= 180
  );
}

function isTrip(item) {
  return (
    item &&
    typeof item.id === 'string' &&
    Number.isFinite(item.startedAt) &&
    Number.isFinite(item.endedAt) &&
    Number.isFinite(item.distance) &&
    item.distance >= 0 &&
    Array.isArray(item.points) &&
    item.points.every(isPoint)
  );
}

// ========================================
// COMPONENT NÚT BẤM
// ========================================

function ActionButton({
  title,
  icon,
  onPress,
  secondary,
  danger,
  disabled,
}) {
  const color = danger
    ? COLORS.red
    : secondary
      ? COLORS.forest
      : COLORS.white;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[
        styles.button,
        secondary && styles.secondaryButton,
        danger && styles.dangerButton,
        disabled && styles.disabled,
      ]}
    >
      <Ionicons
        name={icon}
        size={21}
        color={color}
      />

      <Text style={[styles.buttonText, { color }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

// ========================================
// COMPONENT HEADER
// ========================================

function Header({ permission, location }) {
  const denied = permission === 'denied';

  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Ionicons
            name="compass-outline"
            size={28}
            color={COLORS.cream}
          />
        </View>

        <View style={{ flexShrink: 1 }}>
          <Text style={styles.brandName}>
            EXPEDITION
          </Text>

          <Text style={styles.brandSubtitle}>
            KHOI GPSAPP
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.gpsBadge,
          denied && styles.gpsDenied,
        ]}
      >
        <View
          style={[
            styles.gpsDot,
            {
              backgroundColor: denied
                ? COLORS.red
                : location
                  ? COLORS.moss
                  : COLORS.orange,
            },
          ]}
        />

        <Text
          style={[
            styles.gpsText,
            denied && { color: COLORS.red },
          ]}
        >
          {denied
            ? 'GPS OFF'
            : location
              ? 'GPS ON'
              : 'CHỜ GPS'}
        </Text>
      </View>
    </View>
  );
}

// ========================================
// HỌA TIẾT ĐỊA HÌNH
// ========================================

function Topography() {
  return (
    <View
      pointerEvents="none"
      style={styles.topography}
    >
      {[0, 1, 2, 3, 4, 5].map(index => (
        <View
          key={index}
          style={[
            styles.contour,
            {
              width: 140 - index * 19,
              height: 120 - index * 16,
              borderRadius: 35 - index * 3,
              transform: [
                {
                  rotate: `${-22 + index * 5}deg`,
                },
              ],
            },
          ]}
        />
      ))}

      <View style={styles.compass}>
        <Ionicons
          name="navigate"
          size={24}
          color={COLORS.lime}
        />
      </View>
    </View>
  );
}

// ========================================
// COMPONENT THÔNG SỐ
// ========================================

function Metric({ icon, label, value, dark }) {
  return (
    <View
      style={[
        styles.metric,
        dark && styles.metricDark,
      ]}
    >
      <View style={styles.metricHeader}>
        {!!icon && (
          <Ionicons
            name={icon}
            size={15}
            color={
              dark ? COLORS.lime : COLORS.forest
            }
          />
        )}

        <Text
          style={[
            styles.label,
            dark && styles.labelDark,
          ]}
        >
          {label}
        </Text>
      </View>

      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        style={[
          styles.metricValue,
          dark && { color: COLORS.cream },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

// ========================================
// COMPONENT HÀNH TRÌNH
// ========================================

function JourneyCard({
  distance,
  elapsed,
  count,
  status,
  speed,
  accuracy,
  completed = false,
}) {
  return (
    <View style={styles.journeyCard}>
      <View style={styles.rowBetween}>
        <Text style={styles.heroLabel}>
          QUÃNG ĐƯỜNG
        </Text>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            {status}
          </Text>
        </View>
      </View>

      <View style={styles.distanceArea}>
        <Topography />

        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={styles.distance}
        >
          {formatDistance(distance)}
        </Text>
      </View>

      <View style={styles.heroDivider} />

      <View style={styles.row}>
        <Metric
          dark
          icon="timer-outline"
          label="THỜI GIAN"
          value={formatDuration(elapsed)}
        />

        <Metric
          dark
          icon="location-outline"
          label="ĐIỂM GPS"
          value={String(count)}
        />
      </View>

      {!completed && (
        <View style={styles.row}>
          <Metric
            dark
            icon="speedometer-outline"
            label="TỐC ĐỘ"
            value={formatSpeed(speed)}
          />

          <Metric
            dark
            icon="pulse-outline"
            label="TÍN HIỆU GPS"
            value={getGPSQuality(accuracy)}
          />
        </View>
      )}
    </View>
  );
}

// ========================================
// COMPONENT TỌA ĐỘ HIỆN TẠI
// ========================================

function LocationCard({
  location,
  onRefresh,
  disabled,
}) {
  const quality = getGPSQuality(
    location?.accuracy
  );

  const qualityColor =
    quality === 'Tốt'
      ? COLORS.moss
      : quality === 'Trung bình'
        ? COLORS.orange
        : quality === 'Yếu'
          ? COLORS.red
          : COLORS.muted;

  return (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <View style={styles.brand}>
          <View style={styles.iconBox}>
            <Ionicons
              name="locate-outline"
              size={23}
              color={COLORS.forest}
            />
          </View>

          <View style={{ flexShrink: 1 }}>
            <Text style={styles.cardTitle}>
              Tọa độ hiện tại
            </Text>

            <Text style={styles.caption}>
              {location
                ? 'Định vị gần nhất'
                : 'Đang chờ dữ liệu GPS'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          disabled={disabled}
          onPress={onRefresh}
          style={[
            styles.iconBox,
            disabled && styles.disabled,
          ]}
        >
          <Ionicons
            name="refresh-outline"
            size={21}
            color={COLORS.forest}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <Metric
          label="VĨ ĐỘ"
          value={
            location
              ? location.latitude.toFixed(6)
              : '—'
          }
        />

        <Metric
          label="KINH ĐỘ"
          value={
            location
              ? location.longitude.toFixed(6)
              : '—'
          }
        />
      </View>

      <View style={styles.divider} />

      <View style={styles.rowBetween}>
        <Text style={styles.description}>
          Độ chính xác
        </Text>

        <Text style={styles.dataText}>
          {Number.isFinite(location?.accuracy)
            ? `± ${location.accuracy.toFixed(1)} m`
            : '—'}
        </Text>
      </View>

      <View style={styles.rowBetween}>
        <Text style={styles.description}>
          Chất lượng GPS
        </Text>

        <Text
          style={[
            styles.dataText,
            { color: qualityColor },
          ]}
        >
          {quality}
        </Text>
      </View>

      <View style={styles.rowBetween}>
        <Text style={styles.description}>
          Ghi nhận lúc
        </Text>

        <Text style={styles.dataText}>
          {formatDate(location?.timestamp)}
        </Text>
      </View>
    </View>
  );
}

// ========================================
// COMPONENT LỊCH SỬ
// ========================================

function HistoryCard({
  item,
  onCopy,
  onDetail,
  onDelete,
  disabled,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <TouchableOpacity
          onPress={onDetail}
          style={[styles.brand, { flex: 1 }]}
        >
          <View style={styles.iconBox}>
            <Ionicons
              name="trail-sign-outline"
              size={23}
              color={COLORS.forest}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>
              {item.name || 'Hành trình GPS'}
            </Text>

            <Text style={styles.caption}>
              {formatDate(item.startedAt)}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onDelete}
          disabled={disabled}
          style={styles.deleteIcon}
        >
          <Ionicons
            name="trash-outline"
            size={19}
            color={COLORS.red}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <Metric
          icon="navigate-outline"
          label="QUÃNG ĐƯỜNG"
          value={formatDistance(item.distance)}
        />

        <Metric
          icon="time-outline"
          label="THỜI GIAN"
          value={formatDuration(
            item.endedAt - item.startedAt
          )}
        />
      </View>

      <View style={styles.rowBetween}>
        <Text style={styles.caption}>
          {item.points.length} điểm GPS
        </Text>

        <Text style={styles.savedText}>
          Đã lưu
        </Text>
      </View>

      <View style={styles.historyActions}>
        <TouchableOpacity
          style={styles.smallButton}
          onPress={onDetail}
        >
          <Ionicons
            name="information-circle-outline"
            size={19}
            color={COLORS.forest}
          />

          <Text style={styles.smallButtonText}>
            Chi tiết
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.smallButton}
          onPress={onCopy}
        >
          <Ionicons
            name="copy-outline"
            size={18}
            color={COLORS.forest}
          />

          <Text style={styles.smallButtonText}>
            Sao chép
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ========================================
// COMPONENT APP CHÍNH
// ========================================

export default function App() {
  const [tab, setTab] = useState('track');
  const [permission, setPermission] =
    useState('unknown');

  const [location, setLocation] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [tripName, setTripName] = useState('');
  const [activeName, setActiveName] = useState('');
  const [distance, setDistance] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState('Sẵn sàng');
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [warning, setWarning] = useState('');
  const [storageError, setStorageError] =
    useState('');

  const watcher = useRef(null);
  const trip = useRef(null);
  const previousPoint = useRef(null);
  const historyRef = useRef([]);
  const mounted = useRef(false);
  const working = useRef(false);
  const readingHistory = useRef(false);
  const generation = useRef(0);

  const currentAppState = useRef(
    AppState.currentState || 'active'
  );

  // ========================================
  // XIN QUYỀN TRUY CẬP VỊ TRÍ
  // ========================================

  const requestPermission = useCallback(
    async (prompt = true) => {
      let result =
        await Location.getForegroundPermissionsAsync();

      if (
        !result.granted &&
        prompt &&
        result.canAskAgain !== false
      ) {
        result =
          await Location.requestForegroundPermissionsAsync();
      }

      if (mounted.current) {
        setPermission(
          result.granted ? 'granted' : 'denied'
        );

        if (!result.granted) {
          setLocation(null);
        }
      }

      return result.granted;
    },
    []
  );

  // ========================================
  // LẤY VỊ TRÍ HIỆN TẠI
  // ========================================

  const getLocation = useCallback(
    async (prompt = true) => {
      if (working.current || trip.current) return;

      working.current = true;
      setBusy(true);
      setWarning('');

      try {
        const granted =
          await requestPermission(prompt);

        if (!granted) {
          setWarning(
            'Bạn chưa cấp quyền truy cập vị trí.'
          );
          return;
        }

        const result =
          await Location.getCurrentPositionAsync(
            GPS_OPTIONS
          );

        const point = toPoint(result);

        if (mounted.current && isPoint(point)) {
          setLocation(point);
        }
      } catch {
        if (mounted.current) {
          setWarning(
            'Không lấy được vị trí. Hãy bật GPS và thử lại.'
          );
        }
      } finally {
        working.current = false;

        if (mounted.current) {
          setBusy(false);
        }
      }
    },
    [requestPermission]
  );

  // ========================================
  // ĐỌC LỊCH SỬ TỪ ASYNCSTORAGE
  // ========================================

  const loadHistory = useCallback(async () => {
    if (readingHistory.current) return;

    readingHistory.current = true;
    setStorageError('');

    try {
      const raw =
        await AsyncStorage.getItem(STORAGE_KEY);

      const data = raw ? JSON.parse(raw) : [];

      if (
        !Array.isArray(data) ||
        !data.every(isTrip)
      ) {
        throw new Error('Invalid history');
      }

      if (mounted.current) {
        historyRef.current = data;
        setHistory(data);
        setLoaded(true);
      }
    } catch {
      if (mounted.current) {
        setLoaded(false);

        setStorageError(
          'Không đọc được lịch sử. Hãy thử lại.'
        );
      }
    } finally {
      readingHistory.current = false;
    }
  }, []);

  // ========================================
  // DỪNG THEO DÕI GPS
  // ========================================

  const stopWatching = useCallback(() => {
    generation.current += 1;

    watcher.current?.remove();

    watcher.current = null;
    previousPoint.current = null;
  }, []);

  // ========================================
  // THEO DÕI SỰ THAY ĐỔI VỊ TRÍ
  // ========================================

  const startWatching = useCallback(async () => {
    stopWatching();

    if (
      !trip.current ||
      trip.current.endedAt ||
      currentAppState.current !== 'active'
    ) {
      return;
    }

    const token = generation.current;

    setStatus('Kết nối GPS');

    try {
      const granted =
        await requestPermission(false);

      if (
        !mounted.current ||
        token !== generation.current
      ) {
        return;
      }

      if (!granted) {
        setStatus('Mất GPS');
        setWarning('Quyền GPS chưa được cấp.');
        return;
      }

      const subscription =
        await Location.watchPositionAsync(
          GPS_OPTIONS,

          result => {
            if (
              !mounted.current ||
              token !== generation.current ||
              currentAppState.current !== 'active' ||
              !trip.current ||
              trip.current.endedAt
            ) {
              return;
            }

            const point = toPoint(result);

            if (!isPoint(point)) return;

            setLocation(point);
            setStatus('Đang ghi');
            setWarning('');

            // Lọc mẫu có sai số GPS lớn
            if (
              Number.isFinite(point.accuracy) &&
              point.accuracy > 100
            ) {
              return;
            }

            if (previousPoint.current) {
              if (
                point.timestamp <=
                previousPoint.current.timestamp
              ) {
                return;
              }

              const delta = calculateDistance(
                previousPoint.current,
                point
              );

              if (delta < 3) return;

              trip.current.distance += delta;
            }

            trip.current.points.push(point);
            previousPoint.current = point;

            setDistance(trip.current.distance);
            setCount(trip.current.points.length);
          },

          () => {
            if (
              mounted.current &&
              token === generation.current
            ) {
              setStatus('Mất GPS');
              setWarning('GPS đang gặp sự cố.');
            }
          }
        );

      if (
        !mounted.current ||
        token !== generation.current ||
        !trip.current ||
        currentAppState.current !== 'active'
      ) {
        subscription.remove();
      } else {
        watcher.current = subscription;
      }
    } catch {
      if (
        mounted.current &&
        token === generation.current
      ) {
        setStatus('Mất GPS');

        setWarning(
          'Không thể theo dõi GPS.'
        );
      }
    }
  }, [requestPermission, stopWatching]);

  // ========================================
  // BẮT ĐẦU HÀNH TRÌNH
  // ========================================

  async function startTrip() {
    if (
      working.current ||
      trip.current ||
      !loaded
    ) {
      return;
    }

    working.current = true;
    setBusy(true);
    setWarning('');

    try {
      const granted = await requestPermission();

      if (!granted) {
        notify(
          'Thiếu quyền vị trí',
          'Hãy cấp quyền GPS trước khi bắt đầu.'
        );

        return;
      }

      if (!mounted.current) return;

      const now = Date.now();

      const name =
        tripName.trim() || 'Hành trình GPS';

      trip.current = {
        id: String(now),
        name,
        startedAt: now,
        distance: 0,
        points: [],
      };

      setActiveName(name);
      setDistance(0);
      setElapsed(0);
      setCount(0);
      setTracking(true);

      if (currentAppState.current === 'active') {
        await startWatching();
      } else {
        setStatus('Tạm dừng GPS');
      }
    } catch {
      if (mounted.current) {
        setWarning(
          'Không thể bắt đầu hành trình.'
        );
      }
    } finally {
      working.current = false;

      if (mounted.current) {
        setBusy(false);
      }
    }
  }

  // ========================================
  // KẾT NỐI LẠI GPS
  // ========================================

  async function retryGPS() {
    if (
      working.current ||
      !trip.current ||
      trip.current.endedAt
    ) {
      return;
    }

    working.current = true;
    setBusy(true);
    setWarning('');

    try {
      if (await requestPermission()) {
        await startWatching();
      } else {
        setWarning(
          'Bạn cần cấp quyền vị trí.'
        );
      }
    } catch {
      setWarning('Không thể kết nối GPS.');
    } finally {
      working.current = false;

      if (mounted.current) {
        setBusy(false);
      }
    }
  }

  // ========================================
  // LƯU HÀNH TRÌNH
  // ========================================

  async function saveTrip() {
    if (!trip.current || working.current) {
      return;
    }

    working.current = true;

    setBusy(true);
    stopWatching();

    trip.current.endedAt =
      trip.current.endedAt || Date.now();

    const finished = {
      ...trip.current,
      points: [...trip.current.points],
    };

    const updatedHistory = [
      finished,
      ...historyRef.current,
    ];

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedHistory)
      );

      historyRef.current = updatedHistory;
      trip.current = null;

      if (mounted.current) {
        setHistory(updatedHistory);
        setTracking(false);
        setDistance(0);
        setElapsed(0);
        setCount(0);
        setTripName('');
        setActiveName('');
        setStatus('Sẵn sàng');
        setWarning('');
        setStorageError('');
        setSelected(null);
        setTab('history');

        notify(
          'Hoàn thành hành trình',
          `${finished.name}\nQuãng đường: ${formatDistance(
            finished.distance
          )}`
        );
      }
    } catch {
      if (mounted.current) {
        setStatus('Chưa lưu');

        setWarning(
          'Lưu hành trình thất bại. Hãy thử lưu lại.'
        );
      }
    } finally {
      working.current = false;

      if (mounted.current) {
        setBusy(false);
      }
    }
  }

  // Xác nhận kết thúc hành trình
  function finishTrip() {
    if (!trip.current || working.current) {
      return;
    }

    if (trip.current.endedAt) {
      saveTrip();
      return;
    }

    confirmAction(
      'Kết thúc hành trình?',
      'Bạn có muốn dừng theo dõi GPS và lưu hành trình này không?',
      saveTrip
    );
  }

  // ========================================
  // XÓA HÀNH TRÌNH
  // ========================================

  async function removeTrip(id) {
    if (working.current || !loaded) return;

    working.current = true;
    setBusy(true);

    try {
      const updated = historyRef.current.filter(
        item => item.id !== id
      );

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      historyRef.current = updated;

      if (mounted.current) {
        setHistory(updated);

        setSelected(current =>
          current?.id === id ? null : current
        );

        notify(
          'Đã xóa',
          'Hành trình đã được xóa khỏi lịch sử.'
        );
      }
    } catch {
      notify(
        'Không thể xóa',
        'Đã xảy ra lỗi khi cập nhật lịch sử.'
      );
    } finally {
      working.current = false;

      if (mounted.current) {
        setBusy(false);
      }
    }
  }

  function deleteTrip(item) {
    if (working.current) return;

    confirmAction(
      'Xóa hành trình?',
      `Bạn có muốn xóa "${
        item.name || 'Hành trình GPS'
      }"? Thao tác này không thể hoàn tác.`,
      () => removeTrip(item.id)
    );
  }

  // ========================================
  // API CLIPBOARD
  // ========================================

  async function copyTrip(item) {
    const content = [
      'EXPEDITION - KHOI GPSAPP',
      '',
      `Hành trình: ${item.name || 'Hành trình GPS'}`,
      `Bắt đầu: ${formatDate(item.startedAt)}`,
      `Kết thúc: ${formatDate(item.endedAt)}`,
      `Quãng đường: ${formatDistance(item.distance)}`,
      `Thời gian: ${formatDuration(
        item.endedAt - item.startedAt
      )}`,
      `Số điểm GPS: ${item.points.length}`,
      '',
      'Lê Ngọc Khôi - CDCNTT18B16',
    ].join('\n');

    try {
      const copied =
        await Clipboard.setStringAsync(content);

      if (copied === false) {
        throw new Error('Clipboard failed');
      }

      notify(
        'Đã sao chép',
        'Thông tin hành trình đã được sao chép.'
      );
    } catch {
      notify(
        'Thông báo',
        'Không thể sao chép thông tin.'
      );
    }
  }

  // ========================================
  // MỞ CÀI ĐẶT GPS
  // ========================================

  async function openSettings() {
    if (Platform.OS === 'web') {
      notify(
        'Cấp quyền vị trí',
        'Hãy cho phép vị trí trong cài đặt trình duyệt.'
      );
    } else {
      try {
        await Linking.openSettings();
      } catch {
        notify(
          'Cài đặt',
          'Hãy mở cài đặt vị trí trên thiết bị.'
        );
      }
    }
  }

  // ========================================
  // API APPSTATE
  // ========================================

  useEffect(() => {
    mounted.current = true;

    loadHistory();
    getLocation();

    const subscription =
      AppState.addEventListener('change', next => {
        currentAppState.current = next;

        if (next !== 'active') {
          stopWatching();

          if (
            trip.current &&
            !trip.current.endedAt
          ) {
            setStatus('Tạm dừng GPS');
          }
        } else if (
          trip.current &&
          !trip.current.endedAt
        ) {
          startWatching();
        } else if (!trip.current) {
          getLocation(false);
        }
      });

    return () => {
      mounted.current = false;
      stopWatching();
      subscription.remove();
    };
  }, [
    loadHistory,
    getLocation,
    startWatching,
    stopWatching,
  ]);

  // ========================================
  // ĐỒNG HỒ HÀNH TRÌNH
  // ========================================

  useEffect(() => {
    if (!tracking) return;

    const update = () => {
      if (trip.current) {
        setElapsed(
          (trip.current.endedAt || Date.now()) -
          trip.current.startedAt
        );
      }
    };

    update();

    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, [tracking]);

  // ========================================
  // GIAO DIỆN CHÍNH
  // ========================================

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <View style={styles.shell}>
        <Header
          permission={permission}
          location={location}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          {tab === 'track' ? (
            <>
              <View style={styles.titleGroup}>
                <Text style={styles.title}>
                  Hành trình của tôi
                </Text>

                <Text style={styles.description}>
                  Theo dõi từng bước chân.
                </Text>
              </View>

              {tracking && (
                <View style={styles.activeJourney}>
                  <Ionicons
                    name="trail-sign-outline"
                    size={20}
                    color={COLORS.forest}
                  />

                  <Text style={styles.activeName}>
                    {activeName}
                  </Text>
                </View>
              )}

              <JourneyCard
                distance={distance}
                elapsed={elapsed}
                count={count}
                status={status}
                speed={
                  status === 'Đang ghi'
                    ? location?.speed
                    : null
                }
                accuracy={location?.accuracy}
              />

              <LocationCard
                location={location}
                onRefresh={() => getLocation()}
                disabled={busy || tracking}
              />

              {!!warning && (
                <View style={styles.warning}>
                  <Ionicons
                    name="warning-outline"
                    size={23}
                    color={COLORS.red}
                  />

                  <Text style={styles.warningText}>
                    {warning}
                  </Text>
                </View>
              )}

              {!!storageError && (
                <View style={styles.warning}>
                  <Text style={styles.warningText}>
                    {storageError}
                  </Text>
                </View>
              )}

              {!loaded && (
                <ActionButton
                  secondary
                  title="Tải lại lịch sử"
                  icon="reload-outline"
                  onPress={loadHistory}
                />
              )}

              {permission === 'denied' && (
                <>
                  {!tracking && (
                    <ActionButton
                      secondary
                      title="Cấp quyền vị trí"
                      icon="location-outline"
                      disabled={busy}
                      onPress={() => getLocation()}
                    />
                  )}

                  <ActionButton
                    secondary
                    title="Mở cài đặt GPS"
                    icon="settings-outline"
                    onPress={openSettings}
                  />
                </>
              )}

              {!tracking ? (
                <>
                  <View style={styles.card}>
                    <Text style={styles.cardTitle}>
                      Hành trình mới
                    </Text>

                    <Text style={styles.caption}>
                      Đặt tên để dễ tìm lại chuyến đi.
                    </Text>

                    <View style={styles.inputWrapper}>
                      <Ionicons
                        name="pencil-outline"
                        size={20}
                        color={COLORS.muted}
                      />

                      <TextInput
                        value={tripName}
                        onChangeText={setTripName}
                        placeholder="Ví dụ: Đi dạo biển Nha Trang"
                        placeholderTextColor={COLORS.muted}
                        maxLength={60}
                        editable={!busy}
                        style={styles.input}
                      />
                    </View>
                  </View>

                  <ActionButton
                    title={
                      busy
                        ? 'Đang xử lý...'
                        : 'Bắt đầu hành trình'
                    }
                    icon="play"
                    disabled={busy || !loaded}
                    onPress={startTrip}
                  />
                </>
              ) : (
                <>
                  {status === 'Mất GPS' && (
                    <ActionButton
                      secondary
                      title="Kết nối lại GPS"
                      icon="refresh-outline"
                      disabled={busy}
                      onPress={retryGPS}
                    />
                  )}

                  <ActionButton
                    danger
                    title={
                      status === 'Chưa lưu'
                        ? 'Thử lưu lại hành trình'
                        : 'Kết thúc hành trình'
                    }
                    icon="stop-circle-outline"
                    disabled={busy}
                    onPress={finishTrip}
                  />
                </>
              )}

              <View style={styles.note}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={18}
                  color={COLORS.muted}
                />

                <Text style={styles.noteText}>
                  GPS chỉ theo dõi khi ứng dụng
                  hoạt động. Lịch sử được lưu
                  trực tiếp trên thiết bị.
                </Text>
              </View>
            </>
          ) : selected ? (
            <>
              <TouchableOpacity
                onPress={() => setSelected(null)}
                style={styles.brand}
              >
                <Ionicons
                  name="arrow-back"
                  size={22}
                  color={COLORS.forest}
                />

                <Text style={styles.dataText}>
                  Về lịch sử
                </Text>
              </TouchableOpacity>

              <View style={styles.titleGroup}>
                <Text style={styles.title}>
                  {selected.name || 'Hành trình GPS'}
                </Text>

                <Text style={styles.description}>
                  Chi tiết hành trình đã hoàn thành.
                </Text>
              </View>

              <JourneyCard
                completed
                distance={selected.distance}
                elapsed={
                  selected.endedAt - selected.startedAt
                }
                count={selected.points.length}
                status="Đã lưu"
              />

              <View style={styles.card}>
                <Text style={styles.cardTitle}>
                  Thông tin hành trình
                </Text>

                <Text style={styles.caption}>
                  THỜI GIAN BẮT ĐẦU
                </Text>

                <Text style={styles.dataText}>
                  {formatDate(selected.startedAt)}
                </Text>

                <View style={styles.divider} />

                <Text style={styles.caption}>
                  THỜI GIAN KẾT THÚC
                </Text>

                <Text style={styles.dataText}>
                  {formatDate(selected.endedAt)}
                </Text>

                <View style={styles.divider} />

                <Text style={styles.caption}>
                  TỌA ĐỘ KHỞI HÀNH
                </Text>

                <Text style={styles.dataText}>
                  {formatCoordinates(
                    selected.points[0]
                  )}
                </Text>

                <Text style={styles.caption}>
                  TỌA ĐỘ KẾT THÚC
                </Text>

                <Text style={styles.dataText}>
                  {formatCoordinates(
                    selected.points[
                      selected.points.length - 1
                    ]
                  )}
                </Text>
              </View>

              <ActionButton
                title="Sao chép để chia sẻ"
                icon="copy-outline"
                onPress={() => copyTrip(selected)}
              />

              <ActionButton
                danger
                title="Xóa hành trình"
                icon="trash-outline"
                disabled={busy}
                onPress={() => deleteTrip(selected)}
              />
            </>
          ) : (
            <>
              <View style={styles.titleGroup}>
                <Text style={styles.title}>
                  Nhật ký hành trình
                </Text>

                <Text style={styles.description}>
                  {history.length} hành trình đã ghi lại.
                </Text>
              </View>

              {!!storageError && (
                <View style={styles.warning}>
                  <Text style={styles.warningText}>
                    {storageError}
                  </Text>
                </View>
              )}

              {!loaded ? (
                <ActionButton
                  secondary
                  title="Tải lại lịch sử"
                  icon="reload-outline"
                  onPress={loadHistory}
                />
              ) : history.length === 0 ? (
                <View style={styles.emptyCard}>
                  <View style={styles.emptyIcon}>
                    <Ionicons
                      name="map-outline"
                      size={48}
                      color={COLORS.forest}
                    />
                  </View>

                  <Text style={styles.cardTitle}>
                    Chưa có hành trình
                  </Text>

                  <Text
                    style={[
                      styles.description,
                      { textAlign: 'center' },
                    ]}
                  >
                    Hành trình đầu tiên của bạn
                    sẽ được lưu tại đây.
                  </Text>

                  <ActionButton
                    title="Bắt đầu khám phá"
                    icon="compass-outline"
                    onPress={() => setTab('track')}
                  />
                </View>
              ) : (
                <>
                  <View style={styles.summary}>
                    <Metric
                      icon="trail-sign-outline"
                      label="HÀNH TRÌNH"
                      value={String(history.length)}
                    />

                    <Metric
                      icon="navigate-outline"
                      label="TỔNG QUÃNG ĐƯỜNG"
                      value={formatDistance(
                        history.reduce(
                          (sum, item) =>
                            sum + item.distance,
                          0
                        )
                      )}
                    />
                  </View>

                  {history.map(item => (
                    <HistoryCard
                      key={item.id}
                      item={item}
                      disabled={busy}
                      onCopy={() => copyTrip(item)}
                      onDetail={() => setSelected(item)}
                      onDelete={() => deleteTrip(item)}
                    />
                  ))}
                </>
              )}
            </>
          )}

          <Text style={styles.credit}>
            LÊ NGỌC KHÔI · CDCNTT18B16
          </Text>
        </ScrollView>

        {/* THANH ĐIỀU HƯỚNG */}

        <View style={styles.navigation}>
          <TouchableOpacity
            onPress={() => {
              setTab('track');
              setSelected(null);
            }}
            style={[
              styles.navItem,
              tab === 'track' && styles.navActive,
            ]}
          >
            <Ionicons
              name="compass-outline"
              size={25}
              color={
                tab === 'track'
                  ? COLORS.forest
                  : COLORS.muted
              }
            />

            <Text
              style={[
                styles.navText,
                tab === 'track' && styles.navTextActive,
              ]}
            >
              Theo dõi
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setTab('history');
              setSelected(null);
            }}
            style={[
              styles.navItem,
              tab === 'history' && styles.navActive,
            ]}
          >
            <Ionicons
              name="journal-outline"
              size={24}
              color={
                tab === 'history'
                  ? COLORS.forest
                  : COLORS.muted
              }
            />

            <Text
              style={[
                styles.navText,
                tab === 'history' && styles.navTextActive,
              ]}
            >
              Lịch sử
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}