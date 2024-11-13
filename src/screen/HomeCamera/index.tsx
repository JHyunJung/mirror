import React, {useContext, useEffect, useMemo, useRef, useState} from 'react';
import {ActivityIndicator, Alert, Image, Text, View} from 'react-native';
import styles from './styles';
import TextComponent from './components/TextComponent';
import {AppContext} from '../../app/context/AppContext';
import {
  AIScanResult,
  AppContextType,
  GenericRouteType,
  TaskStatusDataObj
} from '../../types';
import {ScenceKey} from '../../global';
import {RouteProp} from '@react-navigation/native';
import {ItemAPIController} from '../../api/item';
import {Camera, CameraType} from 'react-native-camera-kit';
import {Image as Compressor} from 'react-native-compressor';
import RNPhotoManipulator, {FlipMode} from 'react-native-photo-manipulator';

interface ParamsObject {
  mirrorUserId: number;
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
  const analyzeText = useMemo(
    () => trans.homeCamera.analyzing.split('/'),
    [trans.homeCamera.analyzing]
  );

  useEffect(() => {
    setTimeLeft(10);
  }, []);

  const handleCapture = async () => {
    const {uri} = await cameraRef.current.capture();
    const flipped = await RNPhotoManipulator.flipImage(
      uri,
      FlipMode.Horizontal
    );

    Compressor.compress(flipped as unknown as string, {
      compressionMethod: 'auto',
      quality: 0.8
    })
      .then(compress => {
        setPhoto(compress);
      })
      .catch(err => {
        console.log(err);
      });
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
      formData.append('mirrorUserId', route.params.mirrorUserId);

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
    if (taskId) {
      const interval = setInterval(
        () =>
          ItemAPIController.getTaskStatus(taskId).then(res => {
            if (res?.success) {
              const {status} = res.data as TaskStatusDataObj;

              if (status === 'DONE') {
                clearInterval(interval);
                setIsLoading(false);

                ItemAPIController.getTaskDetail(taskId)
                  .then(res => {
                    if (res?.success) {
                      setIsLoading(false);

                      navigation.navigate(ScenceKey.HomeAIResult, {
                        aiScanResult: res.data,
                        userId: route.params.mirrorUserId,
                        taskId
                      });
                    }
                  })
                  .catch(err => {
                    console.log(err);
                    setIsLoading(false);
                  });
              }
            }
          }),
        400
      );

      return () => clearInterval(interval);
    }
  }, [navigation, route.params.mirrorUserId, taskId]);

  // Testing only
  // useEffect(() => {
  //   if (!timeLeft) {
  //     // navigation.navigate(ScenceKey.HomeAIResult);
  //     setBackDrop(false);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [timeLeft])

  const isTimeout = useMemo(() => timeLeft < 6, [timeLeft]);

  return (
    <View style={styles.root}>
      {!timeLeft && (
        <View style={styles.timeOutCont}>
          <View style={styles.backDrop} />
          <View style={styles.analyzeCont}>
            <Text style={styles.analyseTxt}>{analyzeText[0]}</Text>
            <Text style={styles.analyseTxt}>{analyzeText[1]}</Text>
          </View>
        </View>
      )}
      <View style={[styles.cameraCont, isTimeout && styles.cameraTimeout]}>
        {!isLoading && (
          <ActivityIndicator style={styles.spinner} size="large" />
        )}
        {photo && !timeLeft ? (
          <Image
            src={photo}
            style={styles.photo}
            // borderRadius={20 * SCREEN_RATIO}
          />
        ) : (
          <Camera
            ref={cameraRef}
            cameraType={CameraType.Front}
            style={styles.camera}
          />
        )}
        <TextComponent trans={trans} timeLeft={timeLeft} />
      </View>
    </View>
  );
};

export default HomeCamera;
