import React from 'react';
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
import BaseTriangleIcon from '../../../components/BaseTriangleIcon';

interface Props {
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  data: ItemRecommendObj | null;
  trans: Translation;
  sentiment: string;
}

const PopupRecommendContent: React.FC<Props> = ({setModal, data, trans}) => {
  const handleClose = () => setModal(false);

  if (!data) {
    return null;
  }

  const {image_link, title, sentence, coupon, normal_price, brand} = data;

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.step}>✨ AI분석 결과</Text>
        <TouchableOpacity hitSlop={hitSlop} onPress={handleClose}>
          <SVGIcons.CloseButtonSVG />
        </TouchableOpacity>
      </View>
      <Text style={styles.enjoyTxt}>어울리는 아이템을 추천해요!</Text>
      <View
        style={{
          flexDirection: 'row',
          marginTop: 40 * SCREEN_RATIO,
          gap: 30 * SCREEN_RATIO
        }}>
        <BaseImage source={image_link} style={styles.img} resizeMode="cover" />
        <View style={styles.main}>
          <Text style={styles.brand}>{brand}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.price}>
            {Number(coupon) > 0 && <Text style={styles.coupon}>{coupon}%</Text>}
            {new Intl.NumberFormat('en-US').format(normal_price)}원
          </Text>
          <Text style={styles.sentence}>{sentence}</Text>
        </View>
      </View>
      <View style={styles.separator} />
      <View style={styles.notice}>
        <View>{formatText(trans.aiRecommend.tryUs, styles.noticeTxt)}</View>
      </View>
      <View style={styles.qrCont}>
        <BaseTriangleIcon
          color={ROOT.text_white}
          size={34}
          style={{
            transform: [
              {
                rotateZ: '180deg'
              }
            ],
            marginTop: 24 * SCREEN_RATIO,
            marginBottom: 32 * SCREEN_RATIO
          }}
        />
        <View
          style={{
            width: 200 * SCREEN_RATIO,
            height: 200 * SCREEN_RATIO,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
          <BaseImage
            isLocal
            source={Resources.qrBarbour}
            style={{width: 150 * SCREEN_RATIO, height: 150 * SCREEN_RATIO}}
            noBorder
          />
          <BaseImage
            isLocal
            source={Resources.sampleText}
            style={{
              height: 200 * SCREEN_RATIO,
              width: 200 * SCREEN_RATIO,
              position: 'absolute'
            }}
            noBorder
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
};

export default PopupRecommendContent;

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: 50 * SCREEN_RATIO,
    paddingVertical: 40 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.warm_grey,
    backgroundColor: ROOT.dark_grey,
    marginHorizontal: 24 * SCREEN_RATIO,
    bottom: 70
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
    backgroundColor: ROOT.gray_5c,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 48 * SCREEN_RATIO,
    borderRadius: 121 * SCREEN_RATIO,
    borderWidth: 1 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    paddingVertical: 22 * SCREEN_RATIO
  },

  noticeTxt: {
    fontFamily: FONT.pretendardBold,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 45 * SCREEN_RATIO,
    color: ROOT.primary,
    textAlign: 'center'
  },

  separator: {
    height: 1 * SCREEN_RATIO,
    width: '100%',
    backgroundColor: ROOT.text_white,
    marginTop: 102 * SCREEN_RATIO
  },

  qrCont: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24 * SCREEN_RATIO
  }
});
