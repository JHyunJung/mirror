import React, {useContext, useMemo} from 'react';
import {MaterialTopTabBarProps} from '@react-navigation/material-top-tabs';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  FONT,
  ROOT,
  ScenceKey,
  SCREEN_RATIO,
  SCREEN_WIDTH
} from '../../../global';
import {AppContextType} from '../../../types';
import {AppContext} from '../../context/AppContext';

interface Props {
  navigation: MaterialTopTabBarProps['navigation'];
  state: MaterialTopTabBarProps['state'];
}

const TabHeader: React.FC<Props> = ({state, navigation}) => {
  const {trans, showQRButton, setShowQRButton, backdrop} =
    useContext<AppContextType>(AppContext);

  const downloadQR = () => {
    navigation.navigate(ScenceKey.HomeQR);
    setShowQRButton(false);
  };
  const goHome = () => {
    setShowQRButton(true);
    navigation.navigate(ScenceKey.HomeNavigator, {
      screen: ScenceKey.HomeScreen
    });
  };
  const goCloset = () => {
    setShowQRButton(true);
    navigation.navigate(ScenceKey.ClosetNavigator);
  };
  const isHomeScreen = useMemo(
    () => state.routeNames[state.index] === ScenceKey.HomeNavigator,
    [state]
  );

  return (
    <View style={styles.root}>
      {backdrop && (
        <View style={styles.timeOutCont}>
          <View style={styles.backDrop} />
        </View>
      )}

      <View style={styles.container}>
        <View style={styles.btnCont}>
          <TouchableOpacity
            style={[styles.btn, isHomeScreen && styles.btnActive]}
            onPress={goHome}>
            <Text style={[styles.btnText, isHomeScreen && styles.txtActive]}>
              {trans.home.tab.home}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={goCloset}
            style={[styles.btn, !isHomeScreen && styles.btnActive]}>
            <Text style={[styles.btnText, !isHomeScreen && styles.txtActive]}>
              {trans.home.tab.closet}
            </Text>
          </TouchableOpacity>
        </View>
        {showQRButton && (
          <TouchableOpacity style={styles.giftBtn} onPress={downloadQR}>
            <Text style={styles.giftText}>{trans.home.freeGift}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default TabHeader;

const styles = StyleSheet.create({
  root: {
    backgroundColor: ROOT.black
  },

  container: {
    marginHorizontal: 80 * SCREEN_RATIO,
    paddingTop: 80 * SCREEN_RATIO,
    marginBottom: 40 * SCREEN_RATIO,
    borderBottomColor: ROOT.warm_grey,
    borderBottomWidth: 3 * SCREEN_RATIO,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  btnCont: {
    flexDirection: 'row'
  },

  btn: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 45 * SCREEN_RATIO,
    marginBottom: -1.5,
    width: 193 * SCREEN_RATIO
    // flex: 1,
    // maxWidth: 193 * SCREEN_RATIO
  },

  btnActive: {
    borderBottomColor: ROOT.text_white,
    borderBottomWidth: 3 * SCREEN_RATIO
  },

  btnText: {
    fontFamily: FONT.pretendardVar,
    color: ROOT.warm_grey,
    fontWeight: 'bold',
    fontSize: 35 * SCREEN_RATIO,
    lineHeight: 45 * SCREEN_RATIO,
    marginBottom: 28 * SCREEN_RATIO
  },

  txtActive: {
    color: ROOT.text_white
  },

  giftBtn: {
    // borderRadius: 52 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    justifyContent: 'center',
    alignItems: 'center',
    maxHeight: 52 * SCREEN_RATIO,
    borderRadius: 52 * SCREEN_RATIO
  },

  giftText: {
    lineHeight: 30 * SCREEN_RATIO,
    fontSize: 25 * SCREEN_RATIO,
    color: ROOT.text_white,
    fontFamily: FONT.pretendardVar,
    paddingHorizontal: 30 * SCREEN_RATIO,
    paddingVertical: 11 * SCREEN_RATIO
  },
  timeOutCont: {
    position: 'absolute',
    width: SCREEN_WIDTH,
    height: 95.5,
    zIndex: 999
  },

  backDrop: {
    position: 'absolute',
    top: 0,
    height: '100%',
    width: '100%',
    backgroundColor: ROOT.black,
    opacity: 0.8
  }
});
