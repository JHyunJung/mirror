import React from 'react';
import {Path, Svg, SvgProps, G} from 'react-native-svg';

interface Props extends SvgProps {
  size?: number;
}

const UpSVG: React.FC<Props> = ({style, size = 39}) => (
  <Svg width={size} height={size} viewBox="0 0 39 39" style={style}>
    <G>
      <Path
        d="M6.978 25.8a2 2 0 0 1-2-2v-5.93H2.092a2 2 0 0 1-1.606-3.189L10.8.777a2 2 0 0 1 3.212 0l10.318 13.9a2 2 0 0 1-1.606 3.191h-2.882V23.8a2 2 0 0 1-2 2z"
        transform="translate(6.912 7.031)"
        fill="#fff"
      />
      <Path data-name="Rectangle 3790" fill="none" d="M0 0h39v39H0z" />
    </G>
  </Svg>
);

export default React.memo(UpSVG);
