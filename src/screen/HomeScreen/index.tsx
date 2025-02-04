import React, {useContext, useMemo, useState} from 'react';
import {StyleSheet} from 'react-native';
import {
  ageOptions,
  backgroundGradColors,
  genderMappingBE,
  ROOT,
  SCREEN_RATIO,
  sentimentMapping
} from '../../global';
import {GenderKey, GenericRouteType} from '../../types/common';
import {AppContext} from '../../app/context/AppContext';
import {
  AppContextType,
  ItemMainDataObj,
  PermissionContextType
} from '../../types';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import StatisticSection from './components/StatisticSection';
import MainSection from './components/MainSection';
import BasePopupModal from '../../components/BasePopupModal';
import MapModalContent from './components/MapModalContent';
import {HomeStatisticData, HomeStatisticSentiments} from '../../api/types';
import {PermissionContext} from '../../app/context/PermissionContext';
import {useQuery} from '@tanstack/react-query';
import {ItemAPIController} from '../../api/item';

export type SentimentType = {
  name: string;
  count: number;
};

export type SentimentData = {
  data: {
    name: string;
    color: string;
    value: number;
    angle: number;
  };
};

export type SentimentKeys = keyof typeof sentimentMapping;

const HomeScreen: React.FC<GenericRouteType> = ({navigation}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const {weather} = useContext<PermissionContextType>(PermissionContext);
  const [gender, setGender] = useState<GenderKey>('female');
  const [age, setAge] = useState(ageOptions[0]);
  const [mapModal, setMapModal] = useState(false);
  const [selectedItem, setSelectdItem] = useState();

  const [activeIndex, setActiveIndex] = useState(0);

  const getStatistic = async () => await ItemAPIController.getStatistic();

  const [update, setUpdate] = useState(false);
  const {data: statistic} = useQuery({
    queryKey: ['item-statistic', update],
    queryFn: getStatistic,
    retry: true
  });

  const dataList: SentimentType[] = useMemo(() => {
    if (!statistic?.success || !statistic.data.sentiments) return [];

    const {sentiments} = statistic?.data as unknown as HomeStatisticData;

    return Object.entries(
      sentiments as Partial<HomeStatisticSentiments>
    ).reduce((acc: Array<SentimentType>, [key, value]) => {
      acc.push({name: key, count: value});

      return acc;
    }, []);
  }, [statistic]);

  // Active Sentiment
  const activeSent = useMemo(() => {
    if (!dataList) {
      return {
        data: {
          name: 'Natural',
          color: ROOT.black,
          value: 250,
          angle: 0
        }
      };
    }

    const activeSentiment = dataList[activeIndex];

    return {
      data: {
        name: activeSentiment?.name.toLowerCase(),
        color: ROOT.black,
        value: activeSentiment?.count,
        angle: 0
      }
    };
  }, [activeIndex, dataList]);

  const resetState = () => {
    setAge(10);
    setGender('female');
  };

  // API get item data
  const getItemData = async () =>
    await ItemAPIController.getMainItems(
      age,
      'Barbour',
      genderMappingBE[gender],
      weather?.weather?.msg
    );

  // Get data item data by weather age & gender
  const {data: itemData} = useQuery({
    queryKey: ['main-item-data', age, gender, weather?.weather?.msg],
    queryFn: getItemData,
    enabled: weather ? true : false
  });

  const selectItem = (item: any) => {
    setSelectdItem(item);
    setMapModal(true);
  };

  return (
    <>
      <GradientBackgroundWrapper
        colors={backgroundGradColors}
        styles={styles.root}>
        <StatisticSection
          trans={trans}
          navigation={navigation}
          data={statistic?.data as HomeStatisticData}
          setActiveIndex={setActiveIndex}
          activeSentiment={activeSent}
          activeIndex={activeIndex}
          listLength={dataList.length}
        />
        <MainSection
          trans={trans}
          gender={gender}
          setGender={setGender}
          age={age}
          setAge={setAge}
          selectItem={selectItem}
          weather={weather}
          resetState={resetState}
          items={itemData?.data as ItemMainDataObj[]}
        />
      </GradientBackgroundWrapper>
      <BasePopupModal isVisible={mapModal} setVisible={setMapModal}>
        <MapModalContent
          trans={trans}
          item={selectedItem}
          setModal={setMapModal}
        />
      </BasePopupModal>
    </>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 80 * SCREEN_RATIO
  }
});
