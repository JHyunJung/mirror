import React from 'react';
import {Animated, PanResponder, ViewStyle} from 'react-native';

interface Props {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  styles?: ViewStyle;
  onSwipeDown?: () => void;
  setOnSwipe?: React.Dispatch<React.SetStateAction<boolean>>;
  onPress?: () => void;
}

const BaseGestureView: React.FC<Props> = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  styles,
  setOnSwipe,
  onSwipeDown,
  onPress
}) => {
  const panGesture = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderRelease: (e, state) => {
      const x = state.dx;
      const y = state.dy;
      const {x0, y0} = state;

      if (!x && !y && x0 && y0) {
        onPress && onPress();
      }

      if (x !== 0 || y !== 0) {
        setOnSwipe && setOnSwipe(true);
      } else {
        setOnSwipe && setOnSwipe(false);
      }

      if (Math.abs(x) > Math.abs(y)) {
        if (x >= 0) {
          onSwipeRight && onSwipeRight();
        } else {
          onSwipeLeft && onSwipeLeft();
        }
      } else {
        if (y >= 0) {
          onSwipeDown && onSwipeDown();
        } else {
        }
      }
    }
  });

  return (
    <Animated.View {...panGesture.panHandlers} style={styles}>
      {children}
    </Animated.View>
  );
};

export default BaseGestureView;
