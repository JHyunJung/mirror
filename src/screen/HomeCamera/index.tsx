import React, {useContext, useEffect, useMemo, useRef, useState} from 'react';
import {ActivityIndicator, Alert, Image, Text, View} from 'react-native';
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
// import {Camera, useCameraDevice} from 'react-native-vision-camera';
// import {Image as Compressor} from 'react-native-compressor';
import RNPhotoManipulator, {FlipMode} from 'react-native-photo-manipulator';
import FastImage from 'react-native-fast-image';
import GIFS from '../../../assets/gif';
import ImageEditor from '@react-native-community/image-editor';

// import {useCustomFrameProcessor} from '../../hooks/useFrameProcessor';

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
  const [timeLeft, setTimeLeft] = useState(10);
  const isFocused = useIsFocused();
  const [scanStatus, setScanStatus] = useState<
    TaskStatusDataObj['status'] | undefined
  >();

  useEffect(() => {
    setTimeLeft(10);
  }, []);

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

    // Compressor.compress(uri as unknown as string, {
    //   compressionMethod: 'auto',
    //   quality: 1
    // })
    //   .then(compress => {
    //     setPhoto(compress);
    //   })
    //   .catch(err => {
    //     console.log(err);
    //   });
  };

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimeLeft(state => state - 1);
    }, 1000);
    if (timeLeft === 0) {
      setBackDrop(true);
      handleCapture();
      clearInterval(countdown);
    }
    return () => {
      clearInterval(countdown);
      setBackDrop(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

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
            Alert.alert('ai scan failed');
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
      setTimeout(() => navigation.navigate(ScenceKey.HomeScreen), 3000);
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

  const isTimeout = useMemo(() => timeLeft < 4, [timeLeft]);
  const isScanFailed = useMemo(() => scanStatus === 'FAILED', [scanStatus]);
  // const device = useCameraDevice('front');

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
        {/* Render Camera when no image capture */}
        {/* {!photo && device && ( */}
        {/* {device && (
          <Camera
            device={device}
            style={styles.camera}
            isActive
            outputOrientation="preview"
          />
        )} */}
        {!photo && (
          <Camera
            ref={cameraRef}
            style={styles.camera}
            cameraType={CameraType.Front}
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
