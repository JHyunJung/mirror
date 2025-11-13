import React, {useContext, useState} from 'react';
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

  const resetState = () => {
    setAge(10);
    setGender('female');
  };

  // API get item data
  // const getItemData = async () =>
  //   await ItemAPIController.getMainItems(
  //     age,
  //     genderMappingBE[gender],
  //     weather?.weather?.msg
  //       .split(' ')
  //       .map(item => item.trim())
  //       .join('') || '대체로맑음'
  //   );
  //
  // // Get data item data by weather age & gender
  // const {data: itemData} = useQuery({
  //   queryKey: ['main-item-data', age, gender, weather?.weather?.msg],
  //   queryFn: getItemData,
  //   enabled: weather ? true : false
  // });
  const getItemData = async () => {
    // [수정 1]
    // 'weather'가 undefined일 수 있으므로, 'weather?.weather?.msg'를 먼저 시도하고
    // 없으면 '대체로맑음'을 기본값으로 사용합니다.
    const weatherMsg = weather?.weather?.msg || '대체로맑음';

    // [수정 2]
    // weatherMsg가 '대체로맑음'이든 '구름 많음'이든 공백을 제거합니다.
    const processedMsg = weatherMsg
      .split(' ')
      .map(item => item.trim())
      .join('');
    // || '대체로맑음' 부분은 이미 위에서 처리했으므로 제거하거나 남겨도 됩니다.

    return await ItemAPIController.getMainItems(
      age,
      genderMappingBE[gender],
      processedMsg // 수정된 'processedMsg' 사용
    );
  };

  // Get data item data by weather age & gender
  const {data: itemData} = useQuery({
    // [수정 3]
    // queryKey도 'weather'가 undefined일 때를 대비해 '대체로맑음'을 기본값으로 사용합니다.
    queryKey: ['main-item-data', age, gender, weather?.weather?.msg || '대체로맑음'],
    queryFn: getItemData,

    // [수정 4]
    // enabled 플래그를 제거합니다. (이제 이 쿼리는 항상 활성화됩니다)
    // enabled: weather ? true : false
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
          <Text style={styles.brand}>THE GALLERIA LUXURY HALL</Text>
          <View>
            <View style={{display: 'flex', flexDirection: 'row'}}>
              <Text style={styles.aiWhite}>갤러리아 명품관</Text>
              <Text style={styles.aiNumber}></Text>
              <Text style={styles.aiWhite}>에서만 가능한 특별한 경험,</Text>
            </View>
            <Text style={styles.aiWhite}>
              <Text style={styles.aiGreen}>사맛디 AI</Text> 가 당신의 패션을
              분석해 드려요!
            </Text>
          </View>
          <TouchableOpacity style={styles.button} onPress={goAIScan}>
            <Text style={styles.btnText}>
              갤러리아에서 내 향수 스타일 찾기 {'>'}
            </Text>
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
          resizeMode="contain"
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
    bottom: 0,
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
  aiNumber: {
    fontFamily: FONT.eliceBold,
    fontSize: 50 * SCREEN_RATIO,
    color: ROOT.black,
    letterSpacing: -3
  },
  aiWhite: {
    fontFamily: FONT.eliceBold,
    fontSize: 50 * SCREEN_RATIO,
    color: ROOT.black,
    letterSpacing: -13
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
    color: ROOT.white,
    fontSize: 35 * SCREEN_RATIO,
    paddingVertical: 15 * SCREEN_RATIO
  }
});
