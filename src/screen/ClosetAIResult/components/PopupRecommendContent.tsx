import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {ItemRecommendObj, Translation} from '../../../types';
import {
  FONT,
  hitSlop,
  Resources,
  ROOT,
  SCREEN_RATIO,
  sentimentMapping,
  SVGIcons
} from '../../../global';
import BaseImage from '../../../components/BaseImage';
import {formatText} from '../../../utils/node';
import {SentimentKeys} from '../../HomeScreen';

interface Props {
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  data: ItemRecommendObj | null;
  trans: Translation;
  sentiment: string;
}

const PopupRecommendContent: React.FC<Props> = ({
  setModal,
  data,
  trans,
  sentiment
}) => {
  const handleClose = () => setModal(false);

  if (!data) {
    return null;
  }

  const {
    image_link,
    title,
    sentence,
    category_name3,
    category_name4,
    coupon,
    normal_price
  } = data;

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.step}>{trans.aiRecommend.step4}</Text>
        <TouchableOpacity hitSlop={hitSlop} onPress={handleClose}>
          <SVGIcons.CloseButtonSVG />
        </TouchableOpacity>
      </View>
      <View style={styles.main}>
        <View style={styles.leftSection}>
          <View style={styles.sentimentCont}>
            <Text style={styles.sentimentTxt}>
              {sentimentMapping[sentiment.toUpperCase() as SentimentKeys]}
            </Text>
            <Text style={styles.enjoyTxt}>{trans.aiRecommend.enjoy}</Text>
          </View>
          <View style={styles.customerCont}>
            <Text style={styles.customerTxt}>{trans.aiRecommend.customer}</Text>
            <Text style={styles.itemType}>
              {category_name3 || category_name4 || '왁스 자켓'}
            </Text>
          </View>
          <Text style={styles.sentence}>{sentence}</Text>
        </View>
        <View style={styles.rightSection}>
          <BaseImage source={image_link} style={styles.img} />
          <View style={styles.itemDetail}>
            <Text style={styles.brand}>Barbour</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.price}>
              {Number(coupon) > 0 && (
                <Text style={styles.coupon}>{coupon}</Text>
              )}
              {new Intl.NumberFormat('en-US').format(normal_price)}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.notice}>
        <View>{formatText(trans.aiRecommend.tryUs, styles.noticeTxt)}</View>
      </View>
      <Image source={Resources.sentimentMap} style={styles.map} />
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
    color: ROOT.text_white,
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 25 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    borderRadius: 52 * SCREEN_RATIO,
    alignSelf: 'flex-start',
    paddingHorizontal: 31 * SCREEN_RATIO,
    paddingVertical: 10 * SCREEN_RATIO
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 38 * SCREEN_RATIO
  },

  main: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  sentence: {
    maxWidth: '100%',
    marginTop: 41 * SCREEN_RATIO,
    color: ROOT.text_white,
    fontFamily: FONT.pretendardReg,
    fontSize: 23 * SCREEN_RATIO,
    lineHeight: 35 * SCREEN_RATIO
  },

  leftSection: {
    flexGrow: 1,
    // flexWrap: 'wrap',
    maxWidth: '70%'
  },

  rightSection: {
    flexShrink: 1
  },

  sentimentCont: {
    flexDirection: 'row'
  },

  img: {
    width: 196 * SCREEN_RATIO,
    height: 241 * SCREEN_RATIO,
    borderRadius: 5 * SCREEN_RATIO
  },

  sentimentTxt: {
    backgroundColor: ROOT.primary,
    maxHeight: 60 * SCREEN_RATIO,
    marginRight: 10 * SCREEN_RATIO,
    fontFamily: FONT.timelessBold,
    color: ROOT.black,
    textTransform: 'capitalize',
    fontSize: 40 * SCREEN_RATIO,
    lineHeight: 53 * SCREEN_RATIO,
    paddingVertical: 3 * SCREEN_RATIO,
    paddingHorizontal: 23 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO
  },

  enjoyTxt: {
    fontFamily: FONT.eliceRegular,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 65 * SCREEN_RATIO,
    color: ROOT.text_white,
    letterSpacing: -5
  },

  customerCont: {
    marginTop: 16 * SCREEN_RATIO,
    flexDirection: 'row',
    alignItems: 'center'
  },

  customerTxt: {
    fontFamily: FONT.eliceBold,
    fontSize: 45 * SCREEN_RATIO,
    color: ROOT.text_white,
    letterSpacing: -8,
    marginRight: 26 * SCREEN_RATIO
  },

  itemType: {
    fontFamily: FONT.eliceBold,
    color: ROOT.primary,
    fontSize: 38 * SCREEN_RATIO,
    lineHeight: 59 * SCREEN_RATIO,
    letterSpacing: -8,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.primary,
    paddingHorizontal: 21 * SCREEN_RATIO,
    paddingTop: 3 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO
  },

  itemDetail: {
    marginTop: 9 * SCREEN_RATIO
  },

  brand: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.text_white,
    fontSize: 20 * SCREEN_RATIO,
    lineHeight: 26 * SCREEN_RATIO
  },

  title: {
    maxWidth: 196 * SCREEN_RATIO,
    flexWrap: 'wrap',
    fontFamily: FONT.pretendardMed,
    color: ROOT.text_white,
    fontSize: 20 * SCREEN_RATIO,
    lineHeight: 26 * SCREEN_RATIO,
    marginTop: 2 * SCREEN_RATIO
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
    marginTop: 40 * SCREEN_RATIO,
    borderRadius: 121 * SCREEN_RATIO,
    borderWidth: 2,
    borderColor: ROOT.warm_grey,
    paddingVertical: 22 * SCREEN_RATIO
  },

  noticeTxt: {
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 38 * SCREEN_RATIO,
    color: ROOT.primary,
    textAlign: 'center'
  },

  map: {
    alignSelf: 'center',
    width: 579 * SCREEN_RATIO,
    height: 437 * SCREEN_RATIO,
    marginTop: 40 * SCREEN_RATIO
  }
});
