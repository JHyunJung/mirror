import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {ItemMainDataObj, Translation} from '../../../types';
import {ListItem} from './ItemList';
import {FONT, hitSlop, ROOT, SCREEN_RATIO, SVGIcons} from '../../../global';
import BaseImage from '../../../components/BaseImage';

interface Props {
  trans: Translation;
  item: ItemMainDataObj;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const MapModalContent: React.FC<Props> = ({trans, item, setModal}) => {
  const onClose = () => setModal(false);
  // const [isLoading, setIsLoading] = useState(false);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>{trans.common.storeLocation}</Text>
        <TouchableOpacity hitSlop={hitSlop} onPress={onClose}>
          <SVGIcons.CloseButtonSVG style={styles.closeSvg} />
        </TouchableOpacity>
      </View>
      <View style={styles.mapCont}>
        <ListItem item={item} style={{marginBottom: 20}} />
        <View style={styles.mapWrapper}>
          {/* {isLoading && <ActivityIndicator style={styles.loader} />} */}
          <BaseImage source={item.floorMap} noBorder style={styles.map} />
        </View>
        {/* <Image source={Resources.sampleText} style={styles.sample} /> */}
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
    justifyContent: 'space-between',
    gap: 20 * SCREEN_RATIO
  },

  mapWrapper: {
    flexGrow: 1,
    maxWidth: 579 * SCREEN_RATIO,
    // maxWidth: 500 * SCREEN_RATIO,
    maxHeight: 437 * SCREEN_RATIO,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: ROOT.text_white,
    padding: 20
  },

  map: {
    width: '100%',
    height: '100%',
    borderRadius: 10
  }
});
