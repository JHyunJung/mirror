import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Translation } from '../../../types';
import { FONT, ROOT, ScenceKey, SCREEN_RATIO, SVGIcons } from '../../../global';
import BaseCircularGraph from './BaseCircularGraph';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { HomeStatisticData } from '../../../api/types';
import { SentimentData } from '..';

interface Props {
  trans: Translation;
  navigation: NavigationProp<ParamListBase>;
  data?: HomeStatisticData;
  activeSentiment: SentimentData;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  activeIndex: number;
  listLength: number;
}

const StatisticSection: React.FC<Props> = ({
  trans,
  navigation,
  data,
  setActiveIndex,
  activeSentiment,
  listLength,
  activeIndex
}) => {
  const AITexts = useMemo(() => trans.home.statistic.ai.split('/'), [trans]);
  const goAIScan = () => navigation.navigate(ScenceKey.HomeAIScan);

  return (
    <View style={styles.root}>
      <View style={styles.statLeft}>
        <View style={styles.todayStat}>
          <Text style={styles.todayStatTxt}>{trans.home.statistic.today}</Text>
        </View>
        <View style={styles.numberCont}>
          <View style={styles.numCont}>
            <Text style={styles.numText}>{data?.count || 0}</Text>
          </View>
          <Text style={styles.title}>{trans.home.statistic.number}</Text>
        </View>
        <Text style={[styles.title, { marginLeft: 5 * SCREEN_RATIO }]}>
          {AITexts[0]}
          <Text style={styles.AIText}>AI</Text>
          {AITexts[1]}
        </Text>
        <TouchableOpacity style={styles.button} onPress={goAIScan}>
          <Text style={styles.btnText}>{trans.home.statistic.myStyle}</Text>
          <SVGIcons.ArrowRight style={styles.svg} />
        </TouchableOpacity>
      </View>
      <BaseCircularGraph
        trans={trans}
        count={data?.count || 0}
        data={activeSentiment}
        activeIndex={activeIndex}
        listLength={listLength}
        setActiveIndex={setActiveIndex}
      />
    </View>
  );
};

export default StatisticSection;

const styles = StyleSheet.create({
  root: {
    paddingVertical: 40 * SCREEN_RATIO,
    paddingLeft: 30 * SCREEN_RATIO,
    backgroundColor: ROOT.primary,
    borderRadius: 20 * SCREEN_RATIO,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  statLeft: {},

  todayStat: {
    alignSelf: 'flex-start',
    backgroundColor: ROOT.black,
    borderRadius: 50 * SCREEN_RATIO
  },

  todayStatTxt: {
    fontFamily: FONT.pretendardSemiBold,
    fontSize: 25 * SCREEN_RATIO,
    lineHeight: 30 * SCREEN_RATIO,
    color: ROOT.text_white,
    paddingHorizontal: 20 * SCREEN_RATIO,
    paddingVertical: 9 * SCREEN_RATIO
  },

  numberCont: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 27 * SCREEN_RATIO
  },

  numCont: {
    borderWidth: 3 * SCREEN_RATIO,
    borderColor: ROOT.black,
    borderRadius: 65 * SCREEN_RATIO,
    marginRight: 6 * SCREEN_RATIO,
    justifyContent: 'center',
    alignItems: 'center',
    maxHeight: 65 * SCREEN_RATIO
  },

  numText: {
    fontFamily: FONT.pretendardVar,
    fontSize: 41 * SCREEN_RATIO,
    lineHeight: 50 * SCREEN_RATIO,
    paddingVertical: 8 * SCREEN_RATIO,
    paddingHorizontal: 21 * SCREEN_RATIO,
    color: ROOT.black,
    fontWeight: 'bold'
  },

  AIText: {
    fontFamily: FONT.pretendardVar,
    letterSpacing: 0,
    fontWeight: 'bold',
    fontSize: 52 * SCREEN_RATIO
  },

  title: {
    fontFamily: FONT.eliceBold,
    fontSize: 45 * SCREEN_RATIO,
    color: ROOT.black,
    letterSpacing: -16,
    lineHeight: 72 * SCREEN_RATIO
  },

  button: {
    backgroundColor: ROOT.black,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 72 * SCREEN_RATIO,
    marginTop: 50 * SCREEN_RATIO,
    paddingLeft: 50 * SCREEN_RATIO,
    paddingRight: 30 * SCREEN_RATIO,
    maxWidth: 410 * SCREEN_RATIO
  },

  btnText: {
    fontFamily: FONT.pretendardBold,
    color: ROOT.text_white,
    fontSize: 35 * SCREEN_RATIO,
    paddingVertical: 15 * SCREEN_RATIO
  },
  svg: {
    maxHeight: 80 * SCREEN_RATIO,
    maxWidth: 80 * SCREEN_RATIO
  }
});
