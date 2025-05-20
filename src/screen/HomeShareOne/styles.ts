import {StyleSheet} from 'react-native';
import {FONT, ROOT, SCREEN_RATIO} from '../../global';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: ROOT.white,
    paddingHorizontal: 80 * SCREEN_RATIO
  },

  goBack: {
    flexDirection: 'row',
    gap: 20 * SCREEN_RATIO,
    alignItems: 'center'
  },

  goBackTxt: {
    color: ROOT.black,
    fontFamily: FONT.pretendardBold,
    fontSize: 32 * SCREEN_RATIO
  },

  step: {
    marginTop: 40 * SCREEN_RATIO,
    color: ROOT.black,
    fontFamily: FONT.pretendardBold,
    fontSize: 25 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.black,
    alignSelf: 'flex-start',
    borderRadius: 52 * SCREEN_RATIO,
    paddingHorizontal: 30 * SCREEN_RATIO,
    paddingVertical: 11 * SCREEN_RATIO
  },

  whiteTxt: {
    fontFamily: FONT.eliceBold,
    color: ROOT.black,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 65 * SCREEN_RATIO,
    letterSpacing: -12
  },

  selectTxt: {
    fontFamily: FONT.eliceBold,
    color: ROOT.primary,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 65 * SCREEN_RATIO,
    letterSpacing: -12
  },

  selectTxtWhite: {
    color: ROOT.black
  },

  note: {
    fontFamily: FONT.pretendardReg,
    fontSize: 25 * SCREEN_RATIO,
    lineHeight: 34 * SCREEN_RATIO,
    color: ROOT.black
  },

  inputCont: {
    marginTop: 60 * SCREEN_RATIO,
    justifyContent: 'space-between',
    gap: 54 * SCREEN_RATIO,
    alignItems: 'center'

    // alignItems: 'flex-end'
  },

  input: {
    fontFamily: FONT.pretendardReg,
    fontSize: 40 * SCREEN_RATIO,
    color: ROOT.black,
    borderBottomColor: ROOT.black,
    borderBottomWidth: 2 * SCREEN_RATIO,
    height: 108 * SCREEN_RATIO,
    width: 545 * SCREEN_RATIO,
    textAlign: 'center'
  },

  sentBtn: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.black,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 68 * SCREEN_RATIO,
    width: 545 * SCREEN_RATIO,
    height: 80 * SCREEN_RATIO
    // marginBottom: 22 * SCREEN_RATIO
  },

  sendTxt: {
    color: ROOT.black,
    fontFamily: FONT.pretendardBold,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO,
    paddingHorizontal: 77 * SCREEN_RATIO,
    paddingVertical: 13 * SCREEN_RATIO
  },

  sentBtnActive: {
    backgroundColor: ROOT.primary,
    borderColor: ROOT.primary
  },

  sentTxtActive: {
    color: ROOT.white
  }
});

export default styles;
