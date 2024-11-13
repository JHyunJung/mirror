import {StyleSheet} from 'react-native';
import {FONT, ROOT, SCREEN_RATIO} from '../../global';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 80 * SCREEN_RATIO
  },

  todayCont: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    alignSelf: 'flex-start',
    borderRadius: 52 * SCREEN_RATIO
  },

  tag: {
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 25 * SCREEN_RATIO,
    color: ROOT.text_white,
    lineHeight: 30 * SCREEN_RATIO,
    paddingHorizontal: 30 * SCREEN_RATIO,
    paddingVertical: 11 * SCREEN_RATIO
  },

  todayTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10 * SCREEN_RATIO,
    marginTop: 32 * SCREEN_RATIO
  },

  todayTxt: {
    color: ROOT.text_white,
    fontFamily: FONT.eliceRegular,
    fontSize: 45 * SCREEN_RATIO,
    letterSpacing: -5
  },

  trendTxt: {
    color: ROOT.primary,
    borderColor: ROOT.primary,
    borderWidth: 2 * SCREEN_RATIO,
    paddingHorizontal: 23 * SCREEN_RATIO,
    paddingVertical: 3 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO,
    fontFamily: FONT.timelessBold,
    fontSize: 40 * SCREEN_RATIO,
    lineHeight: 53 * SCREEN_RATIO,
    textTransform: 'capitalize'
  },

  popularTxt: {
    fontFamily: FONT.eliceBold,
    color: ROOT.text_white,
    marginTop: 16 * SCREEN_RATIO,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 65 * SCREEN_RATIO,
    letterSpacing: -8
  },

  aiBtn: {
    backgroundColor: ROOT.primary,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 64 * SCREEN_RATIO,
    paddingRight: 40 * SCREEN_RATIO,
    borderRadius: 72 * SCREEN_RATIO,
    marginTop: 40 * SCREEN_RATIO
  },

  aiText: {
    fontFamily: FONT.pretendardBold,
    fontSize: 35 * SCREEN_RATIO,
    lineHeight: 42 * SCREEN_RATIO,
    color: ROOT.black,
    letterSpacing: -0.7
  },
  arrowSVG: {},

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  genderCont: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    marginTop: 60 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO,
    height: 70 * SCREEN_RATIO,
    flexDirection: 'row'
  },

  genderBtn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  genderBtnActive: {
    backgroundColor: ROOT.text_white
  },

  genderTxt: {
    fontFamily: FONT.pretendardMed,
    fontSize: 35 * SCREEN_RATIO,
    color: ROOT.text_white
  },

  genderTxtActive: {
    color: ROOT.black
  }
});

export default styles;
