
import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { COLORS, NETWORK_TYPES } from '../constants/theme';

export default function useDeviceState() {
  const [appState, setAppState] = useState(
    AppState.currentState || 'unknown'
  );

  const [network, setNetwork] = useState({
    isConnected: null,
    isInternetReachable: null,
    type: 'unknown',
    generation: null,
  });

  const [lastBackground, setLastBackground] = useState(null);
  const [lastForeground, setLastForeground] = useState(null);
  const [backgroundDuration, setBackgroundDuration] = useState(null);
  const [events, setEvents] = useState([]);

  const appStateRef = useRef(AppState.currentState);
  const networkRef = useRef(null);
  const backgroundRef = useRef(null);
  const eventId = useRef(0);

  useEffect(() => {
    let mounted = true;

    const addEvent = (
      title,
      description,
      icon,
      color,
      time = new Date()
    ) => {
      if (!mounted) return;

      const event = {
        id: String(++eventId.current),
        title,
        description,
        icon,
        color,
        time,
      };

      setEvents(previous =>
        [event, ...previous].slice(0, 5)
      );
    };

    addEvent(
      'Khởi động hệ thống',
      'Khoi DeviceStateApp v1.1',
      'power',
      COLORS.primary
    );

    const appSubscription = AppState.addEventListener(
      'change',
      nextState => {
        if (!mounted) return;

        const previousState = appStateRef.current;
        const now = new Date();

        if (previousState === nextState) return;

        if (nextState === 'background') {
          backgroundRef.current = now;
          setLastBackground(now);
          setBackgroundDuration(null);

          addEvent(
            'Chuyển sang Background',
            'Ứng dụng chuyển vào chế độ nền',
            'log-out',
            COLORS.amber,
            now
          );
        }

        if (
          nextState === 'active' &&
          previousState &&
          previousState !== 'active'
        ) {
          setLastForeground(now);

          if (backgroundRef.current) {
            const duration = Math.max(
              0,
              Math.floor(
                (now.getTime() -
                  backgroundRef.current.getTime()) / 1000
              )
            );

            setBackgroundDuration(duration);
            backgroundRef.current = null;
          }

          addEvent(
            'Trở lại Foreground',
            'Ứng dụng đang hoạt động',
            'log-in',
            COLORS.primary,
            now
          );
        }

        if (nextState === 'inactive') {
          addEvent(
            'Ứng dụng Inactive',
            'Ứng dụng tạm thời không hoạt động',
            'pause-circle',
            COLORS.amber,
            now
          );
        }

        appStateRef.current = nextState;
        setAppState(nextState);
      }
    );

    const unsubscribeNetwork = NetInfo.addEventListener(
      state => {
        if (!mounted) return;

        const nextNetwork = {
          isConnected: state.isConnected,
          isInternetReachable: state.isInternetReachable,
          type:
            state.isConnected === false
              ? 'none'
              : state.type,
          generation:
            state.details?.cellularGeneration || null,
        };

        const previous = networkRef.current;

        const connectionChanged =
          !previous ||
          previous.isConnected !== nextNetwork.isConnected ||
          previous.type !== nextNetwork.type ||
          previous.generation !== nextNetwork.generation;

        const internetChanged =
          previous &&
          previous.isInternetReachable !==
            nextNetwork.isInternetReachable;

        setNetwork(nextNetwork);

        const networkName =
          NETWORK_TYPES[nextNetwork.type] ||
          nextNetwork.type;

        if (connectionChanged) {
          if (nextNetwork.isConnected === true) {
            addEvent(
              'Kết nối mạng',
              `Loại kết nối: ${networkName}`,
              'wifi',
              COLORS.green
            );
          } else if (nextNetwork.isConnected === false) {
            addEvent(
              'Mất kết nối mạng',
              'Không có kết nối mạng',
              'wifi-off',
              COLORS.red
            );
          }
        } else if (
          internetChanged &&
          nextNetwork.isConnected === true
        ) {
          if (nextNetwork.isInternetReachable === false) {
            addEvent(
              'Không truy cập được Internet',
              'Thiết bị vẫn kết nối mạng',
              'alert-triangle',
              COLORS.amber
            );
          } else if (
            nextNetwork.isInternetReachable === true
          ) {
            addEvent(
              'Internet khả dụng',
              'Đã xác nhận truy cập Internet',
              'globe',
              COLORS.green
            );
          }
        }

        networkRef.current = nextNetwork;
      }
    );

    console.log('[Khoi DeviceStateApp] Listeners registered');

    // Cleanup khi Component bị unmount
    return () => {
      mounted = false;

      appSubscription.remove();
      unsubscribeNetwork();

      console.log('[Khoi DeviceStateApp] AppState listener removed');
      console.log('[Khoi DeviceStateApp] NetInfo listener removed');
      console.log('[Khoi DeviceStateApp] Cleanup completed');
    };
  }, []);

  return {
    appState,
    network,
    lastBackground,
    lastForeground,
    backgroundDuration,
    events,
  };
}
