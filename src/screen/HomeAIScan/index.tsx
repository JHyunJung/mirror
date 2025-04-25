import React, {useContext, useEffect, useMemo, useState} from 'react';
import {
  ageOptions,
  backgroundGradColors,
  INACTIVE_TIMEOUT,
  ScenceKey,
  SCREEN_RATIO
} from '../../global';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import {AppContextType, GenderKey, GenericRouteType} from '../../types';
import {AppContext} from '../../app/context/AppContext';
import styles from './styles';
import {Text, TouchableOpacity, View} from 'react-native';
import {AgeOptions, GenderOptions} from '../HomeScreen/components/MainSection';
import {formatText} from '../../utils/node';
import ReactNativeInactivity from 'react-native-inactivity';
import {useIsFocused} from '@react-navigation/native';

const HomeAIScan: React.FC<GenericRouteType> = ({navigation}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const [age, setAge] = useState<number>(ageOptions[0]);
  const [gender, setGender] = useState<GenderKey>('female');
  const selectOptionSplit = useMemo(
    () => trans.aiScanStep1.select.split('/'),
    [trans.aiScanStep1.select]
  );
  const [isActive, setIsActive] = useState(true);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      setIsActive(true);
    }

    return () => setIsActive(false);
  }, [isFocused]);

  const handleSubmit = () => {
    navigation.navigate(ScenceKey.HomeCamera, {age, gender});
  };

  const onInActive = () => {
    console.log('inactive Home AI Scan');
    navigation.navigate(ScenceKey.HomeScreen);
  };

  return (
    <ReactNativeInactivity
      isActive={isActive}
      onInactive={onInActive}
      restartTimerOnActivityAfterExpiration={false}
      timeForInactivity={INACTIVE_TIMEOUT}
      loop={false}>
      <GradientBackgroundWrapper
        styles={styles.root}
        colors={backgroundGradColors}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={[styles.selectTxt, styles.selectTxtWhite]}>
              {trans.aiScanStep1.descAnalysis}
            </Text>
            <Text style={styles.selectTxt}>
              {selectOptionSplit[0]}
              <Text style={styles.selectTxtWhite}>{selectOptionSplit[1]}</Text>
              {selectOptionSplit[2]}
              <Text style={styles.selectTxtWhite}>{selectOptionSplit[3]}</Text>
            </Text>
          </View>
          <View style={styles.optionCont}>
            <GenderOptions
              gender={gender}
              setGender={setGender}
              trans={trans}
              isLarge
              style={{marginBottom: 60 * SCREEN_RATIO}}
            />
            <AgeOptions trans={trans} age={age} setAge={setAge} isFullWidth />
            <TouchableOpacity style={styles.aiBtn} onPress={handleSubmit}>
              <Text style={styles.aiBtnTxt}>{trans.aiScanStep1.btnText}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.noticeCont}>
          {formatText(trans.aiScanStep1.notice, styles.noticeText)}
        </View>
      </GradientBackgroundWrapper>
    </ReactNativeInactivity>
  );
};

export default HomeAIScan;
