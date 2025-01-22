import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {ItemMainDataObj, Translation} from '../../../types';
import {ListItem} from './ItemList';
import {
  FONT,
  hitSlop,
  Resources,
  ROOT,
  SCREEN_RATIO,
  SVGIcons
} from '../../../global';

interface Props {
  trans: Translation;
  item: ItemMainDataObj;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const MapModalContent: React.FC<Props> = ({trans, item, setModal}) => {
  const onClose = () => setModal(false);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>{trans.common.storeLocation}</Text>
        <TouchableOpacity hitSlop={hitSlop} onPress={onClose}>
          <SVGIcons.CloseButtonSVG style={styles.closeSvg} />
        </TouchableOpacity>
      </View>
      <View style={styles.mapCont}>
        <ListItem item={item} />
        <Image source={Resources.sampleMap} style={styles.map} />
        <Image source={Resources.sampleText} style={styles.sample} />
      </View>
    </View>
  );
};

export default MapModalContent;

const styles = StyleSheet.create({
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
    color: ROOT.text_white,
    fontSize: 35 * SCREEN_RATIO,
    letterSpacing: -4
  },

  closeSvg: {
    width: 20 * SCREEN_RATIO,
    height: 20 * SCREEN_RATIO
  },

  mapCont: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  map: {
    width: 579 * SCREEN_RATIO,
    height: 437 * SCREEN_RATIO
  },

  sample: {
    position: 'absolute',
    right: '15%',
    top: '25%'
  }
});
