import React, {useEffect, useState} from 'react';
import {ImageBackground, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {ItemMainDataObj, Translation} from '../../../types';
import {ListItem} from './ItemList';
import {
  FONT,
  hitSlop,
  INACTIVE_TIMEOUT,
  ROOT,
  SCREEN_RATIO,
  SVGIcons
} from '../../../global';
import BaseImage from '../../../components/BaseImage';
import ReactNativeInactivity from 'react-native-inactivity';
import {MapListItem} from "./MapItemList.tsx";
import Resources from "../../../../assets/images";

interface Props {
  trans: Translation;
  item: ItemMainDataObj;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const MapModalContent: React.FC<Props> = ({trans, item, setModal}) => {
  const onClose = () => setModal(false);
  // const [isLoading, setIsLoading] = useState(false);

  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    return () => setIsActive(false);
  }, []);

  const onInActive = () => {
    console.log('inactive Home MapModal');

    setModal(false);
  };

  return (
    <ReactNativeInactivity
      isActive={isActive}
      onInactive={onInActive}
      restartTimerOnActivityAfterExpiration={false}
      timeForInactivity={INACTIVE_TIMEOUT}
      style={styles.wrapper}
      loop={false}>
      <View style={styles.root}>
        <View style={styles.header}>
          <Text style={styles.title}>{trans.common.storeLocation}</Text>
          <TouchableOpacity hitSlop={hitSlop} onPress={onClose}>
            <SVGIcons.CloseButtonSVG style={styles.closeSvg} />
          </TouchableOpacity>
        </View>
        <View style={styles.mapCont}>
          <MapListItem item={item} style={styles.list} />
          <View style={styles.mapWrapper}>
            {/* {isLoading && <ActivityIndicator style={styles.loader} />} */}
            <ImageBackground
              source={Resources.musinsaQR}
              style={StyleSheet.flatten([styles.mapWrapper, { padding: 0 }])}
              imageStyle={styles.mapImage}
            >
            <BaseImage
              source={item.qr}
              style={{
                position: 'absolute',      // ← 포인트
                top: 110 * SCREEN_RATIO,   // 원하는 Y 좌표
                left: 55 * SCREEN_RATIO,   // 원하는 X 좌표
                width: 180 * SCREEN_RATIO, // 실제 QR 크기
                height: 180 * SCREEN_RATIO,
                borderRadius: 8 * SCREEN_RATIO,
              }}
              resizeMode="contain"
              noBorder
            />
            </ImageBackground>
          </View>
          {/* <Image source={Resources.sampleText} style={styles.sample} /> */}
        </View>
      </View>
    </ReactNativeInactivity>
  );
};

export default MapModalContent;

const styles = StyleSheet.create({
  wrapper: {width: '100%', height: '100%', justifyContent: 'center'},
  list: {marginBottom: 20, color: ROOT.white},
  root: {
    backgroundColor: ROOT.grey,
    borderRadius: 10 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.warm_grey,
    padding: 40 * SCREEN_RATIO,
    marginHorizontal: 24 * SCREEN_RATIO,
    bottom: 110,
    justifyContent: 'space-between'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 26 * SCREEN_RATIO
  },

  title: {
    fontFamily: FONT.eliceBold,
    color: ROOT.white,
    fontSize: 35 * SCREEN_RATIO,
    letterSpacing: -4
  },

  closeSvg: {
    width: 20 * SCREEN_RATIO,
    height: 20 * SCREEN_RATIO
  },

  mapCont: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20 * SCREEN_RATIO
  },

  mapWrapper: {
    flexGrow: 1,
    maxWidth: 579 * SCREEN_RATIO,
    // maxWidth: 500 * SCREEN_RATIO,
    maxHeight: 437 * SCREEN_RATIO,
    borderRadius: 10,
    // borderWidth: 1,
    // borderColor: ROOT.black,
    // padding: 5,
    width: '100%',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  mapImage: {
    resizeMode: 'contain',
    alignSelf: 'flex-start',   // 이미지 콘텐츠를 위쪽에 고정
    width: '100%',
    height: '100%',
  },

  map: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    objectFit: 'cover',
  }
});
