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

  selectTxt: {
    fontFamily: FONT.eliceBold,
    color: ROOT.text_white,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 65 * SCREEN_RATIO,
    letterSpacing: -8,
    marginTop: 30 * SCREEN_RATIO,
    marginBottom: 25 * SCREEN_RATIO
  },

  selectTxtWhite: {
    color: ROOT.primary
  },

  note: {
    fontFamily: FONT.pretendardReg,
    fontSize: 25 * SCREEN_RATIO,
    lineHeight: 34 * SCREEN_RATIO,
    color: ROOT.text_white
  },

  browseBtn: {
    backgroundColor: ROOT.primary,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 74 * SCREEN_RATIO,
    paddingRight: 40 * SCREEN_RATIO,
    borderRadius: 74 * SCREEN_RATIO,
    marginTop: 40 * SCREEN_RATIO
  },

  browseTxt: {
    color: ROOT.black,
    fontFamily: FONT.pretendardBold,
    fontSize: 35 * SCREEN_RATIO,
    letterSpacing: -0.7,
    paddingVertical: 15 * SCREEN_RATIO
  },

  sentBtnActive: {
    backgroundColor: ROOT.primary,
    borderColor: ROOT.primary
  },

  sentTxtActive: {
    color: ROOT.black
  },

  handImg: {
    width: 302 * SCREEN_RATIO,
    height: 302 * SCREEN_RATIO
  },

  infoCont: {
    flexDirection: 'row',
    gap: 87 * SCREEN_RATIO,
    alignItems: 'flex-end'
  },

  barCodeCont: {
    marginTop: 70 * SCREEN_RATIO,
    backgroundColor: ROOT.dark_grey,
    borderRadius: 20 * SCREEN_RATIO,
    paddingTop: 34 * SCREEN_RATIO,
    paddingBottom: 50 * SCREEN_RATIO,
    alignItems: 'center',
    paddingHorizontal: 164 * SCREEN_RATIO
  },

  scan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20 * SCREEN_RATIO,
    backgroundColor: ROOT.almost_black,
    width: '100%',
    justifyContent: 'center',
    paddingVertical: 16 * SCREEN_RATIO,
    borderRadius: 68 * SCREEN_RATIO,
    marginBottom: 24 * SCREEN_RATIO
  },

  triangle: {
    transform: [{rotateZ: '180deg'}]
  },
  scanTxt: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 30 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO
  },

  code: {
    width: 231 * SCREEN_RATIO,
    height: 231 * SCREEN_RATIO
  },

  barcodes: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  deviceCont: {
    alignItems: 'center',
    gap: 22 * SCREEN_RATIO
  },

  deviceTxt: {
    fontFamily: FONT.pretendardBold,
    fontSize: 30 * SCREEN_RATIO,
    color: ROOT.text_white
  }
});

export default styles;
