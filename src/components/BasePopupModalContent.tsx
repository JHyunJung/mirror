import React, {useCallback} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// import * as Sentry from '@sentry/react-native'
import {FONT, ROOT, SCREEN_RATIO} from '../global';
import {Translation} from '../types';
import {formatText} from '../utils/node';
interface Props {
  text: string;
  trans: Translation;
  defaultAction: () => void;
}

const BasePopupModalContent: React.FC<Props> = ({
  text,
  trans,
  defaultAction
}) => {
  const onPress = useCallback(() => defaultAction(), [defaultAction]);

  const renderButtons = useCallback(() => {
    return (
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{trans.common.check}</Text>
      </TouchableOpacity>
    );
  }, [onPress, trans.common.check]);

  return (
    <View style={styles.root}>
      <View style={styles.txtCont}>{formatText(text, styles.text)}</View>
      {renderButtons()}
    </View>
  );
};

export default BasePopupModalContent;

const styles = StyleSheet.create({
  root: {
    backgroundColor: ROOT.grey_dark,
    // justifyContent: 'center',
    // alignItems: 'center',
    borderRadius: 71 * SCREEN_RATIO,
    width: 740 * SCREEN_RATIO,
    alignSelf: 'center',
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.warm_grey
  },

  text: {
    fontFamily: FONT.pretendardMed,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 40 * SCREEN_RATIO,
    color: ROOT.text_white,
    textAlign: 'center'
  },

  txtCont: {
    // justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 70 * SCREEN_RATIO,
    paddingBottom: 25 * SCREEN_RATIO
  },

  button: {
    borderTopColor: ROOT.warm_grey,
    borderTopWidth: 2 * SCREEN_RATIO,
    width: '100%'
  },

  buttonText: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.primary,
    fontSize: 40 * SCREEN_RATIO,
    textAlign: 'center',
    paddingVertical: 42 * SCREEN_RATIO
  }
});
