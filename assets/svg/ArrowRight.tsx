import React from 'react';
import {Path, Svg, SvgProps, G} from 'react-native-svg';

interface Props extends SvgProps {
  size?: number;
  color?: string;
}

const ArrowRight: React.FC<Props> = ({style, color = '#fff', size = 72}) => (
  <Svg width={size} height={size} viewBox="0 0 72 72" style={style}>
    <G>
      <G>
        <Path
          d="m733.609 550 16.4 12.3-16.4 12.3"
          transform="translate(-697.609 -526)"
          stroke={color}
          strokeWidth="3.5px"
          fill="none"
        />
        <Path
          transform="translate(20 36.297)"
          stroke={color}
          strokeWidth="3.5px"
          fill="none"
          d="M0 0h32"
        />
      </G>
      <Path fill="none" d="M0 0h72v72H0z" />
    </G>
  </Svg>
);

export default React.memo(ArrowRight);
