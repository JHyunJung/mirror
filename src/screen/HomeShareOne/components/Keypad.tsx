import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {FONT, ROOT, SCREEN_RATIO, SVGIcons} from '../../../global';

interface Props {
  onPress: (key: string) => void;
}

const Keypad: React.FC<Props> = ({onPress}) => {
  const renderKey = (key: string) => {
    const handlePress = () => onPress(key);

    if (key === 'back') {
      return (
        <TouchableOpacity style={styles.key} key={key} onPress={handlePress}>
          <SVGIcons.ArrowLeft width={40} />
        </TouchableOpacity>
      );
    }

    if (key === 'delete') {
      return (
        <TouchableOpacity
          style={[styles.key, {justifyContent: 'center'}]}
          key={key}
          onPress={handlePress}>
          <Text style={styles.delete}>전체</Text>
          <Text style={styles.delete}>삭제</Text>
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity style={styles.key} key={key} onPress={handlePress}>
        <Text style={styles.text}>{key}</Text>
      </TouchableOpacity>
    );
  };

  return <View style={styles.root}>{keys.map(renderKey)}</View>;
};

export default Keypad;

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 60 * SCREEN_RATIO,
    maxWidth: 710 * SCREEN_RATIO,
    gap: 20 * SCREEN_RATIO,
    alignSelf: 'center'
  },

  key: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    justifyContent: 'center',
    alignItems: 'center',
    height: 100 * SCREEN_RATIO,
    width: 100 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO
  },

  text: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardMed,
    fontSize: 45 * SCREEN_RATIO
  },

  delete: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardReg,
    fontSize: 24 * SCREEN_RATIO
  }
});

const keys = [
  '1',
  '2',
  '3',
  '4',
  '5',
  'delete',
  '6',
  '7',
  '8',
  '9',
  '0',
  'back'
];
