import {StyleSheet} from 'react-native';
import {
  FONT,
  ROOT,
  SCREEN_HEIGHT,
  SCREEN_RATIO,
  SCREEN_WIDTH
} from '../../global';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: ROOT.black,
    paddingHorizontal: 80 * SCREEN_RATIO,
    paddingBottom: 80 * SCREEN_RATIO
  },

  cameraCont: {
    flex: 1,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.primary,
    justifyContent: 'center'
    // borderRadius: 20 * SCREEN_RATIO
  },

  camera: {
    width: '100%',
    maxHeight: '100%',
    aspectRatio: 9 / 16
    // borderRadius: 20 * SCREEN_RATIO
    // transform: [
    //   {
    //     rotate: '-90deg'
    //   }
    // ]
  },

  photo: {
    flex: 1
    // borderRadius: 20 * SCREEN_RATIO
  },

  cameraTimeout: {
    borderColor: ROOT.primary
  },

  timeOutCont: {
    position: 'absolute',
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    zIndex: 9999,
    alignItems: 'center'
  },

  backDrop: {
    position: 'absolute',
    height: SCREEN_HEIGHT - 95.5,
    width: SCREEN_WIDTH,
    backgroundColor: ROOT.black,
    opacity: 0.8
  },

  analyzeCont: {
    marginTop: 255 * SCREEN_RATIO,
    alignSelf: 'center',
    // width: 648 * SCREEN_RATIO,
    // height: 121 * SCREEN_RATIO,
    justifyContent: 'center',
    alignItems: 'center'
  },

  analyseTxt: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardBold,
    fontSize: 45 * SCREEN_RATIO
  },

  spinner: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 999
  }
});

export default styles;
