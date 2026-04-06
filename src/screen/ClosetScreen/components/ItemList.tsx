import React, {memo, useCallback, useMemo} from 'react';
import {
  ListRenderItemInfo,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import {ROOT, ScenceKey, SCREEN_RATIO, SCREEN_WIDTH} from '../../../global';
import {FlatList} from 'react-native-gesture-handler';
import {ClosetItemDataObject} from '../../../types/data';
import BaseImage from '../../../components/BaseImage';
import {GenderKey} from '../../../types';
import {NavigationProp, ParamListBase} from '@react-navigation/native';

interface Props {
  data: ClosetItemDataObject[];
  setPage: React.Dispatch<React.SetStateAction<number>>;
  isLast: boolean;
  gender: GenderKey;
  activeIdx: number;
  navigation: NavigationProp<ParamListBase>;
  resetTimer: () => void;
}

const GAP = 17 * SCREEN_RATIO;
const IMAGE_WIDTH = (SCREEN_WIDTH - GAP * 2 - 166 * SCREEN_RATIO) / 3;

const ItemList: React.FC<Props> = ({
  data,
  setPage,
  isLast,
  gender,
  activeIdx,
  navigation,
  resetTimer
}) => {
  const renderItem = useCallback(
    (obj: ListRenderItemInfo<ClosetItemDataObject>) => {
      const {item, index} = obj;

      return (
        <ListItem
          item={item}
          index={index}
          navigation={navigation}
          resetTimer={resetTimer}
        />
      );
    },
    [navigation, resetTimer]
  );

  const ITEM_HEIGHT = 454 * SCREEN_RATIO + GAP;

  const onEndReached = useCallback(() => {
    if (!isLast) {
      setPage(state => state + 1);
    }
  }, [isLast, setPage]);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * Math.floor(index / 3),
      index,
    }),
    [ITEM_HEIGHT]
  );

  return (
    <View style={styles.root}>
      <FlatList
        data={data}
        numColumns={3}
        onEndReached={onEndReached}
        renderItem={renderItem}
        extraData={[gender, activeIdx, isLast]}
        onEndReachedThreshold={0.4}
        keyExtractor={(item, idx) => `${idx}-${item.mirrorItemId.toString()}`}
        contentContainerStyle={styles.listCont}
        getItemLayout={getItemLayout}
        removeClippedSubviews
        windowSize={5}
        maxToRenderPerBatch={9}
      />
    </View>
  );
};

export default ItemList;

interface ListItemProps {
  item: ClosetItemDataObject;
  index: number;
  navigation: NavigationProp<ParamListBase>;
  resetTimer: () => void;
}

const ListItem: React.FC<ListItemProps> = memo(
  ({item, index, navigation, resetTimer}) => {
    const isMiddle = useMemo(() => (index + 2) % 3 === 0, [index]);
    const onPress = () => {
      navigation.navigate(ScenceKey.ClosetAIResult, {
        aiScanResult: {taskId: item.taskId},
        thumbnail: item.thumbnail,
        isCloset: true
      });
      resetTimer();
    };
    return (
      <TouchableOpacity
        style={[styles.btnCont, isMiddle && styles.btnContMid]}
        onPress={onPress}>
        <BaseImage source={item.thumbnail} style={styles.image} />
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
  root: {
    marginTop: 40 * SCREEN_RATIO,
    flexShrink: 1,
    marginBottom: 40 * SCREEN_RATIO - GAP
  },

  btnCont: {
    marginBottom: GAP,
    borderWidth: 1 * SCREEN_RATIO,
    borderColor: ROOT.black,
    borderRadius: 5 * SCREEN_RATIO
  },

  btnContMid: {
    marginHorizontal: GAP
  },

  listCont: {},

  image: {
    width: IMAGE_WIDTH,
    height: 454 * SCREEN_RATIO,
    borderRadius: 5 * SCREEN_RATIO
  }
});
