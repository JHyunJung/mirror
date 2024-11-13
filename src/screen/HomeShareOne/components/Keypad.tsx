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
          <SVGIcons.ArrowLeft width={18} />
        </TouchableOpacity>
      );
    }

    if (key === 'delete') {
      return (
        <TouchableOpacity style={styles.key} key={key} onPress={handlePress}>
          <Text style={styles.delete}>전체삭제</Text>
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
    marginTop: 60 * SCREEN_RATIO
  },

  key: {
    width: '15%',
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 115 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO,
    marginBottom: 20 * SCREEN_RATIO
  },

  text: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardMed,
    fontSize: 45 * SCREEN_RATIO
  },

  delete: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardReg,
    fontSize: 35 * SCREEN_RATIO,
    flexWrap: 'wrap',
    marginHorizontal: 30 * SCREEN_RATIO
  }
});

const keys = [
  '1',
  '2',
  '3',
  '4',
  '5',
  'back',
  '6',
  '7',
  '8',
  '9',
  '0',
  'delete'
];
