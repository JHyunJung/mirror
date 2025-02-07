import React, {useMemo, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {ItemRecommendObj, Translation} from '../../../types';
import {
  FONT,
  hitSlop,
  Resources,
  ROOT,
  SCREEN_RATIO,
  SVGIcons
} from '../../../global';
import BaseImage from '../../../components/BaseImage';
import {formatText} from '../../../utils/node';
import BaseGestureView from '../../../components/BaseGestureView';

interface Props {
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  data: ItemRecommendObj[] | null;
  trans: Translation;
  sentiment: string;
}

const PopupRecommendContent: React.FC<Props> = ({setModal, data, trans}) => {
  const handleClose = () => setModal(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeData = useMemo(() => data?.[activeIdx], [activeIdx, data]);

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
    title
  } = activeData;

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

  return (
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
                {new Intl.NumberFormat('en-US').format(normal_price)}원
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
      {event_words ? (
        <View style={styles.couponCont}>
          <BaseImage
            source={Resources.couponIcon}
            style={styles.couponIcon}
            isLocal
            noBorder
            resizeMode="contain"
          />
          <Text style={styles.discountTxt}>
            {event_words}
            {/* 신상품 구매 시, 10% 할인 두팩 반팔티 증정 (한정수량, 브랜드 멤버십
          가입 시 적용 가능) */}
          </Text>
        </View>
      ) : (
        <View style={{height: 86 * SCREEN_RATIO}} />
      )}
      <View style={styles.qrCont}>
        <View style={styles.mapCont}>
          <BaseImage
            source={floorMap}
            style={{flex: 1, borderRadius: 8 * SCREEN_RATIO}}
            resizeMode="contain"
            noBorder
          />
        </View>
        <View style={styles.notice}>
          <Text style={styles.noticeTxt}>
            지도에서 매장 위치를 확인하고 추천받은 상품을 바로 착용해 보세요!
          </Text>
        </View>
      </View>
    </View>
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
    color: ROOT.primary,
    lineHeight: 54 * SCREEN_RATIO
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  main: {
    flex: 1
  },

  sentence: {
    maxWidth: '100%',
    marginTop: 24 * SCREEN_RATIO,
    color: ROOT.text_white,
    fontFamily: FONT.pretendardMed,
    fontSize: 24 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO
  },

  img: {
    flex: 1,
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
    color: ROOT.text_white,
    letterSpacing: -12 * SCREEN_RATIO
  },

  brand: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.text_white,
    fontSize: 24 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO
  },

  titleCont: {
    justifyContent: 'space-between'
  },

  title: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.primary,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 45 * SCREEN_RATIO
  },

  price: {
    fontFamily: FONT.pretendardBold,
    fontSize: 28 * SCREEN_RATIO,
    lineHeight: 39 * SCREEN_RATIO,
    color: ROOT.text_white
  },

  coupon: {
    color: ROOT.red,
    marginRight: 2 * SCREEN_RATIO
  },

  notice: {
    // backgroundColor: ROOT.gray_5c,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24 * SCREEN_RATIO,
    width: '100%',
    borderRadius: 10 * SCREEN_RATIO
    // borderWidth: 1 * SCREEN_RATIO,
    // borderColor: ROOT.text_white,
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
    backgroundColor: ROOT.text_white,
    marginTop: 69 * SCREEN_RATIO
  },

  qrCont: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: 24 * SCREEN_RATIO
  },

  discountTxt: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 20 * SCREEN_RATIO
  },

  couponCont: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8 * SCREEN_RATIO,
    marginTop: 32 * SCREEN_RATIO,
    marginBottom: 24 * SCREEN_RATIO
  },

  couponIcon: {
    height: 30 * SCREEN_RATIO,
    width: 30 * SCREEN_RATIO
  },

  mapCont: {
    width: '100%',
    height: 619 * SCREEN_RATIO,
    paddingHorizontal: 17 * SCREEN_RATIO,
    paddingVertical: 19 * SCREEN_RATIO,
    borderRadius: 8 * SCREEN_RATIO,
    borderWidth: 2,
    borderColor: ROOT.text_white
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
    color: ROOT.text_white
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
