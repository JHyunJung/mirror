import {MMKV} from 'react-native-mmkv';
import SInfo from 'react-native-sensitive-info';
import {asyncStorage} from '../global';

export type DataToSave = boolean | 'fcmtoken';
export interface AsyncStorageData {
  localData: DataToSave;
  expiredAt?: string;
}
// Securely storing a value
export const secureStoreAValue = async <T>(value: T, key: string) => {
  try {
    await SInfo.setItem(key, JSON.stringify(value), {});
  } catch (err) {
    console.log('Secure store value fail', err);
  }
};

// Check if access / refresh token is expired
export const isTokenExpired = (date: string): boolean => {
  const currentDate = +new Date();
  const expiryDate = +new Date(date);

  return expiryDate < currentDate;
};

// Get item from secure storage
export const secureRetrieveAValue = async <T>(
  key: string
): Promise<T | undefined> => {
  try {
    const item = await SInfo.getItem(key, {});

    if (item) {
      return JSON.parse(item);
    }
  } catch (err) {
    console.log('Secure retrieve item' + key + 'fail', err);
  }
};

// Remove item from secure storage
export const secureRemoveAValue = async (key: string) => {
  try {
    await SInfo.deleteItem(key, {});
  } catch (err) {
    console.log('Secure remove item' + key + 'fail', err);
  }
};

// Remove all item from secure storage
// export const secureRemoveAll = async () => {
//   try {
//     await EncryptedStorage.clear()
//   } catch (err) {
//     console.log('Secure remove all items fail', err)
//   }
// }

const storage = new MMKV();

// Save data to local storage in days
export const saveDataToLocal = (
  data: DataToSave,
  key: string,
  days?: number
) => {
  const now = new Date();
  const expiredDate = new Date(+now + 3600000 * (days || 0) * 24);

  try {
    storage.set(
      key,
      JSON.stringify({
        localData: data,
        expiredAt: days ? expiredDate : undefined
      })
    );
  } catch (err) {
    console.log('saveDataToLocal - method', err);
    storage.clearAll();

    return err;
  }
};

// Check data in local storage by key
export const checkLocalData = (key: string) => {
  const local = storage.getString(key) as string;

  if (!local) {
    if (key === asyncStorage.eventScreenShow) {
      return true;
    }

    return;
  }

  if (local) {
    const {localData, expiredAt} = JSON.parse(local) as AsyncStorageData;

    if (expiredAt && isTokenExpired(expiredAt)) {
      if (key === asyncStorage.eventScreenShow) {
        return true;
      }

      return;
    }

    return localData;
  }
};

export const removeLocalData = (key: string) => storage.delete(key);
export const removeLocalDataAll = () => storage.clearAll();
