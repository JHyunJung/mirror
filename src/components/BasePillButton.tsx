import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle
} from 'react-native';
import {FONT, SCREEN_RATIO} from '../global';

interface Props {
  color: string;
  tintColor?: string;
  onPress: () => void;
  width: number;
  text: string;
  height: number;
  withBorder?: boolean;
  style?: StyleProp<ViewStyle>;
}

const BasePillButton: React.FC<Props> = ({
  color,
  onPress,
  text,
  width,
  tintColor,
  height,
  withBorder,
  style
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.root,
        {
          backgroundColor: color,
          height,
          width,
          borderRadius: height,
          borderWidth: 3 * SCREEN_RATIO,
          borderColor: withBorder ? tintColor : color
        },
        style
      ]}
      onPress={onPress}>
      <Text style={[styles.text, {color: tintColor}]}>{text}</Text>
    </TouchableOpacity>
  );
};

export default BasePillButton;

const styles = StyleSheet.create({
  root: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  text: {
    fontFamily: FONT.pretendardBold,
    fontSize: 35 * SCREEN_RATIO
  }
});
