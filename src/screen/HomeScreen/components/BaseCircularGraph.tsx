import React, {useMemo} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Translation} from '../../../types';
import {
  ROOT,
  FONT,
  SCREEN_RATIO,
  hitSlop,
  sentimentMapping
} from '../../../global';
import BaseCircularSVG from './BaseCircularSVG';
import BaseTriangleIcon from '../../../components/BaseTriangleIcon';
import {SentimentData, SentimentKeys} from '..';

interface Props {
  trans: Translation;
  count: number;
  isCloset?: boolean;
  data?: SentimentData;
  activeIndex: number;
  listLength: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  resetState?: () => void;
  resetTimer: () => void;
}

const CENTER_SIZE = 210 * SCREEN_RATIO;

const BaseCircularGraph: React.FC<Props> = ({
  data,
  isCloset,
  count,
  activeIndex,
  listLength,
  setActiveIndex,
  resetState,
  resetTimer
}) => {
  const handleNext = () => {
    if (activeIndex < listLength - 1) {
      setActiveIndex(state => state + 1);
      resetState && resetState();
      resetTimer();
    }
  };

  const handlePrevious = () => {
    if (activeIndex > 0) {
      setActiveIndex(state => state - 1);
      resetState && resetState();
      resetTimer();
    }
  };

  const backButtonColor = useMemo(() => {
    if (activeIndex > 0) {
      return isCloset ? ROOT.text_white : ROOT.black;
    } else {
      return isCloset ? ROOT.warm_grey : ROOT.blue_grey;
    }
  }, [activeIndex, isCloset]);

  const forwardButtonColor = useMemo(() => {
    if (activeIndex === listLength - 1) {
      return isCloset ? ROOT.warm_grey : ROOT.blue_grey;
    } else {
      return isCloset ? ROOT.text_white : ROOT.black;
    }
  }, [activeIndex, isCloset, listLength]);

  return (
    <View style={styles.root}>
      <TouchableOpacity
        hitSlop={hitSlop}
        onPress={handlePrevious}
        disabled={activeIndex === 0}>
        <BaseTriangleIcon
          color={backButtonColor}
          size={22 * SCREEN_RATIO}
          isLeft
          style={{marginRight: 19 * SCREEN_RATIO}}
        />
      </TouchableOpacity>
      <BaseCircularSVG data={data} count={count} isCloset={isCloset}>
        <View style={styles.graphCenter}>
          <Text style={styles.sentimentTxt}>
            {
              sentimentMapping[
                (data?.data.name || 'LUXURY').toUpperCase() as SentimentKeys
              ]
            }
          </Text>
          <Text style={styles.noOfPeople}>{data?.data.value || 0} 명</Text>
        </View>
      </BaseCircularSVG>
      <TouchableOpacity
        onPress={handleNext}
        hitSlop={hitSlop}
        disabled={activeIndex === listLength - 1}>
        <BaseTriangleIcon
          color={forwardButtonColor}
          size={22 * SCREEN_RATIO}
          style={{marginLeft: 19 * SCREEN_RATIO}}
        />
      </TouchableOpacity>
    </View>
  );
};

export default BaseCircularGraph;

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    right: 30 * SCREEN_RATIO
    // flex: 1
    // maxWidth: 50 * SCREEN_WIDTH,
    // backgroundColor: ROOT.black
  },

  graphCenter: {
    backgroundColor: ROOT.text_white,
    width: CENTER_SIZE,
    height: CENTER_SIZE,
    borderRadius: CENTER_SIZE,
    justifyContent: 'center',
    alignItems: 'center'
  },

  sentimentTxt: {
    fontFamily: FONT.timelessBold,
    fontSize: 42 * SCREEN_RATIO,
    color: ROOT.black,
    textTransform: 'capitalize'
  },

  noOfPeople: {
    fontFamily: FONT.pretendardBold,
    fontSize: 28 * SCREEN_RATIO,
    color: ROOT.black
  }
});
