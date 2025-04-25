import React, {useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import {
  FONT,
  ROOT,
  ScenceKey,
  SCREEN_RATIO,
  secureStorage,
  SVGIcons
} from '../../../global';
import navigation from '..';
import {secureRemoveAValue, removeLocalDataAll} from '../../../utils/data';

interface Props {
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

const LogoutModalContent: React.FC<Props> = ({setIsVisible}) => {
  const [isLoading, setIsLoading] = useState(false);
  const handleClose = () => setIsVisible(false);
  const handleLogout = () => {
    setIsLoading(true);
    secureRemoveAValue(secureStorage.token);
    removeLocalDataAll();

    setTimeout(() => {
      setIsLoading(false);
      setIsVisible(false);
      navigation.resetRoot(ScenceKey.AdminLogin);
    }, 600);
  };

  return (
    <>
      {isLoading && <ActivityIndicator style={styles.spinner} size="large" />}
      <View style={styles.root}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose}>
            <SVGIcons.CloseButtonSVG />
          </TouchableOpacity>
        </View>
        <Text style={styles.text}>로그아웃 하시겠습니까?</Text>
        <View style={styles.btnCont}>
          <TouchableOpacity style={styles.cancelBtn} onPress={handleClose}>
            <Text style={styles.cancelTxt}>취소</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.confirmBtn} onPress={handleLogout}>
            <Text style={styles.confirmTxt}>로그아웃</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default LogoutModalContent;

const styles = StyleSheet.create({
  root: {
    backgroundColor: ROOT.text_white,
    marginHorizontal: 35,
    paddingHorizontal: 30 * SCREEN_RATIO,
    paddingTop: 30 * SCREEN_RATIO,
    paddingBottom: 50 * SCREEN_RATIO,
    borderRadius: 12 * SCREEN_RATIO
  },

  header: {
    alignItems: 'flex-end'
  },

  text: {
    fontFamily: FONT.pretendardBold,
    fontSize: 40 * SCREEN_RATIO,
    textAlign: 'center',
    color: ROOT.black,
    marginTop: 56 * SCREEN_RATIO,
    marginBottom: 98 * SCREEN_RATIO
  },
  btnCont: {
    flexDirection: 'row',
    width: '100%',
    gap: 20 * SCREEN_RATIO
  },

  cancelBtn: {
    flex: 1,
    backgroundColor: ROOT.greyDe,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10 * SCREEN_RATIO,
    height: 80 * SCREEN_RATIO
  },

  cancelTxt: {
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 36 * SCREEN_RATIO
  },

  confirmBtn: {
    flex: 1,
    backgroundColor: ROOT.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10 * SCREEN_RATIO,
    height: 80 * SCREEN_RATIO
  },

  confirmTxt: {
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 36 * SCREEN_RATIO,
    color: ROOT.black
  },

  spinner: {
    position: 'absolute',
    zIndex: 9999,
    left: '48.5%',
    justifyContent: 'center',
    alignItems: 'center'
  }
});
