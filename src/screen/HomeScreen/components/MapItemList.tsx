import React, {useCallback} from 'react';
import {
  ActivityIndicator,
  ListRenderItemInfo,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';
import {FONT, ROOT, SCREEN_RATIO} from '../../../global';
import {ItemMainDataObj} from '../../../types';
import {FlatList} from 'react-native-gesture-handler';
import BaseImage from '../../../components/BaseImage';
import WebView from 'react-native-webview';

interface Props {
  data?: ItemMainDataObj[];
  selectItem: (item: any) => void;
}

const ItemList: React.FC<Props> = ({data, selectItem}) => {
  const renderItem = useCallback(
    (obj: ListRenderItemInfo<ItemMainDataObj>) => {
      const {item} = obj;
      return <MapListItem item={item} selectItem={selectItem} />;
    },
    [selectItem]
  );

  if (!data) {
    return (
      <View style={styles.root}>
        <ActivityIndicator style={styles.spinner} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <FlatList
        horizontal
        data={data}
        style={styles.list}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listCont}
        nestedScrollEnabled
      />
    </View>
  );
};

export default ItemList;

const styles = StyleSheet.create({
  root: {
    flexGrow: 1,
    marginTop: 10 * SCREEN_RATIO,
    minHeight: 492 * SCREEN_RATIO
  },

  list: {
    flex: 1
  },

  listCont: {
    gap: 20 * SCREEN_RATIO
  },

  itemCont: {
    // marginRight: 16 * SCREEN_RATIO
  },

  imgCont: {
    width: 244 * SCREEN_RATIO,
    height: 299 * SCREEN_RATIO
  },

  img: {
    flex: 1,
    borderRadius: 5
  },

  itemDetails: {
    paddingBottom: 10 * SCREEN_RATIO,
    flexGrow: 1
  },

  brand: {
    fontFamily: FONT.pretendardBold,
    fontSize: 20 * SCREEN_RATIO,
    lineHeight: 26 * SCREEN_RATIO,
    color: ROOT.white,
    marginTop: 14 * SCREEN_RATIO,
    marginLeft: 14 * SCREEN_RATIO
  },

  name: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.white,
    fontSize: 20 * SCREEN_RATIO,
    lineHeight: 26 * SCREEN_RATIO,
    marginTop: 6 * SCREEN_RATIO,
    flexWrap: 'wrap',
    minHeight: 52 * SCREEN_RATIO,
    maxWidth: 220 * SCREEN_RATIO,
    marginLeft: 14 * SCREEN_RATIO
  },

  discount: {
    fontFamily: FONT.pretendardBold,
    justifyContent: 'space-between',
    fontSize: 28 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO,
    marginTop: 4 * SCREEN_RATIO,
    color: ROOT.red,
    marginLeft: 14 * SCREEN_RATIO
  },

  price: {
    color: ROOT.white
  },

  spinner: {
    flex: 1
  }
});

interface ListItemProps {
  item: ItemMainDataObj;
  selectItem?: (item: any) => void;
  style?: StyleProp<ViewStyle>;
}

export const MapListItem: React.FC<ListItemProps> = ({
                                                    item,
                                                    selectItem,
                                                    style
                                                  }) => {
  const {thumbnail, coupon, normalPrice, title, brand} = item;

  const onPress = () => selectItem && selectItem(item);
  const {uri, isWebView} = formatUrl(thumbnail);

  return (
    <TouchableOpacity
      style={[styles.itemCont, style]}
      onPress={onPress}
      disabled={selectItem ? false : true}>
      <View style={styles.imgCont}>
        {isWebView ? (
          <WebView
            source={{html: formatThumbnail(thumbnail)}}
            style={styles.img}
          />
        ) : (
          <BaseImage source={uri} style={styles.img} />
        )}
      </View>
      <View style={styles.itemDetails}>
        <Text style={styles.brand}>{brand}</Text>
        <View style={{flex: 1, justifyContent: 'space-between'}}>
          <Text style={styles.name}>{title}</Text>
          <Text style={styles.discount}>
            {Number(coupon) > 0 ? `${coupon}%` : ''}
            <Text style={styles.price}>
              {Intl.NumberFormat().format(normalPrice)}
            </Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const formatUrl = (url: string) => {
  const split = url.split('.jpg');
  let uri = url;
  if (url.includes('.jpg') && split.length > 1 && split[1].length) {
    uri = split[0] + '.jpg';
  }

  return {
    uri,
    isWebView: Boolean(split.length > 1 && split[1].length)
  };
};

const formatThumbnail = (thumbnail: string) =>
  `<html>
  <body style="margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f4f4f4;">
    <img 
      src="${thumbnail}" 
      style="width: 100%; height: 100%; object-fit: cover; border: 2px solid #ccc; border-radius: 8px; box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);" 
      alt="Image"
    />
  </body>
</html>
`;
