import React, {useMemo} from 'react';
import Modal from 'react-native-modal';
import {modalOpacity, ROOT, SCREEN_HEIGHT} from '../global/styles';
import {PopupModalContentName, Translation} from '../types';
import {getPopupModalText} from '../utils/common';
import BasePopupModalContent from './BasePopupModalContent';

interface Props {
  isVisible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  name: PopupModalContentName | undefined;
  setErrorModal: React.Dispatch<
    React.SetStateAction<PopupModalContentName | undefined>
  >;
  trans: Translation;
}

const BaseNoticePopupModal: React.FC<Props> = ({
  isVisible,
  setVisible,
  name,
  setErrorModal,
  trans
}) => {
  const onBackdropPress = () => {
    setVisible(false);
    setErrorModal(undefined);
  };

  const text = useMemo(() => {
    if (!name) {
      return;
    }

    return getPopupModalText(name, trans);
  }, [name, trans]);

  if (!name || !text) {
    return null;
  }

  return (
    <Modal
      isVisible={isVisible}
      statusBarTranslucent={true}
      deviceHeight={SCREEN_HEIGHT}
      backdropColor={ROOT.white}
      propagateSwipe={true}
      backdropOpacity={modalOpacity}
      backdropTransitionOutTiming={0}
      onBackdropPress={onBackdropPress}
      animationIn={'zoomIn'}
      animationInTiming={200}
      animationOutTiming={200}
      animationOut={'zoomOut'}>
      <BasePopupModalContent
        text={text}
        trans={trans}
        defaultAction={onBackdropPress}
      />
    </Modal>
  );
};

export default React.memo(BaseNoticePopupModal);
