import {StyleSheet} from 'react-native';
import {FONT, ROOT, SCREEN_RATIO} from '../../global';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: ROOT.black,
    paddingHorizontal: 80 * SCREEN_RATIO
  },

  goBack: {
    flexDirection: 'row',
    gap: 20 * SCREEN_RATIO,
    alignItems: 'center'
  },

  goBackTxt: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardBold,
    fontSize: 32 * SCREEN_RATIO
  },

  step: {
    marginTop: 40 * SCREEN_RATIO,
    color: ROOT.text_white,
    fontFamily: FONT.pretendardBold,
    fontSize: 25 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    alignSelf: 'flex-start',
    borderRadius: 52 * SCREEN_RATIO,
    paddingHorizontal: 30 * SCREEN_RATIO,
    paddingVertical: 11 * SCREEN_RATIO
  },

  selectTxt: {
    fontFamily: FONT.eliceBold,
    color: ROOT.primary,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 65 * SCREEN_RATIO,
    letterSpacing: -8,
    marginTop: 30 * SCREEN_RATIO,
    marginBottom: 25 * SCREEN_RATIO
  },

  selectTxtWhite: {
    color: ROOT.text_white
  },

  note: {
    fontFamily: FONT.pretendardReg,
    fontSize: 25 * SCREEN_RATIO,
    lineHeight: 34 * SCREEN_RATIO,
    color: ROOT.text_white
  },

  inputCont: {
    flexDirection: 'row',
    height: 115 * SCREEN_RATIO,
    marginTop: 60 * SCREEN_RATIO,
    borderBottomColor: ROOT.warm_grey,
    borderBottomWidth: 2 * SCREEN_RATIO,
    alignItems: 'flex-end'
  },

  input: {
    flexGrow: 1,
    fontFamily: FONT.pretendardReg,
    fontSize: 40 * SCREEN_RATIO,
    lineHeight: 56 * SCREEN_RATIO,
    color: ROOT.text_white
  },

  sentBtn: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 68 * SCREEN_RATIO,
    marginBottom: 22 * SCREEN_RATIO
  },

  sendTxt: {
    color: ROOT.text_white,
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
    color: ROOT.black
  }
});

export default styles;
