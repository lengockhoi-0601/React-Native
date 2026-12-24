
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@khoi_clipboardapp_v1';

export async function loadData() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return {
      history: [],
      dark: false,
      sequence: 0,
    };
  }

  const data = JSON.parse(raw);

  const history = Array.isArray(data.history)
    ? data.history.filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.text === 'string' &&
          Number.isInteger(item.number) &&
          item.number > 0 &&
          !Number.isNaN(Date.parse(item.createdAt))
      ).slice(0, 6)
    : [];

  const sequence = Math.max(
    Number.isInteger(data.sequence)
      ? data.sequence
      : 0,
    ...history.map((item) => item.number),
    0
  );

  return {
    history,
    dark: data.dark === true,
    sequence,
  };
}

export async function saveData(data) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      history: data.history,
      dark: data.dark,
      sequence: data.sequence,
    })
  );
}
