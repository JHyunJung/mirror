import { StyleSheet } from 'react-native';
import { SCREEN_RATIO, ROOT, FONT } from '../../global';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 80 * SCREEN_RATIO
  },

  container: {
    flex: 1
  },

  yourStyle: {
    fontFamily: FONT.pretendardBold,
    fontSize: 35 * SCREEN_RATIO,
    color: ROOT.black,
    alignSelf: 'flex-start',
    paddingBottom: 6 * SCREEN_RATIO,
  },

  basicLook: {
    fontFamily: FONT.eliceBold,
    color: ROOT.primary,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 58 * SCREEN_RATIO,
    letterSpacing: -10,
    marginTop: 12 * SCREEN_RATIO,
    marginBottom: 12 * SCREEN_RATIO
  },

  btnContainer: {
    flexDirection: 'row',
    marginTop: 40 * SCREEN_RATIO,
    justifyContent: 'center'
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

  descCont: {
    flexDirection: 'row'
  },

  desc: {
    flexGrow: 1,
    flexDirection: 'row',
    flexWrap: 'nowrap',
    fontFamily: FONT.pretendardMed,
    fontSize: 30 * SCREEN_RATIO,
    color: ROOT.black,
    // width: '80%',
    alignSelf: 'stretch'
  },

  robot: {
    width: 55 * SCREEN_RATIO,
    height: 55 * SCREEN_RATIO,
    marginRight: 12
  },

  loadingGif: {
    width: 155 * SCREEN_RATIO,
    height: 112 * SCREEN_RATIO
  }
});

export default styles;
