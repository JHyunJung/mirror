import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Translation } from '../../../types';
import { FONT, ROOT, SCREEN_RATIO, SCREEN_WIDTH } from '../../../global';
import BaseImage from '../../../components/BaseImage';
import GIFS from '../../../../assets/gif';
import FastImage from 'react-native-fast-image';

interface Props {
  trans: Translation;
  timeLeft: number;
}

const TextComponent: React.FC<Props> = ({ trans, timeLeft }) => {
  const guideTxt = useMemo(
    () => trans.homeCamera.detail.split('/'),
    [trans.homeCamera.detail]
  );

  const instruction = useMemo(
    () => trans.homeCamera.instruction.split('/'),
    [trans.homeCamera.instruction]
  );
  if (timeLeft < 6 && timeLeft > 0) {
    return (
      <View style={styles.numberCont}>
        <FastImage source={GIFS.countDown} style={styles.counting} resizeMode='contain' />
      </View>
    );
  }

  if (!timeLeft) {
    return null
  }

  return (
    <View style={styles.container}>
      <View style={styles.root}>
        <Text style={styles.guideDesc}>
          곧 촬영이 시작돼요!
        </Text>
        <Text style={styles.guideDesc}>
          <Text style={styles.guideGreen}>전신</Text>
          이 보이도록 서주세요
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
    borderColor: ROOT.primary,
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

  backDrop: {
    position: 'absolute',
    width: SCREEN_WIDTH - 200,
    backgroundColor: ROOT.green_deep,
    height: 393 * SCREEN_RATIO,
    opacity: 0.8,
    borderRadius: 40 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.primary
  },

  guide: {
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 25 * SCREEN_RATIO,
    color: ROOT.text_white,
    letterSpacing: -0.5,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    paddingHorizontal: 30 * SCREEN_RATIO,
    paddingVertical: 8 * SCREEN_RATIO,
    borderRadius: 52 * SCREEN_RATIO
  },

  guideDesc: {
    fontFamily: FONT.eliceBold,
    fontSize: 45 * SCREEN_RATIO,
    color: ROOT.text_white,
    letterSpacing: -15,
    marginTop: 15 * SCREEN_RATIO,
    lineHeight: 54 * SCREEN_RATIO
  },

  guideGreen: {
    color: ROOT.primary
  },

  instruction: {
    fontFamily: FONT.pretendardReg,
    fontSize: 30 * SCREEN_RATIO,
    color: ROOT.text_white,
    letterSpacing: -0.6
  },

  numberCont: {
    zIndex: 99,
    position: 'absolute',
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },

  number: {
    width: 90 * SCREEN_RATIO,
    height: 90 * SCREEN_RATIO,
    borderRadius: 90 * SCREEN_RATIO,
    backgroundColor: ROOT.primary,
    alignItems: 'center',
    justifyContent: 'center'
  },

  numberTxt: {
    fontFamily: FONT.pretendardBold,
    fontSize: 35 * SCREEN_RATIO,
    color: ROOT.black
  },

  step2: {
    position: 'absolute',
    top: 40 * SCREEN_RATIO,
    left: 40 * SCREEN_RATIO,
    color: ROOT.primary,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.primary,
    paddingHorizontal: 31 * SCREEN_RATIO,
    paddingVertical: 10 * SCREEN_RATIO,
    borderRadius: 52 * SCREEN_RATIO,
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 25 * SCREEN_RATIO,
    letterSpacing: -0.5
  },

  counting: {
    width: 262 * SCREEN_RATIO,
    height: 262 * SCREEN_RATIO,
  }
});
