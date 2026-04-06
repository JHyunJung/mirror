


import React, {useContext, useEffect, useMemo, useRef, useState} from 'react';
import {ActivityIndicator, Image, Text, View, Platform} from 'react-native';
import styles from './styles';
import TextComponent from './components/TextComponent';
import {AppContext} from '../../app/context/AppContext';
import {
  AIScanResult,
  AppContextType,
  GenderKey,
  GenericRouteType,
  TaskStatusDataObj
} from '../../types';
import {ScenceKey, SCREEN_RATIO} from '../../global';
import {RouteProp, useIsFocused} from '@react-navigation/native';
import {ItemAPIController} from '../../api/item';
import {Camera, CameraType} from 'react-native-camera-kit';
import RNPhotoManipulator, {FlipMode} from 'react-native-photo-manipulator';
import FastImage from 'react-native-fast-image';
import GIFS from '../../../assets/gif';
import ImageEditor from '@react-native-community/image-editor';

interface ParamsObject {
  age: number;
  gender: GenderKey;
}

type ParamListBase = {
  [x: string]: ParamsObject;
};

interface Props {
  route: RouteProp<ParamListBase, string>;
  navigation: GenericRouteType['navigation'];
}

const HomeCamera: React.FC<Props> = ({navigation, route}) => {
  const {trans, setBackDrop} = useContext<AppContextType>(AppContext);
  const cameraRef = useRef<Camera>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  // [수정 1] timeLeft의 초기값을 5로 변경 (딜레이 2초 + 카운트 3초 = 총 5초)
  const [timeLeft, setTimeLeft] = useState(5);
  const isFocused = useIsFocused();
  const [scanStatus, setScanStatus] = useState<
    TaskStatusDataObj['status'] | undefined
  >();
  const isEmulator =
    Platform.OS === 'android' &&
    Platform.constants.Release?.includes('Android SDK built for');

  // [수정 2] 타이머 로직을 isFocused 기반의 안정적인 구조로 변경
  useEffect(() => {
    // 화면이 포커스될 때만 타이머를 실행합니다.
    if (isFocused) {
      // (1) 카운트다운 시작 값을 5로 설정
      setTimeLeft(5);

      const countdown = setInterval(() => {
        setTimeLeft(state => {
          // (2) state가 1 이하로 내려가면 (즉, 1초 -> 0초가 될 때)
          if (state <= 1) {
            clearInterval(countdown);
            setBackDrop(true);
            handleCapture(); // 캡처 실행
            return 0; // 0으로 스톱
          }
          // (3) 그 외에는 1초 감소
          return state - 1;
        });
      }, 1000);

      // 화면을 벗어나거나 컴포넌트가 unmount될 때 타이머를 정리합니다.
      return () => {
        clearInterval(countdown);
        setBackDrop(false);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]); // [수정 3] 의존성 배열에서 timeLeft를 제거하고 isFocused만 남김

  // Handle Capture image from front Camera
  const handleCapture = async () => {
    const {uri} = await cameraRef.current.capture();

    const cropped = await ImageEditor.cropImage(uri, {
      offset: {
        x: 561,
        y: 51
      },
      size: {
        height: 978,
        width: 799
      },
      format: 'jpeg',
      resizeMode: 'cover'
    });

    const flipped = await RNPhotoManipulator.flipImage(
      cropped.uri,
      FlipMode.Horizontal
    );

    setPhoto(flipped);
  };

  // [기존 타이머 로직 삭제]
  // useEffect(() => {
  //   const countdown = setInterval(() => {
  //     setTimeLeft(state => state - 1);
  //   }, 1000);
  //   if (timeLeft === 0) {
  //     setBackDrop(true);
  //     handleCapture();
  //     clearInterval(countdown);
  //   }
  //   return () => {
  //     clearInterval(countdown);
  //     setBackDrop(false);
  //   };
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [timeLeft]);

  useEffect(() => {
    if (photo) {
      setIsLoading(true);
      const formData = new FormData();
      formData.append('file', {
        uri: photo,
        type: 'image/jpeg',
        name: 'mirror-image.jpg'
      });
      formData.append('age', route.params.age);
      formData.append('gender', route.params.gender === 'male' ? 'M' : 'W');
      // For testing purpose
      // setTaskId(testTaskId);

      ItemAPIController.addItemTask(formData)
        .then(res => {
          if (res.success) {
            const {taskId: id} = res.data as AIScanResult;
            setTaskId(id);
            setBackDrop(false);
          } else {
            console.log('ai scan failed');
          }
        })
        .catch(err => {
          console.log(err);
          setPhoto(null);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photo]);

  useEffect(() => {
    if (scanStatus === 'FAILED') {
      const timer = setTimeout(() => navigation.navigate(ScenceKey.HomeScreen), 3000);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scanStatus]);

  useEffect(() => {
    if (taskId) {
      const interval = setInterval(
        () =>
          ItemAPIController.getTaskStatus(taskId).then(res => {
            if (res?.success) {
              const {status} = res.data as TaskStatusDataObj;

              if (status === 'DONE') {
                clearInterval(interval);
                ItemAPIController.getTaskDetail(taskId)
                  .then(detailRes => {
                    if (detailRes?.success) {
                      setIsLoading(false);

                      navigation.navigate(ScenceKey.HomeAIResult, {
                        aiScanResult: detailRes.data,
                        taskId
                      });
                    }
                  })
                  .catch(err => {
                    console.log(err);
                    setIsLoading(false);
                  });
              } else if (status === 'FAILED') {
                setScanStatus(status);
                clearInterval(interval);
              }

              if (!isFocused) {
                clearInterval(interval);
              }
            }
          }),
        400
      );

      return () => {
        clearInterval(interval);
        setScanStatus(undefined);
      };
    }
  }, [navigation, taskId, isFocused]);

  // Testing only
  // useEffect(() => {
  //   if (!timeLeft) {
  //     // navigation.navigate(ScenceKey.HomeAIResult);
  //     setBackDrop(false);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [timeLeft])

  // [수정 4] isTimeout 로직은 '3'초 이하일 때 (3, 2, 1)만 true가 됩니다.
  // 5, 4일 때는 false (딜레이 2초)
  const isTimeout = useMemo(() => timeLeft < 4, [timeLeft]);
  const isScanFailed = useMemo(() => scanStatus === 'FAILED', [scanStatus]);

  return (
    <View style={styles.root}>
      {!timeLeft && isLoading && photo && (
        <View style={styles.timeOutCont}>
          <View style={styles.backDrop} />
          <View style={styles.analyzeCont}>
            <Text style={styles.analyseTxt}>
              {isScanFailed
                ? '분석이 완료되지 않았어요!'
                : 'AI가 분석 중이에요!'}
            </Text>
            <Text style={styles.analyseTxt}>
              {isScanFailed
                ? '잠시 후 첫 화면으로 이동해요'
                : '잠시만 기다려주세요'}
            </Text>
          </View>
          {isScanFailed ? (
            <ActivityIndicator
              size="large"
              style={{marginTop: 145 * SCREEN_RATIO}}
            />
          ) : (
            <FastImage
              source={GIFS.sandClock}
              style={{width: 200 * SCREEN_RATIO, height: 200 * SCREEN_RATIO}}
              resizeMode="contain"
            />
          )}
        </View>
      )}
      <View style={[styles.cameraCont, isTimeout && styles.cameraTimeout]}>
        {photo && <Image src={photo} style={styles.photo} />}
        {!photo && (
          <Camera
            ref={cameraRef}
            style={styles.camera}
            cameraType={isEmulator ? CameraType.Back : CameraType.Front}
          />
        )}
        <TextComponent trans={trans} timeLeft={timeLeft} />
      </View>
    </View>
  );
};

export default HomeCamera;

// For testing purpose
// const testTaskId = 'e6a212ba-0463-44e8-9d9d-f60d1f600486';
