import React, {useContext, useMemo} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  backgroundGradColors,
  FONT,
  Resources,
  ROOT,
  SCREEN_RATIO,
  SVGIcons
} from '../../global';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import {AppContextType, GenericRouteType} from '../../types';
import {AppContext} from '../../app/context/AppContext';
import BaseTriangleIcon from '../../components/BaseTriangleIcon';

const HomeQR: React.FC<GenericRouteType> = ({navigation}) => {
  const {trans, setShowQRButton} = useContext<AppContextType>(AppContext);
  const onPress = () => {
    setShowQRButton(true);
    navigation.goBack();
  };
  const titleSplit = useMemo(
    () => trans.homeQR.steps.split('/'),
    [trans.homeQR.steps]
  );

  const stepSplit = useMemo(
    () => trans.homeQR.downloadNow.split('/'),
    [trans.homeQR.downloadNow]
  );

  return (
    <GradientBackgroundWrapper
      styles={styles.root}
      colors={backgroundGradColors}>
      <TouchableOpacity style={styles.topNav} onPress={onPress}>
        <SVGIcons.ArrowLeft style={styles.arrow} />
        <Text style={styles.goBackTxt}>{trans.common.goBack}</Text>
      </TouchableOpacity>
      <View style={styles.eventCont}>
        <Text style={styles.eventTxt}>{trans.common.launchEvent}</Text>
      </View>
      <View style={styles.titleCont}>
        <Text style={styles.titleTopline}>{titleSplit[0]}</Text>
        <Text style={styles.titleBottomLine}>{titleSplit[1]}</Text>
      </View>
      <View style={styles.stepCont}>
        <Text style={styles.stepTxt}>{stepSplit[0]}</Text>
        <Text style={styles.stepTxt}>{stepSplit[1]}</Text>
      </View>
      <View style={styles.qrCont}>
        <View style={styles.arrowCont}>
          <BaseTriangleIcon
            color={ROOT.text_white}
            size={18 * SCREEN_RATIO}
            style={{transform: [{rotateZ: '180deg'}]}}
          />
          <Text style={styles.arrowTxt}>{trans.homeQR.scanBarcode}</Text>
        </View>
        <View style={styles.rowCont}>
          <View style={styles.singleQR}>
            <Image source={Resources.qrAndroid} style={styles.qrImg} />
            <Text style={styles.qrText}>{trans.homeQR.forAndroid}</Text>
          </View>
          <View style={styles.singleQR}>
            <Image source={Resources.qrIphone} style={styles.qrImg} />
            <Text style={styles.qrText}>{trans.homeQR.forIphone}</Text>
          </View>
        </View>
      </View>
    </GradientBackgroundWrapper>
  );
};

export default HomeQR;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 80 * SCREEN_RATIO
  },

  topNav: {
    flexDirection: 'row'
  },

  goBackTxt: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardBold,
    fontSize: 32 * SCREEN_RATIO,
    lineHeight: 39 * SCREEN_RATIO
  },

  arrow: {
    marginRight: 20 * SCREEN_RATIO
  },

  eventCont: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    alignSelf: 'flex-start',
    marginTop: 40 * SCREEN_RATIO,
    borderRadius: 62 * SCREEN_RATIO,
    marginBottom: 25 * SCREEN_RATIO
  },

  eventTxt: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.text_white,
    paddingVertical: 13 * SCREEN_RATIO,
    paddingHorizontal: 33 * SCREEN_RATIO
  },

  titleCont: {marginBottom: 40 * SCREEN_RATIO},

  titleTopline: {
    fontFamily: FONT.eliceBold,
    color: ROOT.primary,
    fontSize: 50 * SCREEN_RATIO,
    letterSpacing: -8,
    lineHeight: 74 * SCREEN_RATIO
  },

  titleBottomLine: {
    fontFamily: FONT.eliceBold,
    color: ROOT.text_white,
    fontSize: 50 * SCREEN_RATIO,
    letterSpacing: -8,
    lineHeight: 74 * SCREEN_RATIO
  },

  stepCont: {marginBottom: 70 * SCREEN_RATIO},

  stepTxt: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.text_white,
    fontSize: 30 * SCREEN_RATIO,
    letterSpacing: -0.6 * SCREEN_RATIO,
    lineHeight: 40 * SCREEN_RATIO
  },

  qrCont: {
    backgroundColor: ROOT.dark_grey,
    marginHorizontal: 6 * SCREEN_RATIO,
    borderRadius: 20 * SCREEN_RATIO,
    paddingTop: 34 * SCREEN_RATIO,
    alignItems: 'center',
    paddingBottom: 50 * SCREEN_RATIO
  },

  arrowCont: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20 * SCREEN_RATIO,
    backgroundColor: ROOT.almost_black,
    paddingHorizontal: 97 * SCREEN_RATIO,
    borderRadius: 68 * SCREEN_RATIO,
    marginBottom: 26 * SCREEN_RATIO,
    width: 582 * SCREEN_RATIO
  },

  arrowTxt: {
    fontFamily: FONT.pretendardBold,
    fontSize: 30 * SCREEN_RATIO,
    color: ROOT.text_white,
    lineHeight: 36 * SCREEN_RATIO,
    paddingVertical: 16 * SCREEN_RATIO
  },

  rowCont: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 582 * SCREEN_RATIO
  },

  singleQR: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  qrImg: {
    width: 231 * SCREEN_RATIO,
    height: 231 * SCREEN_RATIO
  },

  qrText: {
    fontFamily: FONT.pretendardSemiBold,
    color: ROOT.text_white,
    marginTop: 20 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO
  }
});
