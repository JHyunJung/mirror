import {SCREEN_RATIO} from '../global';

export const getBtmLineTopRT = (
  btmMeasures: {
    x: number;
    y: number;
    width: number;
    height: number;
  },
  lineTop: number,
  boxTop: number,
  bottomHeight: number
) => {
  const {y, height} = btmMeasures;

  if (boxTop + bottomHeight > y && boxTop + bottomHeight < y + height) {
    return bottomHeight - 50;
  }

  if (boxTop > y) {
    return bottomHeight / 2;
  }

  if (lineTop < y) {
    return bottomHeight - 50;
  }

  if (lineTop > (height - 40) * SCREEN_RATIO) {
    return (height - 40) * SCREEN_RATIO;
  }

  return lineTop;
};
