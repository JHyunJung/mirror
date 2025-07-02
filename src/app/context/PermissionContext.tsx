/* eslint-disable react-native/split-platform-components */
import {useQuery} from '@tanstack/react-query';
import React, {useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {Permission, PermissionsAndroid} from 'react-native';
import Geolocation, {
  GeolocationResponse
} from '@react-native-community/geolocation';
import {CommonAPIController} from '../../api/common';
import moment from 'moment';
import {APIGetWeatherByLatLngSuccessData} from '../../api/types';

const PermissionContext = React.createContext<any>(null);

const initialPermissions = [
  PermissionsAndroid.PERMISSIONS.CAMERA,
  PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
  PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION
];

export type PermissionValue =
  | 'CAMERA'
  | 'READ_MEDIA_IMAGES'
  | 'WRITE_EXTERNAL_STORAGE'
  | 'ACCESS_FINE_LOCATION'
  | 'ACCESS_COARSE_LOCATION';

export type PermissionType =
  | 'camera'
  | 'images'
  | 'write'
  | 'fineLocation'
  | 'coarseLocation';

const permissioinMapping: Record<PermissionType, Permission> = {
  camera: PermissionsAndroid.PERMISSIONS.CAMERA,
  images: PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
  write: PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  fineLocation: PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  coarseLocation: PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION
};

const today = moment().format('YYYY-MM-DD');

const PermissionContextProvider: React.FC<{children: React.ReactNode}> = ({
  children
}) => {
  const [permission, setPermission] = useState<
    Record<PermissionType, boolean | 'denied'>
  >({
    camera: false,
    images: false,
    coarseLocation: false,
    fineLocation: false,
    write: false
  });
  const [hasCalled, setHasCalled] = useState(false);
  const [location, setLocation] = useState<
    GeolocationResponse['coords'] | null
  >(null);
  const [updateWeather, setUpdateWeather] = useState(false);

  useEffect(() => {
    if (permission.coarseLocation || permission.fineLocation) {
      Geolocation.getCurrentPosition(position => {
        if (position.coords) {
          setLocation(position.coords);
        }
      });
    }
  }, [permission.coarseLocation, permission.fineLocation]);

  const getWeatherData = async () =>
    await CommonAPIController.getWeather(
      // 37.66892418624179, Kintex
      // 126.74659378151016,  Kintex
      // 35.16893, //Bexco
      // 129.136013, //Bexco
      // 37.9074692, // gwe
      // 127.7260065, // gwe
      // 37.53887013667205, //hyundai
      // 127.12447441893507, //hyundai
      37.54447518224102,
      127.05533931628308,
      today
    );

  useLayoutEffect(() => {
    Promise.all(initialPermissions.map(item => PermissionsAndroid.check(item)))
      .then(res => {
        setPermission(() => ({
          camera: res[0],
          images: res[1],
          write: res[2],
          fineLocation: res[3],
          coarseLocation: res[4]
        }));
      })
      .catch(err => console.log(err))
      .finally(() => setHasCalled(true));
  }, []);

  const {data: weather} = useQuery({
    queryKey: ['weather', updateWeather],
    queryFn: getWeatherData
  });

  const rejectedPermission = useMemo(() => {
    if (!hasCalled) {
      return;
    }

    return Object.entries(permission).reduce(
      (acc: Permission[], [key, value]) => {
        if (!value || value === 'denied') {
          acc.push(permissioinMapping[key as PermissionType]);
        }

        return acc;
      },
      []
    );
  }, [hasCalled, permission]);

  const requestPermissions = async () => {
    return await PermissionsAndroid.requestMultiple([...rejectedPermission!]);
  };

  // console.log('permission', permission);
  // console.log('rejected', rejectedPermission);

  const {data: permissionGrant} = useQuery({
    queryKey: ['aos-permission-request'],
    queryFn: requestPermissions,
    refetchInterval: rejectedPermission?.length ? 400 : 0
  });

  useEffect(() => {
    permissionGrant &&
      Object.entries(permissionGrant).forEach(
        ([key, value]: [PermissionValue, PermissionStatus]) => {
          const isGranted = value === 'denied' ? 'denied' : true;

          if (key.includes('CAMERA')) {
            setPermission(state => ({...state, camera: isGranted}));
          }
          if (key.includes('IMAGES')) {
            setPermission(state => ({...state, images: isGranted}));
          }
          if (key.includes('WRITE_EXTERNAL_STORAGE')) {
            setPermission(state => ({...state, write: isGranted}));
          }
          if (key.includes('ACCESS_COARSE_LOCATION')) {
            setPermission(state => ({...state, coarseLocation: isGranted}));
          }
          if (key.includes('ACCESS_FINE_LOCATION')) {
            setPermission(state => ({...state, fineLocation: isGranted}));
          }
        }
      );
  }, [permissionGrant]);

  return (
    <PermissionContext.Provider
      value={{
        weather: weather?.data as APIGetWeatherByLatLngSuccessData,
        setUpdateWeather
      }}>
      {children}
    </PermissionContext.Provider>
  );
};
export {PermissionContext};
export default PermissionContextProvider;
