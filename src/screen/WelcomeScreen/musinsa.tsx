import React, {useContext} from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import {
  backgroundGradColors,
  FONT,
  Resources,
  ROOT,
  ScenceKey, SCREEN_HEIGHT,
  SCREEN_RATIO,
  SCREEN_WIDTH
} from '../../global';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import {AppContextType, GenericRouteType} from '../../types';
import {AppContext} from '../../app/context/AppContext';
import FastImage from 'react-native-fast-image';

const WelcomeScreenMusinsa: React.FC<GenericRouteType> = ({navigation}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const onPress = () => navigation.navigate(ScenceKey.TabNavigator);



  return (
    <GradientBackgroundWrapper
      styles={styles.root}
      colors={backgroundGradColors}>

      <ImageBackground source={Resources.welcomeMusinsa}>
        <FastImage
          style={styles.img}
          resizeMode="contain"
        />
      </ImageBackground>
      {/*<TouchableOpacity style={styles.button} onPress={onPress}>*/}
      {/*  <Text style={styles.btnText}>{trans.welcome.button}</Text>*/}
      {/*</TouchableOpacity>*/}
    </GradientBackgroundWrapper>
  );
};

export default WelcomeScreenMusinsa;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: ROOT.white,
  },

  main: {
    position: 'absolute',
    zIndex: 99999,
    top: 500 * SCREEN_RATIO,
    alignSelf: 'center',
    paddingHorizontal: 70 * SCREEN_RATIO
  },

  inner: {
    textAlign: 'center'
  },

  img: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    paddingBottom: 100 * SCREEN_RATIO,
  },

  aiText: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.black,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 80 * SCREEN_RATIO,
    // letterSpacing: -12 * SCREEN_RATIO,
    textAlign: 'center'
  },

  smartTxt: {
    fontFamily: FONT.eliceBold,
    color: ROOT.black,
    fontSize: 60 * SCREEN_RATIO,
    lineHeight: 87 * SCREEN_RATIO,
    letterSpacing: -18 * SCREEN_RATIO,
    textAlign: 'center'
  },

  descCont: {
    marginTop: 40 * SCREEN_RATIO,
    textAlign: 'center'
  },

  description: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.black,
    fontSize: 35 * SCREEN_RATIO,
    lineHeight: 53 * SCREEN_RATIO,
    textAlign: 'center'
  },

  button: {
    // flex: 1,
    position: 'absolute',
    bottom: 20,
    backgroundColor: ROOT.primary,
    alignItems: 'center',
    marginTop: 70 * SCREEN_RATIO,
    borderRadius: 84 * SCREEN_RATIO,
    width: 200 * SCREEN_RATIO,
    alignSelf: 'center'
  },

  btnText: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.white,
    fontSize: 20 * SCREEN_RATIO,
    lineHeight: 30 * SCREEN_RATIO,
    paddingVertical: 30 * SCREEN_RATIO
  }
});
