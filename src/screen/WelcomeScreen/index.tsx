import React, {useContext} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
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
import {AppContextType, GenericRouteType} from '../../types';
import {AppContext} from '../../app/context/AppContext';

const WelcomeScreen: React.FC<GenericRouteType> = ({navigation}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const onPress = () => navigation.navigate(ScenceKey.TabNavigator);

  return (
    <GradientBackgroundWrapper
      styles={styles.root}
      colors={backgroundGradColors}>
      <View style={styles.main}>
        <View style={styles.header}>
          <Image
            source={Resources.freeGift}
            style={styles.freeGift}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.aiText}>
          <Text style={styles.justAITxt}>AI</Text>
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
      <Image
        style={styles.img}
        source={Resources.welcomeScreen}
        resizeMode="contain"
      />
    </GradientBackgroundWrapper>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  root: {
    paddingTop: 127 * SCREEN_RATIO,
    flex: 1,
    justifyContent: 'space-between'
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
    letterSpacing: -15 * SCREEN_RATIO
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
    letterSpacing: -15 * SCREEN_RATIO
  },

  descCont: {
    marginTop: 40 * SCREEN_RATIO
  },

  description: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.text_white,
    fontSize: 35 * SCREEN_RATIO,
    lineHeight: 53 * SCREEN_RATIO
  },

  // eslint-disable-next-line react-native/no-color-literals
  button: {
    // flex: 1,
    backgroundColor: 'rgba(255, 255 ,255 , 0.2)',
    alignItems: 'center',
    marginTop: 70 * SCREEN_RATIO,
    borderRadius: 84 * SCREEN_RATIO
  },

  btnText: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.primary,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO,
    paddingVertical: 24 * SCREEN_RATIO
  }
});
