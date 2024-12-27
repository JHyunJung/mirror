import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  Image,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { FONT, ROOT, SCREEN_RATIO } from '../../../global';
import { ItemMainDataObj } from '../../../types';
import { FlatList } from 'react-native-gesture-handler';
import BaseImage from '../../../components/BaseImage';

interface Props {
  data?: ItemMainDataObj[];
  selectItem: (item: any) => void;
}

const ItemList: React.FC<Props> = ({ data, selectItem }) => {
  const renderItem = useCallback(
    (obj: ListRenderItemInfo<ItemMainDataObj>) => {
      const { item } = obj;
      return <ListItem item={item} selectItem={selectItem} />;
    },
    [selectItem]
  );

  if (!data) {
    return <View style={styles.root}><ActivityIndicator style={styles.spinner} size='large' /></View>;
  }

  return (
    <View style={styles.root}>
      <FlatList
        horizontal
        data={data}
        style={styles.list}
        renderItem={renderItem}
        keyExtractor={item => item.id}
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
    minHeight: 451 * SCREEN_RATIO,
  },

  list: {
    flex: 1
  },

  itemCont: {
    marginRight: 16 * SCREEN_RATIO
  },

  img: {
    width: 244 * SCREEN_RATIO,
    height: 299 * SCREEN_RATIO,
    borderRadius: 5
  },

  itemDetails: {
    padding: 14 * SCREEN_RATIO
  },

  brand: {
    fontFamily: FONT.pretendardBold,
    fontSize: 20 * SCREEN_RATIO,
    lineHeight: 26 * SCREEN_RATIO,
    color: ROOT.text_white
  },

  name: {
    fontFamily: FONT.pretendardMed,
    color: ROOT.text_white,
    fontSize: 20 * SCREEN_RATIO,
    lineHeight: 26 * SCREEN_RATIO,
    marginTop: 6 * SCREEN_RATIO,
    flexWrap: 'wrap',
    minHeight: 52 * SCREEN_RATIO,
    maxWidth: 244 * SCREEN_RATIO
  },

  discount: {
    fontFamily: FONT.pretendardBold,
    fontSize: 28 * SCREEN_RATIO,
    lineHeight: 36 * SCREEN_RATIO,
    marginTop: 4 * SCREEN_RATIO,
    color: ROOT.red
  },

  price: {
    color: ROOT.text_white
  },

  spinner: {
    flex: 1
  }
});

interface ListItemProps {
  item: ItemMainDataObj;
  selectItem?: (item: any) => void;
}

export const ListItem: React.FC<ListItemProps> = ({ item, selectItem }) => {
  const { thumbnail, supplierName, coupon, normalPrice, title } = item;

  const onPress = () => selectItem && selectItem(item);

  return (
    <TouchableOpacity
      style={styles.itemCont}
      onPress={onPress}
      disabled={selectItem ? false : true}>
      <BaseImage source={thumbnail} style={styles.img} />
      <View style={styles.itemDetails}>
        <Text style={styles.brand}>{supplierName}</Text>
        <Text style={styles.name}>{title}</Text>
        <Text style={styles.discount}>
          {Number(coupon) > 0 ? `${coupon}%` : ''}
          <Text style={styles.price}>
            {Intl.NumberFormat().format(normalPrice)}
          </Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
};
