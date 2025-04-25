import React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

const RobotSVG: React.FC<SvgProps> = ({style}) => (
  <Svg width="45" height="47" viewBox="0 0 45 47" fill="none" style={style}>
    <Path
      d="M8.33333 8.83333H20V5.5H5V35.5H20V32.1667H8.33333V8.83333Z"
      fill="#808080"
    />
    <Path
      d="M35 20.4999L28.3333 13.8333V18.8333H15V22.1666H28.3333V27.1666L35 20.4999Z"
      fill="#808080"
    />
  </Svg>
);

export default React.memo(RobotSVG);
