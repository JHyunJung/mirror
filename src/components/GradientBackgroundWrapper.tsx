import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// import {SCREEN_HEIGHT, SCREEN_WIDTH} from '../global';

interface Props {
  children: React.ReactNode;
  colors: string[];
  styles: StyleProp<ViewStyle>;
}

const GradientBackgroundWrapper: React.FC<Props> = ({
  children,
  colors,
  styles
}) => {
  return (
    <LinearGradient colors={colors} style={styles}>
      {children}
    </LinearGradient>
  );
};

export default GradientBackgroundWrapper;
