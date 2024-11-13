import React, {useContext, useMemo, useState} from 'react';
import {
  ageOptions,
  backgroundGradColors,
  genderMappingBE,
  ScenceKey,
  SCREEN_RATIO
} from '../../global';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import {
  AIScanRegister,
  AppContextType,
  GenderKey,
  GenericRouteType
} from '../../types';
import {AppContext} from '../../app/context/AppContext';
import styles from './styles';
import {Text, TouchableOpacity, View} from 'react-native';
import {AgeOptions, GenderOptions} from '../HomeScreen/components/MainSection';
import {CommonAPIController} from '../../api/common';

const HomeAIScan: React.FC<GenericRouteType> = ({navigation}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const [age, setAge] = useState<number>(ageOptions[0]);
  const [gender, setGender] = useState<GenderKey>('female');
  const selectOptionSplit = useMemo(
    () => trans.aiScanStep1.select.split('/'),
    [trans.aiScanStep1.select]
  );

  const descriptionSplit = useMemo(
    () => trans.aiScanStep1.description.split('/'),
    [trans.aiScanStep1.description]
  );

  const goCamera = (mirrorUserId: number) =>
    navigation.navigate(ScenceKey.HomeCamera, {mirrorUserId});
  const registerMirrorUser = async () =>
    await CommonAPIController.registerUser(
      age.toString(),
      genderMappingBE[gender]
    );

  const handleSubmit = () => {
    registerMirrorUser().then(res => {
      if (res.success) {
        goCamera((res.data as AIScanRegister).userId);
      }
    });

    // goCamera(3461);
  };

  return (
    <GradientBackgroundWrapper
      styles={styles.root}
      colors={backgroundGradColors}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.step}>{trans.aiScanStep1.step}</Text>
          <Text style={styles.selectTxt}>
            {selectOptionSplit[0]}
            <Text style={styles.selectTxtWhite}>{selectOptionSplit[1]}</Text>
          </Text>
          <View>
            <Text style={styles.description}>{descriptionSplit[0]}</Text>
            <Text style={styles.description}>{descriptionSplit[1]}</Text>
          </View>
        </View>
        <View style={styles.optionCont}>
          <Text style={styles.optionTxt}>{trans.common.genderText}</Text>
          <GenderOptions
            gender={gender}
            setGender={setGender}
            trans={trans}
            isLarge
          />
          <Text style={[styles.optionTxt, {marginTop: 40 * SCREEN_RATIO}]}>
            {trans.common.ageText}
          </Text>
          <AgeOptions trans={trans} age={age} setAge={setAge} isFullWidth />
          <TouchableOpacity style={styles.aiBtn} onPress={handleSubmit}>
            <Text style={styles.aiBtnTxt}>{trans.aiScanStep1.btnText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </GradientBackgroundWrapper>
  );
};

export default HomeAIScan;
