import React, {useContext, useMemo, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  ageOptions,
  backgroundGradColors,
  FONT,
  genderMappingBE,
  ROOT,
  SCREEN_RATIO,
  sentimentMapping
} from '../../global';
import {GenderKey, GenericRouteType} from '../../types/common';
import {AppContext} from '../../app/context/AppContext';
import {
  AppContextType,
  ItemContextType,
  ItemMainDataObj,
  PermissionContextType
} from '../../types';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import StatisticSection from './components/StatisticSection';
import MainSection from './components/MainSection';
import BasePopupModal from '../../components/BasePopupModal';
import MapModalContent from './components/MapModalContent';
import {HomeStatisticSentiments} from '../../api/types';
import {ItemContext} from '../../app/context/ItemContext';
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
  const {statistic} = useContext<ItemContextType>(ItemContext);
  const {weather} = useContext<PermissionContextType>(PermissionContext);
  const [gender, setGender] = useState<GenderKey>('female');
  const [age, setAge] = useState(ageOptions[0]);
  const [mapModal, setMapModal] = useState(false);
  const [selectedItem, setSelectdItem] = useState();

  const [activeIndex, setActiveIndex] = useState(0);

  const dataList: SentimentType[] = useMemo(() => {
    if (!statistic || !Object.keys(statistic.sentiments).length) return [];

    return Object.entries(
      statistic.sentiments as Partial<HomeStatisticSentiments>
    ).reduce((acc: Array<SentimentType>, [key, value]) => {
      acc.push({name: key, count: value});

      return acc;
    }, []);
  }, [statistic]);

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

  const getItemData = async () =>
    await ItemAPIController.getMainItems(
      age,
      'Barbour',
      genderMappingBE[gender],
      weather?.weather?.msg
    );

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
          data={statistic}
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
        <View style={styles.button}>
          {trans.home.bottomButton.split('/').map(txt => (
            <Text key={txt} style={styles.btnTxt}>
              {txt}
            </Text>
          ))}
        </View>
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
  },

  // eslint-disable-next-line react-native/no-color-literals
  button: {
    marginTop: 58 * SCREEN_RATIO,
    backgroundColor: 'rgba(255,255,255, 0.18)',
    paddingVertical: 30 * SCREEN_RATIO,
    paddingHorizontal: 82 * SCREEN_RATIO,
    alignSelf: 'center',
    borderRadius: 132 * SCREEN_RATIO
  },

  btnTxt: {
    fontFamily: FONT.pretendardMed,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO,
    color: ROOT.text_white,
    textAlign: 'center'
  }
});
