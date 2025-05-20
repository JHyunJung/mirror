import {StyleSheet} from 'react-native';
import {FONT, ROOT, SCREEN_RATIO} from '../../global';

const styles = StyleSheet.create({
  root: {flex: 1, padding: 120 * SCREEN_RATIO},
  title: {
    fontFamily: FONT.eliceBold,
    color: ROOT.black,
    fontSize: 55 * SCREEN_RATIO,
    lineHeight: 80 * SCREEN_RATIO,
    letterSpacing: -8
  },
  description: {
    marginTop: 40 * SCREEN_RATIO
  },
  adminNote: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.black,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 40 * SCREEN_RATIO,
    letterSpacing: -0.6,
    marginBottom: 20 * SCREEN_RATIO
  },

  input: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.black,
    marginTop: 40 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO,
    paddingHorizontal: 25 * SCREEN_RATIO,
    color: ROOT.black,
    fontFamily: FONT.pretendardMed,
    letterSpacing: -0.6
  },

  button: {
    backgroundColor: ROOT.primary,
    marginTop: 80 * SCREEN_RATIO,
    borderRadius: 93 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.primary
  },

  buttonInactive: {
    backgroundColor: undefined,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.black
  },

  buttonTxt: {
    textAlign: 'center',
    fontFamily: FONT.pretendardBold,
    fontSize: 40 * SCREEN_RATIO,
    lineHeight: 48 * SCREEN_RATIO,
    color: ROOT.white,
    paddingVertical: 22 * SCREEN_RATIO,
    letterSpacing: -0.6
  },

  inputActive: {
    borderColor: ROOT.primary
  },

  invalid: {
    borderColor: ROOT.red
  },

  errorTxt: {
    color: ROOT.red,
    fontFamily: FONT.pretendardMed,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO,
    letterSpacing: -0.6,
    marginTop: 12 * SCREEN_RATIO,
    marginLeft: 25 * SCREEN_RATIO
  },

  btnTxtInactive: {
    color: ROOT.black
  }
});

export default styles;
