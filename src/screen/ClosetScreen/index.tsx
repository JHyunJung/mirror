import React, {useContext, useEffect, useMemo, useState} from 'react';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import {
  backgroundGradColors,
  genderMappingBE,
  INACTIVE_TIME,
  ROOT,
  ScenceKey,
  SCREEN_RATIO,
  sentimentMapping,
  SVGIcons
} from '../../global';
import styles from './styles';
import {Text, TouchableOpacity, View} from 'react-native';
import {
  AppContextType,
  GenderKey,
  GenericRouteType,
  ItemContextType,
  SentimentTypes
} from '../../types';
import {AppContext} from '../../app/context/AppContext';
import ItemList from './components/ItemList';
import {ItemContext} from '../../app/context/ItemContext';
import BaseCircularGraph from '../HomeScreen/components/BaseCircularGraph';
import {HomeStatisticSentiments} from '../../api/types';
import {SentimentKeys, SentimentType} from '../HomeScreen';
import {ItemAPIController} from '../../api/item';
import {useQuery} from '@tanstack/react-query';
import {ClosetItemDataObject} from '../../types/data';
import {useIsFocused} from '@react-navigation/native';

const ClosetScreen: React.FC<GenericRouteType> = ({navigation}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const {statistic, setItemRecommend, setUpdateList} =
    useContext<ItemContextType>(ItemContext);
  const [activeIndex, setActiveIndex] = useState(0);
  const [gender, setGender] = useState<GenderKey>('female');
  const [page, setPage] = useState(0);
  const [isLast, setIsLast] = useState(false);
  const [listData, setListData] = useState<ClosetItemDataObject[]>([]);
  const isFocused = useIsFocused();
  // const [isLoading, setIsLoading] = useState(false);

  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (isFocused) {
      setTimer(INACTIVE_TIME);
    }
  }, [isFocused]);

  useEffect(() => {
    if (timer && isFocused) {
      const interval = setInterval(() => setTimer(state => state - 1), 1000);

      return () => clearInterval(interval);
    }

    if (!timer) {
      console.log('inactive Closet Screen');

      navigation.navigate(ScenceKey.HomeNavigator, {
        screen: ScenceKey.HomeScreen
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused, timer]);

  const todaySplit = useMemo(
    () => trans.closet.today.split('/'),
    [trans.closet.today]
  );

  const genderOptions = useMemo(
    () => Object.keys(trans.common.gender),
    [trans.common.gender]
  ) as GenderKey[];

  useEffect(() => {
    if (isFocused) {
      setItemRecommend(null);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const dataList: SentimentType[] = useMemo(() => {
    if (!statistic?.sentiments) return [];

    return Object.entries(
      statistic.sentiments as HomeStatisticSentiments
    ).reduce((acc: Array<SentimentType>, [key, value]) => {
      acc.push({
        name: key,
        count: value
      });

      return acc;
    }, []);
  }, [statistic]);

  const resetState = () => {
    setPage(0);
    setIsLast(false);
    setListData([]);
  };

  // Handle get active sentiment details
  const activeSent = useMemo(() => {
    if (!dataList) {
      return {
        data: {
          name: 'Natural',
          color: ROOT.primary,
          value: 250,
          angle: 0
        }
      };
    }

    const activeSentiment = dataList[activeIndex];

    return {
      data: {
        name: activeSentiment?.name.toLowerCase(),
        color: ROOT.primary,
        value: activeSentiment?.count,
        angle: 0
      }
    };
  }, [activeIndex, dataList]);

  const getItems = async () => {
    let result;
    // setIsLoading(true);

    result = await ItemAPIController.getClosetFilteredItems({
      gender: genderMappingBE[gender],
      page: page,
      sentimentType: activeSent.data.name.toUpperCase() as SentimentTypes,
      size: 9
    });

    if (result) {
      return result;
    }

    return {data: []};
  };
  // const {data: itemData} = useQuery({
  //   queryKey: ['closet-item', gender, page, activeSent?.data.name],
  //   queryFn: getItems,
  //   refetchOnMount: 'always'
  // });
  const {data: itemData, isLoading} = useQuery({
    queryKey: ['closet-item', gender, page, activeSent?.data.name],
    queryFn: getItems,
    refetchOnMount: true
  });

  const resetTimer = () => setTimer(INACTIVE_TIME);

  useEffect(() => {
    if (itemData?.data) {
      setUpdateList(state => !state);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemData?.data]);

  // useEffect(() => {
  //   !isLoading && setIsLoading(true);
  //   if (itemData?.data) {
  //     if ((itemData?.data as ClosetItemDataObject[]).length < 9) {
  //       setIsLast(true);
  //     }
  //
  //     setListData(state => [
  //       ...state,
  //       ...(itemData.data as ClosetItemDataObject[])
  //     ]);
  //   }
  //   setIsLoading(false);
  // }, [isLoading, itemData?.data]);
  useEffect(() => {
    // 데이터가 있고, 로딩이 끝났을 때만 실행
    if (itemData?.data && !isLoading) {
      const newItems = itemData.data as ClosetItemDataObject[];

      // 새로 받은 데이터가 9개 미만이면 마지막 페이지로 간주
      if (newItems.length < 9) {
        setIsLast(true);
      } else {
        setIsLast(false); // (중요) 필터 변경 시 isLast 초기화
      }

      // **핵심 로직**
      // page가 0이면(필터변경/첫진입) 데이터를 *교체*
      // page가 1 이상이면(더보기) 데이터를 *추가*
      if (page === 0) {
        setListData(newItems);
      } else {
        // 중복 데이터가 실수로 들어오는 것을 방지 (선택 사항이지만 권장)
        setListData(state => {
          const existingIds = new Set(state.map(item => item.id));
          const filteredNewItems = newItems.filter(item => !existingIds.has(item.id));
          return [...state, ...filteredNewItems];
        });
      }
    }
    // itemData와 page를 기준으로 이 로직을 실행합니다.
  }, [itemData, page, isLoading]);

  // Navigate to AI Scan screen
  const goAIScan = () => {
    navigation.navigate(ScenceKey.HomeAIScan);
    resetTimer();
  };

  return (
    <GradientBackgroundWrapper
      colors={backgroundGradColors}
      styles={styles.root}>
      <View style={styles.header}>
        <View>
          <View style={styles.todayCont}>
            <Text style={styles.tag}>{trans.closet.todayTag}</Text>
          </View>
          <View style={styles.todayTrend}>
            <Text style={styles.todayTxt}>{todaySplit[0]}</Text>
            <Text style={styles.trendTxt}>
              {
                sentimentMapping[
                  (
                    activeSent.data?.name || 'Luxury'
                  ).toUpperCase() as SentimentKeys
                ]
              }
            </Text>
            <Text style={styles.todayTxt}>{todaySplit[1]}</Text>
          </View>
          <Text style={styles.popularTxt}>{trans.closet.popular}</Text>
          <TouchableOpacity style={styles.aiBtn} onPress={goAIScan}>
            <Text style={styles.aiText}>{trans.closet.aiButton}</Text>
            <SVGIcons.ArrowRight
              color={ROOT.white}
              style={styles.arrowSVG}
              size={72 * SCREEN_RATIO}
            />
          </TouchableOpacity>
        </View>
        <BaseCircularGraph
          trans={trans}
          isCloset
          data={activeSent}
          activeIndex={activeIndex}
          count={statistic?.count || 0}
          listLength={dataList.length}
          setActiveIndex={setActiveIndex}
          resetState={resetState}
          resetTimer={resetTimer}
        />
      </View>
      <View style={styles.genderCont}>
        {genderOptions.map((value: GenderKey) => {
          const onPress = () => {
            setGender(value);
            resetState();
            resetTimer();
          };
          const isOptionActive = value === gender;

          return (
            <TouchableOpacity
              style={[
                styles.genderBtn,
                isOptionActive && styles.genderBtnActive
              ]}
              onPress={onPress}
              key={value}>
              <Text
                style={[
                  styles.genderTxt,
                  isOptionActive && styles.genderTxtActive
                ]}>
                {trans.common.gender[value]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <ItemList
        data={listData}
        setPage={setPage}
        isLast={isLast}
        gender={gender}
        activeIdx={activeIndex}
        navigation={navigation}
        resetTimer={resetTimer}
        isLoading={isLoading}
      />
    </GradientBackgroundWrapper>
  );
};

export default ClosetScreen;
