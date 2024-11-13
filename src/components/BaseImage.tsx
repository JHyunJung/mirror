import React, {useMemo} from 'react';
import {ImageStyle, StyleProp, StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image';
import {ROOT, SCREEN_HEIGHT, SCREEN_RATIO} from '../global/styles';

interface Props {
  source: string | number;
  style: StyleProp<ImageStyle>;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
  noBorder?: boolean;
  isLocal?: boolean;
}

const BaseImage: React.FC<Props> = ({
  source,
  style,
  resizeMode,
  noBorder,
  isLocal
}) => {
  const mode = useMemo(() => {
    if (resizeMode) {
      switch (resizeMode) {
        case 'center':
          return FastImage.resizeMode.center;
        case 'contain':
          return FastImage.resizeMode.contain;
        case 'stretch':
          return FastImage.resizeMode.stretch;
        case 'cover':
          return FastImage.resizeMode.cover;
      }
    }
  }, [resizeMode]);

  return (
    <FastImage
      source={isLocal ? source : {uri: source}}
      removeClippedSubviews
      shouldRasterizeIOS
      style={[!noBorder && styles.root, style]}
      resizeMode={mode ? mode : undefined}
    />
  );
};

export default React.memo(BaseImage);

const styles = StyleSheet.create({
  root: {
    borderWidth: 1 * SCREEN_RATIO,
    borderColor: ROOT.almost_white
  }
});
