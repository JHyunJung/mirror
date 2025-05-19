import React, {memo, useMemo} from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';
import {ageOptions, FONT, ROOT, SCREEN_RATIO, SVGIcons} from '../../../global';
import {GenderKey, ItemMainDataObj, Translation} from '../../../types';
import ItemList from './ItemList';
import {APIGetWeatherByLatLngSuccessData} from '../../../api/types';
import {getWeatherImgByMessage} from '../../../utils/common';

interface Props {
  trans: Translation;
  setGender: React.Dispatch<React.SetStateAction<GenderKey>>;
  gender: GenderKey;
  setAge: React.Dispatch<React.SetStateAction<number>>;
  age: number;
  selectItem: (item: any) => void;
  weather: APIGetWeatherByLatLngSuccessData;
  items?: ItemMainDataObj[];
  resetState: () => void;
}

const MainSection: React.FC<Props> = ({
  trans,
  gender,
  setGender,
  age,
  setAge,
  selectItem,
  weather,
  items,
  resetState
}) => {
  const msg = useMemo(() => {
    return weather && 'weather' in weather
      ? weather.weather.sentence
      : '정보 없음';
  }, [weather]);

  const weatherImg = useMemo(
    () => getWeatherImgByMessage(msg || '', trans, weather ? false : true),
    [msg, trans, weather]
  );

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <View>
          <View style={styles.msgCont}>
            <Text style={styles.weatherTxt}>{msg},</Text>
            <Image source={weatherImg} style={styles.icon} />
          </View>
          <Text style={styles.recommendTxt}>
            <Text style={styles.aiText}>AI</Text>
            {trans.home.main.recommend}
          </Text>
        </View>
        <TouchableOpacity style={styles.refreshBtn} onPress={resetState}>
          <SVGIcons.RefreshButtonSVG style={styles.refreshSVG} />
        </TouchableOpacity>
      </View>

      <GenderOptions
        trans={trans}
        gender={gender}
        setGender={setGender}
        isLarge
      />
      {/*<AgeOptions trans={trans} age={age} setAge={setAge} />*/}
      <ItemList data={items} selectItem={selectItem} />
    </View>
  );
};

export default MainSection;

interface GenderProps {
  trans: Translation;
  setGender: React.Dispatch<React.SetStateAction<GenderKey>>;
  gender: GenderKey;
  isLarge?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const GenderOptions: React.FC<GenderProps> = memo(
  ({trans, gender, setGender, isLarge, style}) => {
    const genders = useMemo(
      () => Object.keys(trans.common.gender),
      [trans.common.gender]
    ) as Array<GenderKey>;

    return (
      <View style={[styles.genButtonCont, style]}>
        {genders.map((item, idx) => (
          <PillButton
            key={item}
            value={item}
            text={trans.common.gender[item]}
            isActive={item === gender}
            setValue={setGender}
            isLeft={idx < genders.length - 1}
            isLarge={isLarge}
            textStyle={{
              color: ROOT.black,
              fontFamily: FONT.pretendardSemiBold,
              fontSize: 30 * SCREEN_RATIO
            }}
          />
        ))}
      </View>
    );
  }
);

interface AgeProps {
  trans: Translation;
  setAge: React.Dispatch<React.SetStateAction<number>>;
  age: number;
  isFullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}

type AgeOptionKey = keyof Translation['common']['age'];

export const AgeOptions: React.FC<AgeProps> = memo(
  ({trans, age, setAge, isFullWidth, style}) => {
    return (
      <View
        style={[
          styles.pillButtonsCont,
          isFullWidth && styles.pillBtn_fullWidth,
          style
        ]}>
        {ageOptions.map((item, idx) => (
          <PillButton
            key={item}
            value={item}
            text={trans.common.age[item.toString() as AgeOptionKey]}
            isActive={item === age}
            setValue={setAge}
            isLeft={idx < ageOptions.length - 1}
            isSmall
            isFullWidth={isFullWidth}
          />
        ))}
      </View>
    );
  }
);

interface PillBtnProps {
  value: GenderKey | number;
  text: string;
  isActive: boolean;
  setValue:
    | React.Dispatch<React.SetStateAction<GenderKey>>
    | React.Dispatch<React.SetStateAction<number>>;
  isLeft: boolean;
  isSmall?: boolean;
  isLarge?: boolean;
  isFullWidth?: boolean;
  textStyle?: StyleProp<TextStyle>;
}

const PillButton: React.FC<PillBtnProps> = memo(
  ({
    value,
    text,
    isActive,
    setValue,
    isLeft,
    isSmall,
    isLarge,
    isFullWidth,
    textStyle
  }) => {
    const onPress = () => setValue(value as any);
    const isLargBtn = value == 50;

    return (
      <TouchableOpacity
        style={[
          styles.pillCont,
          isActive && styles.pillContActive,
          isLeft && styles.pillCont__isLeft,
          isSmall && styles.pillSmall,
          isLarge && styles.is_Large,
          isFullWidth && styles.full_width,
          isLargBtn && {minWidth: 200 * SCREEN_RATIO}
        ]}
        onPress={onPress}>
        <Text
          style={[
            styles.pillTxt,
            isActive && styles.pillTxtActive,
            isSmall && styles.pillSmallTxt,
            textStyle
          ]}>
          {text}
        </Text>
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
  root: {
    marginTop: 11 * SCREEN_RATIO,
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.primary,
    borderRadius: 20 * SCREEN_RATIO,
    padding: 40 * SCREEN_RATIO
    // width: 920 * SCREEN_RATIO,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  refreshBtn: {
    // position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 9999
  },

  refreshSVG: {
    width: 93 * SCREEN_RATIO,
    height: 93 * SCREEN_RATIO
  },

  weatherTxt: {
    fontFamily: FONT.eliceBold,
    fontSize: 34 * SCREEN_RATIO,
    color: ROOT.primary,
    lineHeight: 46 * SCREEN_RATIO,
    letterSpacing: -8
  },
  recommendTxt: {
    fontFamily: FONT.eliceBold,
    fontSize: 34 * SCREEN_RATIO,
    color: ROOT.text_white,
    lineHeight: 46 * SCREEN_RATIO,
    letterSpacing: -8,
    marginBottom: 50 * SCREEN_RATIO
  },

  aiText: {
    fontFamily: FONT.pretendardBold,
    letterSpacing: 0
  },

  pillButtonsCont: {
    flexDirection: 'row',
    marginBottom: 40 * SCREEN_RATIO,
    width: '100%',
    justifyContent: 'space-between'
  },

  genButtonCont: {
    flexDirection: 'row',
    marginBottom: 40 * SCREEN_RATIO,
    width: '100%',
    backgroundColor: '#9B9B9C',
    height: 70 * SCREEN_RATIO,
    borderRadius: 70 * SCREEN_RATIO
  },

  pillBtn_fullWidth: {
    justifyContent: 'space-between'
  },

  pillCont: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    borderRadius: 48 * SCREEN_RATIO
  },

  pillCont__isLeft: {marginRight: 0 * SCREEN_RATIO},

  pillContActive: {
    backgroundColor: ROOT.text_white
  },

  pillTxt: {
    fontFamily: FONT.pretendardSemiBold,
    color: ROOT.text_white,
    fontSize: 25 * SCREEN_RATIO,
    lineHeight: 30 * SCREEN_RATIO,
    paddingHorizontal: 85 * SCREEN_RATIO,
    paddingVertical: 9 * SCREEN_RATIO
  },

  pillTxtActive: {
    color: ROOT.black
  },

  pillSmall: {
    width: 'auto',
    paddingHorizontal: 40 * SCREEN_RATIO
  },

  pillSmallTxt: {
    paddingHorizontal: 0,
    textAlign: 'center'
  },

  is_Large: {
    flex: 1,
    width: 'auto',
    alignItems: 'center',
    height: 70 * SCREEN_RATIO,
    justifyContent: 'center',
    borderWidth: 0
  },

  full_width: {
    width: 150 * SCREEN_RATIO,
    height: 60 * SCREEN_RATIO,
    justifyContent: 'center'
  },

  icon: {
    width: 46 * SCREEN_RATIO,
    height: 46 * SCREEN_RATIO
  },

  msgCont: {
    flexDirection: 'row'
  }
});
