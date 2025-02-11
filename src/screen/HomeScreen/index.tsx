import React, {useContext, useMemo, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  ageOptions,
  backgroundGradColors,
  FONT,
  genderMappingBE,
  Resources,
  ROOT,
  ScenceKey,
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
import MainSection from './components/MainSection';
import BasePopupModal from '../../components/BasePopupModal';
import MapModalContent from './components/MapModalContent';
import {HomeStatisticData, HomeStatisticSentiments} from '../../api/types';
import {PermissionContext} from '../../app/context/PermissionContext';
import {useQuery} from '@tanstack/react-query';
import {ItemAPIController} from '../../api/item';
import BaseImage from '../../components/BaseImage';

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
      genderMappingBE[gender],
      weather?.weather?.msg
        .split(' ')
        .map(item => item.trim())
        .join('')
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

  const goAIScan = () => navigation.navigate(ScenceKey.HomeAIScan);

  return (
    <>
      <GradientBackgroundWrapper
        colors={backgroundGradColors}
        styles={styles.root}>
        <View style={styles.mainCont}>
          <Text style={styles.brand}>사맛디 X 현대백화점</Text>
          <View style={styles.aiTxtCont}>
            <Text style={styles.aiWhite}>
              팝업스토어에서만 가능한 특별한 경험,
            </Text>
            <Text style={styles.aiWhite}>
              <Text style={styles.aiGreen}>사맛디 AI</Text> 가 당신의 패션을
              분석해 드려요!
            </Text>
          </View>
          <TouchableOpacity style={styles.button} onPress={goAIScan}>
            <Text style={styles.btnText}>현대 백화점에서 내 스타일 찾기 →</Text>
          </TouchableOpacity>
          <BaseImage
            source={Resources.homeRecommend}
            noBorder
            isLocal
            style={styles.recommend}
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
        </View>
        <BaseImage
          source={Resources.samLogo}
          isLocal
          noBorder
          style={styles.samLogo}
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
    paddingHorizontal: 80 * SCREEN_RATIO,
    paddingBottom: 64 * SCREEN_RATIO,
    justifyContent: 'space-between'
  },

  samLogo: {
    // position: 'absolute',
    height: 70 * SCREEN_RATIO,
    width: 416 * SCREEN_RATIO,
    bottom: 10,
    zIndex: 99999,
    alignSelf: 'center'
  },

  mainCont: {},
  recommend: {
    width: 761 * SCREEN_RATIO,
    height: 103 * SCREEN_RATIO,
    zIndex: 99999
  },
  brand: {
    color: ROOT.primary,
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 32 * SCREEN_RATIO,
    marginBottom: 18 * SCREEN_RATIO
  },
  aiWhite: {
    fontFamily: FONT.eliceBold,
    fontSize: 50 * SCREEN_RATIO,
    color: ROOT.text_white,
    letterSpacing: -16
  },
  aiGreen: {
    fontFamily: FONT.pretendardXBold,
    fontWeight: 'condensedBold',
    letterSpacing: -2,
    fontSize: 56 * SCREEN_RATIO,
    color: ROOT.primary
  },
  button: {
    backgroundColor: ROOT.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 72 * SCREEN_RATIO,
    height: 94 * SCREEN_RATIO,
    marginTop: 50 * SCREEN_RATIO,
    paddingLeft: 50 * SCREEN_RATIO,
    paddingRight: 30 * SCREEN_RATIO,
    width: '100%',
    marginBottom: 57 * SCREEN_RATIO
  },

  btnText: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.black,
    fontSize: 35 * SCREEN_RATIO,
    paddingVertical: 15 * SCREEN_RATIO
  }
});
