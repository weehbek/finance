import AsyncStorage from '@react-native-async-storage/async-storage';

// The whole app data is saved under one key as a JSON string
const STORAGE_KEY = 'FINANCE_TRACKER_DATA';

export async function loadAppData() {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.log('Load error:', error);
    return null;
  }
}

export async function saveAppData(data) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.log('Save error:', error);
  }
}
