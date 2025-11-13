import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Translation} from '../../../types';
import {FONT, ROOT, SCREEN_RATIO, SCREEN_WIDTH} from '../../../global';
import GIFS from '../../../../assets/gif';
import FastImage from 'react-native-fast-image';

interface Props {
  trans: Translation;
  timeLeft: number;
}

const TextComponent: React.FC<Props> = ({timeLeft}) => {
  if (timeLeft < 4 && timeLeft > 0) {
    return (
      <View style={styles.numberCont}>
        <FastImage
          source={GIFS.countDown}
          style={styles.counting}
          resizeMode="contain"
        />
      </View>
    );
  }

  if (!timeLeft) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.root}>
        <Text style={styles.guideDesc}>곧    촬  영  이     시  작  돼  요  !</Text>
        <Text style={styles.guideDesc}>
          <Text style={styles.guideGreen}>전  신  </Text>이     보  이  도  록     서  주  세  요
        </Text>
      </View>
    </View>
  );
};

export default TextComponent;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    // borderRadius: 20 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    position: 'absolute',
    alignItems: 'center',
    zIndex: 999
  },

  root: {
    width: SCREEN_WIDTH - 150 * SCREEN_RATIO,
    height: 393 * SCREEN_RATIO,
    top: '25%',
    justifyContent: 'center',
    alignItems: 'center'
  },

  guideDesc: {
    fontFamily: FONT.eliceBold,
    fontSize: 45 * SCREEN_RATIO,
    color: ROOT.white,
    letterSpacing: -15,
    marginTop: 15 * SCREEN_RATIO,
    lineHeight: 54 * SCREEN_RATIO
  },

  guideGreen: {
    color: ROOT.oceanBlue
  },

  numberCont: {
    zIndex: 99,
    position: 'absolute',
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },

  counting: {
    width: 262 * SCREEN_RATIO,
    height: 262 * SCREEN_RATIO
  }
});
