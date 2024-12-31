import React from 'react';
import {Path, Svg, SvgProps} from 'react-native-svg';
import {SCREEN_RATIO} from '../../src/global';

const CloseButtonSVG: React.FC<SvgProps> = ({style}) => (
  <Svg
    width={35 * SCREEN_RATIO}
    height={35 * SCREEN_RATIO}
    viewBox="0 0 40 39.999"
    style={style}>
    <Path
      d="m-12917.46 35.225-16.314 16.314-3.686-3.686 16.314-16.314-16.314-16.314 3.686-3.686 16.314 16.314 16.313-16.314 3.688 3.686-16.314 16.314 16.314 16.314-3.687 3.686z"
      transform="translate(12937.46 -11.539)"
      fill="#808080"
    />
  </Svg>
);

export default React.memo(CloseButtonSVG);
