/* eslint-disable react-native/no-inline-styles */
import React, {useContext, useEffect, useMemo, useRef, useState} from 'react';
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
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (isFocused) {
      setIsActive(true);
    }
    return () => setIsActive(false);
  }, [isFocused]);

  const [isLoading, setIsLoading] = useState(true);

  const {aiScanResult, taskId} = route.params;

  const getAnalyzeData = async () =>
    await ItemAPIController.getTaskDetail(route.params.taskId);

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
        aiScanResult.thumbnail,
        (w: number, h: number) => {
          if (isMounted.current) {
            setImgSize({width: w, height: h});
          }
        }
      );
  }, [aiScanResult.thumbnail]);

  useEffect(() => {
    if (taskId) {
      ItemAPIController.getItemRecommend(taskId, 'DEFAULT')
        .then(res => {
          if (res?.success && isMounted.current) {
            setItemRecommend(res.data as ItemRecommendData);
          }
        })
        .catch(() => {});
    }
  }, [taskId, setItemRecommend]);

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

  const onInActive = () => {
    navigation.navigate(ScenceKey.HomeScreen);
  };

  return (
    <ReactNativeInactivity
      isActive={isActive}
      onInactive={onInActive}
      restartTimerOnActivityAfterExpiration={false}
      timeForInactivity={INACTIVE_TIMEOUT + 10000}
      loop={false}
    >
      <TouchableWithoutFeedback>
        <GradientBackgroundWrapper
          styles={styles.root}
          colors={backgroundGradColors}
        >
          <Text style={styles.yourStyle}>✨ AI 분석 완료!</Text>
          {isLoading && (
            <View>
              <FastImage
                source={GIFS.loading}
                style={styles.loadingGif}
                resizeMode="contain"
              />
            </View>
          )}
          <View style={styles.container}>
            <Text style={styles.basicLook}>
              {aiScanResult.predict?.look_title ||
                (data?.data as AIAnalyseResult)?.predict?.look_title}
            </Text>
            <View style={styles.descCont}>
              <AnimatedText
                description={aiScanResult.description}
                style={styles.desc}
              />
            </View>
            <View style={styles.btnContainer}>
              <BasePillButton
                color={ROOT.black}
                tintColor={ROOT.white}
                text={trans.aiResult.share}
                height={60 * SCREEN_RATIO}
                width={250 * SCREEN_RATIO}
                onPress={handleShare}
                style={styles.leftBtn}
              />
              <BasePillButton
                color={ROOT.white}
                tintColor={ROOT.black}
                text={trans.aiResult.reAnalyze}
                height={60 * SCREEN_RATIO}
                width={250 * SCREEN_RATIO}
                onPress={handleGoBack}
                withBorder
              />
            </View>
            <View style={styles.main} onLayout={onLayout}>
              <ImageAnalytic
                data={aiScanResult}
                measure={measure}
                imgSize={imgSize}
                imgUrl={aiScanResult.thumbnail}
                widthGap={widthGap}
                trans={trans}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                taskId={taskId}
              />
            </View>
          </View>
        </GradientBackgroundWrapper>
      </TouchableWithoutFeedback>
    </ReactNativeInactivity>
  );
};

export default HomeAIResult;
