/* eslint-disable react-native/no-inline-styles */
import React, {useContext, useEffect, useMemo, useState} from 'react';
import {
  backgroundGradColors,
  INACTIVE_TIMEOUT,
  ROOT,
  ScenceKey,
  SCREEN_RATIO
} from '../../global';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import {
  AIAnalyseResult,
  AppContextType,
  GenericRouteType,
  ItemContextType
} from '../../types';
import {AppContext} from '../../app/context/AppContext';
import styles from './styles';
import {
  Image,
  LayoutChangeEvent,
  Text,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import {RouteProp, useIsFocused} from '@react-navigation/native';
import {ItemAPIController} from '../../api/item';
import BasePillButton from '../../components/BasePillButton';
import ImageAnalytic from './components/ImageAnalytic';
import {ItemContext} from '../../app/context/ItemContext';
import {ItemRecommendData} from '../../api/types';
import {useQuery} from '@tanstack/react-query';
import FastImage from 'react-native-fast-image';
import GIFS from '../../../assets/gif';
import AnimatedText from '../../components/AnimatedText';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';
import ReactNativeInactivity from 'react-native-inactivity';

interface ParamsObject {
  aiScanResult: AIAnalyseResult;
  taskId: string;
}

type ParamListBase = {
  [x: string]: ParamsObject;
};

interface Props {
  route: RouteProp<ParamListBase, string>;
  navigation: GenericRouteType['navigation'];
}

const HomeAIResult: React.FC<Props> = ({navigation, route}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const [measure, setMeasure] = useState<{width: number; height: number}>({
    width: 0,
    height: 0
  });
  const {setItemRecommend} = useContext<ItemContextType>(ItemContext);
  const [imgSize, setImgSize] = useState<{width: number; height: number}>({
    width: 0,
    height: 0
  });
  const isFocused = useIsFocused();

  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (isFocused) {
      setIsActive(true);
    }

    return () => setIsActive(false);
  }, [isFocused]);

  const [isLoading, setIsLoading] = useState(true);
  const contOpacity = useSharedValue(0);

  const {aiScanResult, taskId} = route.params;

  const getAnalyzeData = async () =>
    await ItemAPIController.getTaskDetail(route.params.taskId);

  // Handle async get ai scan result by task Id
  const {data} = useQuery({
    queryKey: ['ai-scan-result', route.params?.taskId],
    queryFn: getAnalyzeData,
    enabled: Boolean(
      route.params.taskId && !route.params.aiScanResult.predict.look_title
    )
  });

  useEffect(() => {
    if (aiScanResult.thumbnail)
      Image.getSize(
        // 'https://storage.googleapis.com/closet-proto/MAIN_ITEM/240828062329716d7706-56cc-4bb0-be32-23723a868b25.jpg',
        aiScanResult.thumbnail,
        (w: number, h: number) => {
          setImgSize({width: w, height: h});
        },
        err => console.log('failed to get img size', err)
      );
  }, [aiScanResult.thumbnail]);

  useEffect(() => {
    if (taskId) {
      ItemAPIController.getItemRecommend(taskId, 'DEFAULT')
        // ItemAPIController.getItemRecommend(testTaskId)
        .then(res => {
          if (res?.success) {
            setItemRecommend(res.data as ItemRecommendData);
          }
        })
        .catch(err => console.log(err));
    }

    // }, []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskId]);

  // Go to enter phone number screen
  const handleShare = () =>
    navigation.navigate(ScenceKey.HomeShareOne, {taskId});
  const handleGoBack = () => navigation.navigate(ScenceKey.HomeAIScan);
  const onLayout = (e: LayoutChangeEvent) => {
    const {
      nativeEvent: {
        layout: {height, width}
      }
    } = e;

    if (height && width) {
      setMeasure({height, width});
    }
  };

  const widthGap = useMemo(() => {
    if (imgSize.height && measure.height) {
      const ratio = measure.height / imgSize.height;
      const gap = (measure.width - ratio * imgSize.width) * SCREEN_RATIO;

      return gap > 0 ? gap : 0;
    }

    return 0;
  }, [imgSize, measure]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: withSpring(contOpacity.value, {
        duration: 2000,
        stiffness: 100
      })
    };
  }, [contOpacity.value]);

  const onInActive = () => {
    console.log('inactive Home AI Result');
    navigation.navigate(ScenceKey.HomeScreen);
  };

  return (
    <ReactNativeInactivity
      isActive={isActive}
      onInactive={onInActive}
      restartTimerOnActivityAfterExpiration={false}
      timeForInactivity={INACTIVE_TIMEOUT + 10000}
      loop={false}>
      <TouchableWithoutFeedback>
        <GradientBackgroundWrapper
          styles={styles.root}
          colors={backgroundGradColors}>
          <Text style={styles.yourStyle}>✨ AI 분석 완료!</Text>
          {isLoading ? (
            <View>
              <FastImage
                source={GIFS.loading}
                style={{width: 155 * SCREEN_RATIO, height: 112 * SCREEN_RATIO}}
                resizeMode="contain"
              />
            </View>
          ) : null}
          <View style={[styles.container, {opacity: isLoading ? 0 : 1}]}>
            <Text style={styles.basicLook}>
              {aiScanResult.predict?.look_title ||
                (data?.data as AIAnalyseResult)?.predict?.look_title}
            </Text>
            <View style={styles.descCont}>
              {/* <BaseImage
                    source={Resources.robot}
                    style={styles.robot}
                    isLocal
                    noBorder
                  /> */}
              <AnimatedText
                description={aiScanResult.description}
                style={styles.desc}
                onComplete={() => {
                  contOpacity.value = 1;
                }}
              />
              {/* <Text style={styles.desc}>{aiScanResult.description}</Text> */}
            </View>
            <View style={styles.btnContainer}>
              <BasePillButton
                color={ROOT.text_white}
                tintColor={ROOT.black}
                text={trans.aiResult.share}
                height={60 * SCREEN_RATIO}
                width={250 * SCREEN_RATIO}
                onPress={handleShare}
                style={styles.leftBtn}
              />
              <BasePillButton
                color={ROOT.black}
                tintColor={ROOT.text_white}
                text={trans.aiResult.reAnalyze}
                height={60 * SCREEN_RATIO}
                width={250 * SCREEN_RATIO}
                onPress={handleGoBack}
                withBorder
              />
            </View>
            <Animated.View
              style={[styles.main, animatedStyle]}
              onLayout={onLayout}>
              <ImageAnalytic
                // data={sample}
                data={aiScanResult}
                measure={measure}
                imgSize={imgSize}
                // imgUrl="https://storage.googleapis.com/closet-proto/MAIN_ITEM/2410211642565592f192-5b08-41c7-9941-e7301a63e840.jpg"
                imgUrl={aiScanResult.thumbnail}
                widthGap={widthGap}
                trans={trans}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            </Animated.View>
          </View>
        </GradientBackgroundWrapper>
      </TouchableWithoutFeedback>
    </ReactNativeInactivity>
  );
};

export default HomeAIResult;

// const testTaskId = 'e6a212ba-0463-44e8-9d9d-f60d1f600486';
