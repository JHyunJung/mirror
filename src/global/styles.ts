import {Dimensions} from 'react-native';

export const {width, height} = Dimensions.get('window');
export const SCREEN_WIDTH = width < height ? width : height;
export const SCREEN_HEIGHT = width < height ? height : width;
export const SCREEN_RATIO = 2 / (1080 / SCREEN_WIDTH + 1920 / SCREEN_HEIGHT);

export const ROOT = {
  primary: 'rgb(26, 27, 31)',
  text_white: '#ffffff',
  white: '#eceaea',
  black: '#000',
  warm_grey: '#808080',
  blue_deep: '#071630',
  blue_grey: '#40C472',
  red: '#de0b0b',
  grey: '#333333',
  dark_grey: '#232526',
  almost_black: '#0b0d0d',
  greyish_brown: '#585858',
  green_deep: '#0C2115',
  pale_green: '#3A5341',
  grey_dark: '#333333',
  slate_grey: '#595b5d',
  almost_white: '#e8e8e8',
  gray_5c: '#5C5C5C',
  gray45: '#45474E',
  grey70: '#707074',
  greyDe: '#DEDEDE',
  oceanBlue: '#007AFF',
};

export const FONT = {
  pretendardVar: 'PretendardVariable',
  pretendardBold: 'Pretendard-Bold',
  pretendardXBold: 'Pretendard-ExtraBold',
  pretendardXLight: 'Pretendard-ExtraLight',
  pretendardLight: 'Pretendard-Light',
  pretendardMed: 'Pretendard-Medium',
  pretendardReg: 'Pretendard-Regular',
  pretendardSemiBold: 'Pretendard-SemiBold',
  pretendardThin: 'Pretendard-Thin',
  timelessBold: 'Timeless-Bold',
  timelessNormal: 'Timeless',
  eliceBold: 'Elice_Bold',
  eliceRegular: 'Elice_Regular'
};

export const backgroundGradColors = [
  ROOT.white,
  ROOT.white,
  ROOT.white,
  ROOT.almost_white
];

export const hitSlop = {
  top: 20 * SCREEN_RATIO,
  bottom: 20 * SCREEN_RATIO,
  left: 20 * SCREEN_RATIO,
  right: 20 * SCREEN_RATIO
};
export const modalOpacity = 0.7;
