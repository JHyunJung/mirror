import React, {ReactNode} from 'react';
import Modal from 'react-native-modal';
import {ROOT, SCREEN_HEIGHT, modalOpacity} from '../global/styles';
import {StyleProp, ViewStyle} from 'react-native';

interface Props {
  isVisible: boolean;
  setVisible?: React.Dispatch<React.SetStateAction<boolean>>;
  children: ReactNode;
  styles?: StyleProp<ViewStyle>;
}

const BasePopupModal: React.FC<Props> = ({
  isVisible,
  setVisible,
  children,
  styles
}) => {
  return (
    <Modal
      isVisible={isVisible}
      statusBarTranslucent={true}
      deviceHeight={SCREEN_HEIGHT + 100}
      style={styles}
      backdropColor={ROOT.white}
      propagateSwipe={true}
      backdropOpacity={modalOpacity}
      backdropTransitionOutTiming={0}
      onBackdropPress={() => setVisible && setVisible(false)}
      animationIn={'fadeIn'}
      animationInTiming={200}
      animationOutTiming={200}
      animationOut={'fadeOut'}>
      {children}
    </Modal>
  );
};

export default React.memo(BasePopupModal);
