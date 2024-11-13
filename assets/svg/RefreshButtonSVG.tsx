import React from 'react';
import {Path, Svg, SvgProps, G, Circle} from 'react-native-svg';
import {SCREEN_RATIO} from '../../src/global';

const RefreshButtonSVG: React.FC<SvgProps> = ({style}) => (
  <Svg
    width={93 * SCREEN_RATIO}
    height={93 * SCREEN_RATIO}
    viewBox={`0 0 93 93`}
    style={style}>
    <G>
      <Path
        d="M46.5 0A46.5 46.5 0 1 1 0 46.5 46.5 46.5 0 0 1 46.5 0z"
        fill="#fff"
      />
      <G>
        <G
          transform="translate(24 23.5)"
          strokeWidth="6px"
          stroke="#000"
          fill="#fff">
          <Circle cx="23" cy="23" r="23" stroke="none" />
          <Circle cx="23" cy="23" r="20" fill="none" />
        </G>
        <Path transform="translate(58 37.5)" fill="#fff" d="M0 0h14v14H0z" />
        <Path
          d="m0 0 12.258 9.19L0 18.381"
          transform="rotate(42 .837 98.804)"
          strokeLinejoin="round"
          strokeWidth="5px"
          fill="none"
          stroke="#000"
        />
      </G>
    </G>
  </Svg>
);

export default React.memo(RefreshButtonSVG);
