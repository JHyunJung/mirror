import React, {useMemo} from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';

interface Props {
  style?: StyleProp<ViewStyle>;
  color: string;
  isLeft?: boolean;
  size: number;
}

const transparent = 'transparent';

const BaseTriangleIcon: React.FC<Props> = ({style, color, isLeft, size}) => {
  const transform = useMemo(() => {
    if (isLeft) {
      return [{rotateZ: '-90deg'}];
    } else {
      return [{rotateZ: '90deg'}];
    }
  }, [isLeft]);

  return (
    <View
      style={[
        styles.root,
        {
          transform,
          borderBottomColor: color,
          borderLeftWidth: size / 1.6,
          borderRightWidth: size / 1.6,
          borderBottomWidth: size
        },
        style
      ]}
    />
  );
};

export default BaseTriangleIcon;

const styles = StyleSheet.create({
  root: {
    width: 0,
    height: 0,
    backgroundColor: transparent,
    borderStyle: 'solid',
    borderLeftColor: transparent,
    borderRightColor: transparent
  }
});
