import React, {useEffect, useMemo, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {ItemRecommendObj, Translation} from '../../../types';
import {
  FONT,
  hitSlop,
  INACTIVE_TIMEOUT,
  Resources,
  ROOT,
  ScenceKey,
  SCREEN_RATIO,
  SVGIcons
} from '../../../global';
import BaseImage from '../../../components/BaseImage';
// import {formatText} from '../../../utils/node';
import BaseGestureView from '../../../components/BaseGestureView';
import ReactNativeInactivity from 'react-native-inactivity';
import navigation from '../../../app/navigation';
import {Colors} from "react-native/Libraries/NewAppScreen";

interface Props {
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  data: ItemRecommendObj[] | null;
  trans: Translation;
  sentiment: string;
  userImg: string;
}

const PopupRecommendContent: React.FC<Props> = ({setModal, data, trans, userImg}) => {
  const handleClose = () => setModal(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeData = useMemo(() => data?.[activeIdx], [activeIdx, data]);

  const [isActive, setIsActive] = useState(true);

  // 가상 착장 버튼 클릭 핸들러
  const handleVtonPress = () => {
    // 1. 현재 팝업 닫기
    setModal(false);

    // 2. VtonResultContent 화면으로 이동 (필요한 데이터 전달)
    // 현재 activeData와 taskId 등을 함께 넘겨줍니다.
    navigation.navigate(ScenceKey.VtonResult, {
      itemName: activeData.title,
      itemImg: activeData.image_link,
      userImg: userImg
    });
  };

  useEffect(() => {
    return () => setIsActive(false);
  }, []);

  if (!activeData) {
    return null;
  }

  const {
    brand,
    coupon,
    image_link,
    normal_price,
    sap_price,
    event_words,
    floorMap,
    sentence,
    title,
    qr
  } = activeData;

  console.log('qr : ', qr)

  const onSwipeLeft = () =>
    setActiveIdx(state => {
      if (data && state < data.length - 1) {
        return state + 1;
      }

      return state;
    });

  const onSwipeRight = () =>
    setActiveIdx(state => {
      if (state > 0) {
        return state - 1;
      }

      return state;
    });

  const onInActive = () => {
    console.log('inactive popup modal closet');
    handleClose();
    navigation.navigate(ScenceKey.HomeScreen);
  };

  return (
    <ReactNativeInactivity
      isActive={isActive}
      onInactive={onInActive}
      restartTimerOnActivityAfterExpiration={false}
      timeForInactivity={INACTIVE_TIMEOUT}
      loop={false}>
      <View style={styles.root}>
        <View style={styles.header}>
          <Text style={styles.step}>✨ 옷똑 AI가 알려주는</Text>
          <TouchableOpacity hitSlop={hitSlop} onPress={handleClose}>
            <SVGIcons.CloseButtonSVG />
          </TouchableOpacity>
        </View>
        <Text style={styles.enjoyTxt}>당신을 위한 다섯 가지 아이템 추천!</Text>
        <BaseGestureView onSwipeLeft={onSwipeLeft} onSwipeRight={onSwipeRight}>
          <View
            style={{
              flexDirection: 'row',
              marginTop: 40 * SCREEN_RATIO,
              gap: 30 * SCREEN_RATIO
            }}>
            <BaseImage
              source={image_link}
              style={styles.img}
              resizeMode="cover"
            />
            <View style={styles.main}>
              <Text style={styles.brand}>{brand}</Text>
              <Text style={styles.title}>{title}</Text>
              <View style={styles.priceCont}>
                <Text
                  style={[
                    styles.price,
                    ...[
                      sap_price && {
                        color: '#a3a3a3',
                        textDecorationLine: 'line-through'
                      }
                    ]
                  ]}>
                  {normal_price !== sap_price &&
                    `${new Intl.NumberFormat('en-US').format(normal_price)}원 `}
                </Text>
                <Text style={styles.price}>
                  {/* {Number(coupon) > 0 && (
                <Text style={styles.coupon}>{coupon}%</Text>
              )} */}
                  {sap_price &&
                    `${new Intl.NumberFormat('en-US').format(sap_price)}원`}
                </Text>
              </View>
              <Text style={styles.sentence}>{sentence}</Text>
              {/* vton 기능 추가 */}
              <TouchableOpacity
                style={styles.vtonBtn}
                onPress={handleVtonPress}
              >
                <Text style={styles.vtonBtnText}>✨ 이 아이템 바로 입어보기</Text>
              </TouchableOpacity>
              {event_words && (
                <View style={styles.eventCont}>
                  <Text style={styles.eventWord}>{event_words}</Text>
                </View>
              )}
            </View>
          </View>
        </BaseGestureView>
        <View style={styles.btnCont}>
          <TouchableOpacity onPress={onSwipeRight}>
            <BaseImage
              source={Resources.icons.left}
              isLocal
              noBorder
              style={styles.arrowIcon}
            />
          </TouchableOpacity>
          <Text style={styles.countTxt}>
            {activeIdx + 1}/{data?.length}
          </Text>
          {activeIdx === 0 ? (
            <BaseImage
              source={Resources.swipeNotice}
              isLocal
              noBorder
              resizeMode="contain"
              style={styles.swipeNotice}
            />
          ) : null}
          <TouchableOpacity onPress={onSwipeLeft}>
            <BaseImage
              source={Resources.icons.right}
              isLocal
              noBorder
              style={styles.arrowIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.separator} />
        <View style={styles.qrCont}>
          <View style={styles.mapCont}>
            {floorMap ? (
              <BaseImage
                source={floorMap}
                style={{flex: 1, borderRadius: 8 * SCREEN_RATIO}}
                resizeMode="contain"
                noBorder
              />
            ) : (
              <BaseImage
                source={require('../../../../assets/images/galleria.jpg')}
                isLocal
                style={{flex: 1, borderRadius: 8 * SCREEN_RATIO}}
                resizeMode="contain"
                noBorder
              />
            )}
          </View>
          <View style={styles.notice}>
            <Text style={styles.noticeTxt}>
              지도에서 매장 위치를 확인하고 추천받은 상품을 바로 착용해 보세요!
            </Text>
          </View>
        </View>
      </View>
    </ReactNativeInactivity>
  );
};

export default PopupRecommendContent;

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: 50 * SCREEN_RATIO,
    paddingTop: 52 * SCREEN_RATIO,
    paddingBottom: 50 * SCREEN_RATIO,
    paddingVertical: 40 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.warm_grey,
    backgroundColor: ROOT.dark_grey,
    marginHorizontal: 24 * SCREEN_RATIO
  },

  step: {
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 36 * SCREEN_RATIO,
    color: ROOT.oceanBlue,
    lineHeight: 54 * SCREEN_RATIO
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  main: {
    flex: 0.55
  },

  sentence: {
    maxWidth: '100%',
    marginTop: 24 * SCREEN_RATIO,
    color: ROOT.white,
    fontFamily: FONT.pretendardMed,
    fontSize: 24 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO
  },

  vtonBtn: {
    backgroundColor: ROOT.oceanBlue,
    paddingVertical: 14 * SCREEN_RATIO,
    borderRadius: 12 * SCREEN_RATIO,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    marginTop: 10 * SCREEN_RATIO
  },

  vtonBtnText: {
    fontFamily: FONT.pretendardBold,
    fontSize: 26 * SCREEN_RATIO,
    color: ROOT.white,
  },

  img: {
    flex: 0.45,
    height: '100%',
    minHeight: 462 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.warm_grey
  },

  enjoyTxt: {
    fontFamily: FONT.eliceBold,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 58 * SCREEN_RATIO,
    color: ROOT.white,
    letterSpacing: -12 * SCREEN_RATIO
  },

  brand: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.white,
    fontSize: 24 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO
  },

  eventCont: {
    backgroundColor: '#EF0000',
    paddingVertical: 8,
    marginTop: 12,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },

  eventWord: {
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 20 * SCREEN_RATIO,
    color: ROOT.black,
    lineHeight: 30 * SCREEN_RATIO,
    width: '80%',
    textAlign: 'center'
  },

  title: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.oceanBlue,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 45 * SCREEN_RATIO
  },

  price: {
    fontFamily: FONT.pretendardBold,
    fontSize: 28 * SCREEN_RATIO,
    lineHeight: 39 * SCREEN_RATIO,
    color: ROOT.white
  },

  notice: {
    // backgroundColor: ROOT.gray_5c,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24 * SCREEN_RATIO,
    width: '100%',
    borderRadius: 10 * SCREEN_RATIO
    // borderWidth: 1 * SCREEN_RATIO,
    // borderColor: ROOT.black,
    // paddingVertical: 22 * SCREEN_RATIO
  },

  noticeTxt: {
    fontFamily: FONT.pretendardBold,
    fontSize: 24 * SCREEN_RATIO,
    lineHeight: 45 * SCREEN_RATIO,
    color: ROOT.primary,
    textAlign: 'center'
  },

  separator: {
    height: 1 * SCREEN_RATIO,
    width: '100%',
    backgroundColor: ROOT.white,
    marginTop: 69 * SCREEN_RATIO,
    marginBottom: 32 * SCREEN_RATIO
  },

  qrCont: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: 24 * SCREEN_RATIO,
    position:"relative"
  },

  mapCont: {
    width: '100%',
    height: 619 * SCREEN_RATIO,
    paddingHorizontal: 17 * SCREEN_RATIO,
    paddingVertical: 19 * SCREEN_RATIO,
    borderRadius: 8 * SCREEN_RATIO,
    borderWidth: 2,
    borderColor: ROOT.white
  },

  btnCont: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 44 * SCREEN_RATIO,
    marginTop: 54 * SCREEN_RATIO
  },

  countTxt: {
    fontFamily: FONT.pretendardBold,
    fontSize: 32 * SCREEN_RATIO,
    color: ROOT.white
  },

  arrowIcon: {
    width: 60 * SCREEN_RATIO,
    height: 60 * SCREEN_RATIO
  },

  swipeNotice: {
    position: 'absolute',
    top: 70,
    right: 20,
    width: 338 * SCREEN_RATIO,
    height: 70 * SCREEN_RATIO,
    zIndex: 9999
  },

  priceCont: {
    flexDirection: 'row',
    gap: 12
  }
});
