// download.ts
import {Alert} from 'react-native';
import RNFS from 'react-native-fs';
import {NativeModules} from 'react-native';
const CURRENT_VERSION = 11;

export interface VersionInfo {
  version: string;
  apkUrl: string;
}

// Native Module
const {AppInstaller} = NativeModules;

// (1) Retrieve version info from server
async function getMirrorAppVersion(): Promise<VersionInfo | null | 'network'> {
  try {
    // For an emulator, replace localhost with 10.0.2.2 if needed
    const response = await fetch(
      'https://closet.samatti.com/api/v1/app/version?type=MIRROR&company=현대백화점천호',
      {}
    );
    const json = await response.json();

    if (json.success && json.data) {
      return {
        version: json.data.version,
        apkUrl: json.data.apkUrl
      };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Version check failed:', error);
    return 'network';
  }
}

// (2) Download & install the APK
async function handleUpdate(versionInfo: VersionInfo): Promise<void> {
  try {
    // Temporary save path
    const localPath = `${RNFS.DocumentDirectoryPath}/mirror-update.apk`;

    // Download
    const downloadOptions = {
      fromUrl: versionInfo.apkUrl,
      toFile: localPath
    };

    Alert.alert(
      '업데이트 준비 중',
      '업데이트 준비 중입니다. 잠시만 기다려주세요.\n업데이트가 완료되면 확인을 누르고 앱을 이용하세요.'
    );

    const {statusCode} = await RNFS.downloadFile(downloadOptions).promise;
    if (statusCode === 200) {
      // Download success → Use Native Module to install
      AppInstaller.installApk(localPath);
    } else {
      Alert.alert('Download failed', `Status code: ${statusCode}`);
    }
  } catch (error: any) {
    Alert.alert('Download error', error.message ?? String(error));
  }
}

// (3) Full check/update flow
export async function checkForMirrorUpdate() {
  // 1) Fetch server version
  const info = await getMirrorAppVersion();

  if (!info) {
    Alert.alert('Update check failed', 'Could not retrieve version info.');
    return;
  }

  if (info === 'network') {
    return 'network';
  }

  // 2) Compare versions
  const serverVersion = parseInt(info.version, 10);

  if (serverVersion > CURRENT_VERSION) {
    Alert.alert(
      'Update Notice',
      `A new version (${serverVersion}) is available. Download now?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Confirm',
          onPress: () => handleUpdate(info)
        }
      ]
    );
  } else {
    console.log('Notice', 'Already up-to-date.');
  }
}
