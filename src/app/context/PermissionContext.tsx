// PermissionContext.tsx
/* eslint-disable react-native/split-platform-components */
import {useQuery} from '@tanstack/react-query';
import React, {useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {Permission, PermissionsAndroid} from 'react-native';
import moment from 'moment';
import {CommonAPIController} from '../../api/common';
import {APIGetWeatherByLatLngSuccessData} from '../../api/types';
import {getMirrorAppVersion, VersionInfo} from '../../utils/download';

const PermissionContext = React.createContext<any>(null);

// 위치 권한 삭제: 카메라/이미지/쓰기만 남김
const initialPermissions = [
  PermissionsAndroid.PERMISSIONS.CAMERA,
  PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
  PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
] as const;

export type PermissionValue =
  | 'CAMERA'
  | 'READ_MEDIA_IMAGES'
  | 'WRITE_EXTERNAL_STORAGE';

export type PermissionType = 'camera' | 'images' | 'write';

const permissioinMapping: Record<PermissionType, Permission> = {
  camera: PermissionsAndroid.PERMISSIONS.CAMERA,
  images: PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
  write: PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
};

const today = moment().format('YYYY-MM-DD');

// 하드코딩 폴백 좌표 (필요 시 파트너별로 분기 가능)
const FALLBACK_LOCATION = {
  latitude: 37.54443228916348,   // 무신사
  longitude: 127.05554296662223,
};

const PermissionContextProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [permission, setPermission] = useState<Record<PermissionType, boolean | 'denied'>>({
    camera: false,
    images: false,
    write: false
  });
  const [hasCalled, setHasCalled] = useState(false);
  const [updateWeather, setUpdateWeather] = useState(false);

  // 1) 초기 권한 체크(1회)
  useLayoutEffect(() => {
    (async () => {
      try {
        const res = await Promise.all(initialPermissions.map(PermissionsAndroid.check));
        setPermission({
          camera: res[0],
          images: res[1],
          write: res[2]
        });
      } catch (e) {
        console.log(e);
      } finally {
        setHasCalled(true);
      }
    })();
  }, []);

  // 2) 거부된 권한 단발 요청
  const rejectedPermission = useMemo(() => {
    if (!hasCalled) return [];
    return Object.entries(permission).reduce((acc: Permission[], [key, value]) => {
      if (!value || value === 'denied') acc.push(permissioinMapping[key as PermissionType]);
      return acc;
    }, []);
  }, [hasCalled, permission]);

  useEffect(() => {
    if (!hasCalled) return;
    if (!rejectedPermission.length) return;

    PermissionsAndroid.requestMultiple(rejectedPermission).then(grants => {
      Object.entries(grants).forEach(([key, value]: [PermissionValue, PermissionStatus]) => {
        const isGranted = value === 'denied' ? 'denied' : true;
        if (key.includes('CAMERA')) setPermission(s => ({...s, camera: isGranted}));
        if (key.includes('IMAGES')) setPermission(s => ({...s, images: isGranted}));
        if (key.includes('WRITE_EXTERNAL_STORAGE')) setPermission(s => ({...s, write: isGranted}));
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasCalled, JSON.stringify(rejectedPermission)]);

  // 3) 버전 정보: App 쪽(AppBootstrap)에서 이미 캐시에 올려짐. 여기선 읽기만.
  const { data: versionInfo } = useQuery<VersionInfo | null | 'network'>({
    queryKey: ['mirror-version'],
    queryFn: getMirrorAppVersion,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 0, // 중복 호출 방지
  });

  // 4) 최종 좌표: 버전 API → 하드코딩
  const resolvedLat =
    (versionInfo && versionInfo !== 'network' ? versionInfo?.latitude ?? undefined : undefined) ??
    FALLBACK_LOCATION.latitude;

  const resolvedLng =
    (versionInfo && versionInfo !== 'network' ? versionInfo?.longitude ?? undefined : undefined) ??
    FALLBACK_LOCATION.longitude;

  console.log(resolvedLat, resolvedLng);

  // 5) 날씨 호출 (좌표/토글 변경 시)
  const { data: weather } = useQuery({
    queryKey: ['weather', resolvedLat, resolvedLng, today, updateWeather],
    queryFn: () => CommonAPIController.getWeather(resolvedLat, resolvedLng, today),
    enabled: !!resolvedLat && !!resolvedLng,
  });

  return (
    <PermissionContext.Provider
      value={{
        weather: weather?.data as APIGetWeatherByLatLngSuccessData,
        setUpdateWeather,
        coords: { latitude: resolvedLat, longitude: resolvedLng },
        permission,
      }}
    >
      {children}
    </PermissionContext.Provider>
  );
};

export {PermissionContext};
export default PermissionContextProvider;
