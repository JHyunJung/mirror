import React, {useContext, useEffect, useMemo, useState} from 'react';
import {
  INACTIVE_TIMEOUT,
  ScenceKey,
  SCREEN_RATIO,
  SVGIcons
} from '../../global';
import {
  AIAnalyseResult,
  AIScanResult,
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
  TouchableOpacity,
  View
} from 'react-native';
import {RouteProp, useIsFocused} from '@react-navigation/native';
import {useQuery} from '@tanstack/react-query';
import {ItemAPIController} from '../../api/item';
import {ItemContext} from '../../app/context/ItemContext';
import {ItemRecommendData} from '../../api/types';
import ImageAnalytic from './components/ImageAnalytic';
import ReactNativeInactivity from 'react-native-inactivity';

interface ParamsObject {
  aiScanResult: AIScanResult;
  thumbnail: string;
}

type ParamListBase = {
  [x: string]: ParamsObject;
};

interface Props {
  route: RouteProp<ParamListBase, string>;
  navigation: GenericRouteType['navigation'];
}

const ClosetAIResult: React.FC<Props> = ({navigation, route}) => {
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

  // Get analyse data by task id
  const getAnalyzeData = async () =>
    await ItemAPIController.getTaskDetail(route.params.aiScanResult.taskId);

  const {data} = useQuery({
    queryKey: ['ai-scan-result', route.params?.aiScanResult?.taskId],
    queryFn: getAnalyzeData
  });

  useEffect(() => {
    Image.getSize(
      route.params.thumbnail,
      (w: number, h: number) => {
        setImgSize({width: w, height: h});
      },
      err => console.log('failed to get img size', err)
    );
  }, [route.params.thumbnail]);

  useEffect(() => {
    if (route.params?.aiScanResult?.taskId) {
      ItemAPIController.getItemRecommend(route.params.aiScanResult.taskId)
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
  }, [route.params?.aiScanResult?.taskId]);

  const handleGoBack = () => {
    navigation.goBack();
  };

  // Get layout measurement i.e. width and height
  const onLayout = (e: LayoutChangeEvent) => {
    const {
      nativeEvent: {
        layout: {height: h, width: w}
      }
    } = e;

    if (h && w) {
      setMeasure({height: h, width: w});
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
    navigation.navigate(ScenceKey.HomeNavigator, {
      screen: ScenceKey.HomeScreen
    });
    console.log('inactive closet AI result');
  };

  return (
    <ReactNativeInactivity
      isActive={isActive}
      onInactive={onInActive}
      restartTimerOnActivityAfterExpiration={false}
      timeForInactivity={INACTIVE_TIMEOUT}
      loop={false}>
      <View style={styles.root}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.backBtn} onPress={handleGoBack}>
            <SVGIcons.ArrowLeft />
            <Text style={styles.goBack}>{trans.common.goBack}</Text>
          </TouchableOpacity>
          <Text style={styles.yourStyle}>{trans.aiResult.yourStyle}</Text>
          <Text style={styles.basicLook}>
            {(data?.data as AIAnalyseResult)?.predict?.look_title ||
              trans.aiResult.basicLook}
          </Text>
          <View style={styles.descCont}>
            {/* <BaseImage
            source={Resources.robot}
            style={styles.robot}
            isLocal
            noBorder
          /> */}
            <Text style={styles.desc}>{data?.data?.description}</Text>
          </View>
          <View style={styles.main} onLayout={onLayout}>
            <ImageAnalytic
              // data={sample}
              data={data?.data as any}
              measure={measure}
              imgSize={imgSize}
              widthGap={widthGap}
              imgUrl={route.params.thumbnail}
              trans={trans}
            />
          </View>
        </View>
      </View>
    </ReactNativeInactivity>
  );
};

export default ClosetAIResult;
