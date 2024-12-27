import { StyleSheet } from 'react-native';
import { SCREEN_RATIO, ROOT, FONT } from '../../global';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 80 * SCREEN_RATIO
  },

  container: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    borderRadius: 20 * SCREEN_RATIO,
    paddingTop: 40 * SCREEN_RATIO
  },

  step: {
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
    letterSpacing: -15,
    // marginTop: 30 * SCREEN_RATIO,
    // marginBottom: 25 * SCREEN_RATIO,
    textAlign: 'center'
  },

  selectTxtWhite: {
    color: ROOT.text_white
  },

  description: {
    fontFamily: FONT.pretendardReg,
    fontSize: 25 * SCREEN_RATIO,
    lineHeight: 34 * SCREEN_RATIO,
    color: ROOT.text_white
  },

  header: {
    borderBottomColor: ROOT.warm_grey,
    borderBottomWidth: 1 * SCREEN_RATIO,
    paddingHorizontal: 40 * SCREEN_RATIO,
    paddingBottom: 40 * SCREEN_RATIO
  },

  optionCont: {
    paddingHorizontal: 40 * SCREEN_RATIO,
    paddingBottom: 40 * SCREEN_RATIO,
    paddingTop: 60 * SCREEN_RATIO
  },

  optionTxt: {
    fontFamily: FONT.pretendardBold,
    fontSize: 38 * SCREEN_RATIO,
    color: ROOT.text_white,
    marginBottom: 35 * SCREEN_RATIO
  },

  aiBtn: {
    backgroundColor: ROOT.primary,
    width: '100%',
    alignItems: 'center',
    marginTop: 55 * SCREEN_RATIO,
    borderRadius: 93 * SCREEN_RATIO
  },

  aiBtnTxt: {
    fontFamily: FONT.pretendardBold,
    fontSize: 40 * SCREEN_RATIO,
    color: ROOT.black,
    letterSpacing: -0.8,
    lineHeight: 48 * SCREEN_RATIO,
    paddingVertical: 22 * SCREEN_RATIO
  },

  noticeCont: {
    marginTop: 80 * SCREEN_RATIO,
    alignSelf: 'center',
    backgroundColor: ROOT.gray45,
    padding: 40 * SCREEN_RATIO,
    borderRadius: 152 * SCREEN_RATIO
  },

  noticeText: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 24 * SCREEN_RATIO,
    textAlign: 'center',
    lineHeight: 36 * SCREEN_RATIO
  }
});

export default styles;
