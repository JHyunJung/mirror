import {StyleSheet} from 'react-native';
import {SCREEN_RATIO, ROOT, FONT} from '../../global';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 80 * SCREEN_RATIO,
    backgroundColor: ROOT.black
  },

  container: {
    flex: 1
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

  yourStyle: {
    fontFamily: FONT.eliceRegular,
    fontSize: 35 * SCREEN_RATIO,
    color: ROOT.text_white,
    letterSpacing: -4,
    borderBottomColor: ROOT.text_white,
    borderBottomWidth: 1,
    alignSelf: 'flex-start',
    paddingBottom: 6 * SCREEN_RATIO,
    marginTop: 20 * SCREEN_RATIO
  },

  basicLook: {
    fontFamily: FONT.eliceBold,
    color: ROOT.primary,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 65 * SCREEN_RATIO,
    letterSpacing: -8,
    marginTop: 12 * SCREEN_RATIO
  },

  btnContainer: {
    flexDirection: 'row',
    marginTop: 20 * SCREEN_RATIO
  },

  leftBtn: {
    marginRight: 20 * SCREEN_RATIO
  },

  main: {
    flexGrow: 1,
    marginTop: 40 * SCREEN_RATIO,
    marginBottom: 73 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO
  },

  backBtn: {
    flexDirection: 'row',
    gap: 20 * SCREEN_RATIO,
    alignItems: 'center',
    marginBottom: 33 * SCREEN_RATIO
  },

  goBack: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardBold,
    fontSize: 32 * SCREEN_RATIO
  },

  descCont: {
    flexDirection: 'row'
  },

  desc: {
    flexGrow: 1,
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 30 * SCREEN_RATIO,
    color: ROOT.text_white,
    width: '100%',
    textAlign: 'justify'
  },

  robot: {
    width: 55 * SCREEN_RATIO,
    height: 55 * SCREEN_RATIO,
    marginRight: 12
    // flexShrink: 1
  }
});

export default styles;
