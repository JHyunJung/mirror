import React from 'react';
import {Path, Svg, SvgProps} from 'react-native-svg';
import {SCREEN_RATIO} from '../../src/global';

interface Props extends SvgProps {
  width?: number;
  height?: number;
}

const ArrowLeft: React.FC<Props> = ({
  style,
  width = 52 * SCREEN_RATIO,
  height = 39 * SCREEN_RATIO
}) => (
  <Svg width={width} height={height} viewBox="0 0 50 37" style={style}>
    <Path
      d="m-11742.039-2.106 3.472 3.363-12.931 12.524h40.36v4.778h-40.821l13.392 12.972-3.472 3.363-19.1-18.5z"
      transform="translate(11761.138 2.106)"
      fill="#fff"
    />
  </Svg>
);

export default React.memo(ArrowLeft);
