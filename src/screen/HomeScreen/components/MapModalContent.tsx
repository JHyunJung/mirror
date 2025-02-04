import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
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
import WebView from 'react-native-webview';

interface Props {
  trans: Translation;
  item: ItemMainDataObj;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const debugging = `
     // Debug
     console = new Object();
     console.log = function(log) {
       window.webViewBridge.send("console", log);
     };
     console.debug = console.log;
     console.info = console.log;
     console.warn = console.log;
     console.error = console.log;
     `;

const MapModalContent: React.FC<Props> = ({trans, item, setModal}) => {
  const onClose = () => setModal(false);
  const [isLoading, setIsLoading] = useState(false);
  // useEffect(() => {
  //   setTimeout(() => setIsLoading(false), 3500);
  // }, []);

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
        <View style={styles.map}>
          {isLoading && <ActivityIndicator style={styles.loader} />}
          {/* <WebView
            source={{
              uri: 'https://shared-web-106819889753.asia-northeast3.run.app/map/DKNY'
            }}
          /> */}
          <Image source={Resources.sampleMap} style={styles.map} />
        </View>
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
    justifyContent: 'space-between',
    gap: 20 * SCREEN_RATIO
  },

  map: {
    flexGrow: 1,
    maxWidth: 579 * SCREEN_RATIO,
    // maxWidth: 500 * SCREEN_RATIO,
    maxHeight: 437 * SCREEN_RATIO,
    borderRadius: 5,
    // borderWidth: 1,
    // borderColor: ROOT.text_white,
    padding: 6
  },

  sample: {
    position: 'absolute',
    right: '15%',
    top: '25%'
  },

  loader: {
    position: 'absolute',
    flex: 1,
    zIndex: 9999,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: ROOT.grey
  }
});
