// download.ts
import {Alert, NativeModules} from 'react-native';
import RNFS from 'react-native-fs';

export const CURRENT_VERSION = 14;

export interface VersionInfo {
  version: string;
  apkUrl: string;
  latitude?: number | null;   // ← 옵션으로 변경
  longitude?: number | null;  // ← 옵션으로 변경
}

const {AppInstaller} = NativeModules;

// (1) Retrieve version info from server
export async function getMirrorAppVersion(): Promise<VersionInfo | null | 'network'> {
  try {
    const response = await fetch(
      'https://closet.samatti.com/api/v1/app/version?type=MIRROR&company=musinsa'
    );
    const json = await response.json();
    console.log('Version check result:', json);

    if (json?.success && json?.data) {
      return {
        version: json.data.version,
        apkUrl: json.data.apkUrl,
        latitude: json.data.latitude ?? null,
        longitude: json.data.longitude ?? null,
      };
    }
    return null;
  } catch (error) {
    console.error('Version check failed:', error);
    return 'network';
  }
}

// (2) Download & install the APK
async function handleUpdate(versionInfo: VersionInfo): Promise<void> {
  try {
    const localPath = `${RNFS.DocumentDirectoryPath}/mirror-update.apk`;
    const downloadOptions = { fromUrl: versionInfo.apkUrl, toFile: localPath };

    Alert.alert(
      '업데이트 준비 중',
      '업데이트 준비 중입니다. 잠시만 기다려주세요.\n업데이트가 완료되면 확인을 누르고 앱을 이용하세요.'
    );

    const {statusCode} = await RNFS.downloadFile(downloadOptions).promise;
    if (statusCode === 200) {
      AppInstaller.installApk(localPath);
    } else {
      Alert.alert('Download failed', `Status code: ${statusCode}`);
    }
  } catch (error: any) {
    Alert.alert('Download error', error?.message ?? String(error));
  }
}

// (3) Full check/update flow
export async function checkForMirrorUpdate() {
  const info = await getMirrorAppVersion();
  if (!info || info === 'network') return info ?? undefined;

  const serverVersion = parseInt(info.version, 10);
  if (serverVersion > CURRENT_VERSION) {
    Alert.alert(
      'Update Notice',
      `A new version (${serverVersion}) is available. Download now?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Confirm', onPress: () => handleUpdate(info)}
      ]
    );
  } else {
    console.log('Notice', 'Already up-to-date.');
  }
}
