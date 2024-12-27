import React, { useContext } from 'react';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  backgroundGradColors,
  FONT,
  Resources,
  ROOT,
  ScenceKey,
  SCREEN_RATIO,
  SCREEN_WIDTH
} from '../../global';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import { AppContextType, GenericRouteType } from '../../types';
import { AppContext } from '../../app/context/AppContext';
import GIFS from '../../../assets/gif';
import FastImage from 'react-native-fast-image';

const WelcomeScreen: React.FC<GenericRouteType> = ({ navigation }) => {
  const { trans } = useContext<AppContextType>(AppContext);
  const onPress = () => navigation.navigate(ScenceKey.TabNavigator);

  return (
    <GradientBackgroundWrapper
      styles={styles.root}
      colors={backgroundGradColors}>
      <View style={styles.main}>
        <Text style={styles.aiText}>
          {trans.welcome.ai}
        </Text>
        <Text style={styles.smartTxt}>{trans.welcome.smart}</Text>
        <View style={styles.descCont}>
          {trans.welcome.specialGift.split('/').map(txt => (
            <Text key={txt} style={styles.description}>
              {txt}
            </Text>
          ))}
        </View>
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text style={styles.btnText}>{trans.welcome.button}</Text>
        </TouchableOpacity>
      </View>
      <ImageBackground source={Resources.welcomeBG}>
        <FastImage
          style={styles.img}
          source={GIFS.welcome}
          resizeMode="contain"
        /></ImageBackground>
    </GradientBackgroundWrapper>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  root: {
    paddingTop: 127 * SCREEN_RATIO,
    flex: 1,
    justifyContent: 'center'
  },

  main: {
    paddingHorizontal: 70 * SCREEN_RATIO
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginBottom: 27 * SCREEN_RATIO
  },

  img: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH
  },

  freeGift: {
    width: 443 * SCREEN_RATIO,
    height: 65 * SCREEN_RATIO
  },

  aiText: {
    fontFamily: FONT.eliceBold,
    color: ROOT.primary,
    fontSize: 55 * SCREEN_RATIO,
    lineHeight: 80 * SCREEN_RATIO,
    letterSpacing: -15 * SCREEN_RATIO,
    textAlign: 'center'
  },

  justAITxt: {
    fontFamily: FONT.pretendardBold,
    letterSpacing: 0,
    fontSize: 62 * SCREEN_RATIO
  },

  smartTxt: {
    fontFamily: FONT.eliceBold,
    color: ROOT.text_white,
    fontSize: 60 * SCREEN_RATIO,
    lineHeight: 87 * SCREEN_RATIO,
    letterSpacing: -20 * SCREEN_RATIO,
    textAlign: 'center'
  },

  descCont: {
    marginTop: 40 * SCREEN_RATIO,
    textAlign: 'center'
  },

  description: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.text_white,
    fontSize: 35 * SCREEN_RATIO,
    lineHeight: 53 * SCREEN_RATIO,
    textAlign: 'center'
  },

  // eslint-disable-next-line react-native/no-color-literals
  button: {
    // flex: 1,
    backgroundColor: ROOT.primary,
    alignItems: 'center',
    marginTop: 70 * SCREEN_RATIO,
    borderRadius: 84 * SCREEN_RATIO,
    width: 545 * SCREEN_RATIO,
    alignSelf: 'center'
  },

  btnText: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.black,
    fontSize: 40 * SCREEN_RATIO,
    lineHeight: 60 * SCREEN_RATIO,
    paddingVertical: 30 * SCREEN_RATIO
  }
});
