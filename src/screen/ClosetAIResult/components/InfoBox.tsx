/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-native/no-color-literals */
import React, {useContext, useState} from 'react';
import {
  LayoutChangeEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import {
  AIScanObjectDetails,
  AppContextType,
  ItemContextType,
  ItemRecommendObj
} from '../../../types';
import {FONT, ROOT, SCREEN_RATIO, sentimentMapping} from '../../../global';
import BasePopupModal from '../../../components/BasePopupModal';
import PopupRecommendContent from './PopupRecommendContent';
import {ItemContext} from '../../../app/context/ItemContext';
import {AppContext} from '../../../app/context/AppContext';
import {SentimentKeys} from '../../HomeScreen';

interface Props {
  data?: AIScanObjectDetails;
  coordinate?: {
    left?: number;
    right?: number;
    top: number;
    lineTop: number;
    width: number;
    isLeft: boolean;
    gap: number;
  };
  sentiment: SentimentData;
  part: 'top' | 'bottom';
  setHeight?: React.Dispatch<React.SetStateAction<number>>;
  name: string;
  userImg: string;
  taskId?: string;
}

interface SentimentData {
  percentage: number;
  value: string;
}

const topValues = ['outerwear', 'outer', 'shirt/blouse', 'top', 'dress'];
const bottomValues = ['pants', 'skirt', 'one_piece'];
export const INFO_BOX_MAX_HEIGHT = 630 * SCREEN_RATIO;
export const INFO_BOX_MAX_WIDTH = 250 * SCREEN_RATIO;
export const INFO_BOX_MIN_WIDTH = 200 * SCREEN_RATIO;

const InfoBox: React.FC<Props> = ({
  coordinate,
  part,
  data,
  sentiment,
  setHeight,
  userImg,
  name,
  taskId
}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState<ItemRecommendObj | null>(null);
  const {itemRecommend} = useContext<ItemContextType>(ItemContext);

  if (!coordinate) {
    return null;
  }

  const onPress = () => {
    if (!itemRecommend) {
      return;
    }

    setModal(true);

    if (part === 'top') {
      const [topPart] = Object.keys(itemRecommend).filter(item =>
        topValues.includes(item)
      );

      setSelected(itemRecommend[topPart]);
    } else {
      const [bottomPart] = Object.keys(itemRecommend).filter(item =>
        bottomValues.includes(item)
      );

      setSelected(itemRecommend[bottomPart]);
    }

    setModal(true);
  };

  if (!coordinate || !data) {
    return null;
  }

  const onLayout = (e: LayoutChangeEvent) => {
    const {
      nativeEvent: {
        layout: {height}
      }
    } = e;

    if (height && setHeight) {
      setHeight(state =>
        Math.ceil(height) - state > 10 ? Math.ceil(height) : state
      );
    }
  };

  const {numeric} = data;
  const {left, top, width, right, isLeft, gap, lineTop} = coordinate;

  return (
    <>
      <View
        style={[
          {
            top,
            left: left ? left : undefined,
            right: left ? left : right,
            width
          },
          styles.root
        ]}
        onLayout={onLayout}>
        <View
          style={[
            styles.lineCont,
            !isLeft && {
              left: -gap - 4,
              right: right ? right : undefined
              // top: lineTop
            },
            isLeft && {
              right: -gap - 6
            },
            {top: lineTop}
          ]}>
          {!isLeft && <View style={[{}, styles.dot]} />}
          <View style={[{left: !isLeft ? -2 : 2}, styles.line, {width: gap}]} />
          {isLeft && <View style={[{}, styles.dot]} />}
        </View>
        <Text style={[styles.segment, {textTransform: 'uppercase'}]}>
          {part}
        </Text>
        <View style={[styles.detailCont, {width: width - 4}]}>
          <Text
            style={[
              styles.percentage,
              {
                fontSize: 32 * SCREEN_RATIO,
                marginBottom: 16 * SCREEN_RATIO
              }
            ]}>
            {
              sentimentMapping[
                (sentiment?.value.toUpperCase() || 'CLASSIC') as SentimentKeys
              ]
            }
          </Text>
          <Text style={styles.percentage}>{sentiment?.percentage}%</Text>
          <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.btnText}>아이템 추천 {'>'}</Text>
          </TouchableOpacity>
        </View>
        <View
          style={{
            width: '80%',
            height: 2 * SCREEN_RATIO,
            backgroundColor: ROOT.primary
          }}
        />
        <View style={[styles.hashCont, {width: width - 4}]}>
          {Object.values(numeric.korean).map(txt => (
            <Text key={txt} style={styles.attribute}>
              # {txt}
            </Text>
          ))}
        </View>
      </View>
      <BasePopupModal isVisible={modal} setVisible={setModal}>
        <PopupRecommendContent
          setModal={setModal}
          sentiment={sentiment?.value}
          data={selected}
          trans={trans}
          userImg={userImg}
          taskId={taskId}
        />
      </BasePopupModal>
    </>
  );
};

export default InfoBox;

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.primary,
    zIndex: 999,
    borderRadius: 10 * SCREEN_RATIO,
    alignItems: 'center'
  },

  segment: {
    backgroundColor: ROOT.primary,
    width: '100%',
    textAlign: 'center',
    fontFamily: FONT.pretendardBold,
    fontSize: 32 * SCREEN_RATIO,
    color: ROOT.white,
    lineHeight: 35 * SCREEN_RATIO,
    paddingVertical: 15 * SCREEN_RATIO,
    borderTopLeftRadius: 8 * SCREEN_RATIO,
    borderTopRightRadius: 8 * SCREEN_RATIO,
    textTransform: 'capitalize'
  },

  detailCont: {
    backgroundColor: 'black',
    paddingTop: 15 * SCREEN_RATIO,
    paddingBottom: 30 * SCREEN_RATIO,
    alignItems: 'center',
    zIndex: 99
  },

  hashCont: {
    backgroundColor: 'black',
    paddingVertical: 30 * SCREEN_RATIO,
    borderBottomLeftRadius: 10 * SCREEN_RATIO,
    borderBottomRightRadius: 10 * SCREEN_RATIO,
    alignItems: 'center',
    borderBottomWidth: 0,
    borderBottomColor: ROOT.primary,
    zIndex: 99
  },

  percentage: {
    color: ROOT.white,
    fontFamily: FONT.pretendardBold,
    fontSize: 45 * SCREEN_RATIO,
    lineHeight: 46 * SCREEN_RATIO,
    textTransform: 'capitalize'
  },

  button: {
    backgroundColor: ROOT.primary,
    width: '90%',
    borderRadius: 12 * SCREEN_RATIO,
    marginTop: 20 * SCREEN_RATIO,
    minHeight: 55 * SCREEN_RATIO
  },

  btnText: {
    fontFamily: FONT.pretendardBold,
    fontSize: 26 * SCREEN_RATIO,
    color: ROOT.white,
    lineHeight: 30 * SCREEN_RATIO,
    textAlign: 'center',
    paddingVertical: 10 * SCREEN_RATIO
  },

  attribute: {
    marginLeft: '10%',
    width: '90%',
    textAlign: 'left',
    color: ROOT.white,
    fontFamily: FONT.pretendardReg,
    fontSize: 28 * SCREEN_RATIO,
    lineHeight: 42 * SCREEN_RATIO,
    flexWrap: 'wrap'
  },

  lineCont: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center'
  },

  line: {
    height: 3 * SCREEN_RATIO,
    backgroundColor: ROOT.white,
    zIndex: 0
  },

  dot: {
    height: 15 * SCREEN_RATIO,
    width: 15 * SCREEN_RATIO,
    borderRadius: 15 * SCREEN_RATIO,
    backgroundColor: ROOT.white
  }
});
