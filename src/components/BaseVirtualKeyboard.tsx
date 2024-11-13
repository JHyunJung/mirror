import React, {memo, useCallback, useMemo} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {FONT, ROOT, SCREEN_RATIO, SVGIcons} from '../global';

const KEY_SIZE = 73 * SCREEN_RATIO;
const KEY_SIZE_LARGE = 114 * SCREEN_RATIO;

interface Props {
  onPress: (key: string) => void;
  keyboard: Record<number, string[]>;
}

const BaseVirtualKeyboard: React.FC<Props> = ({onPress, keyboard}) => {
  const rows = useMemo(() => Object.keys(keyboard), [keyboard]);

  const renderRow = (row: string) => (
    <Row row={keyboard[+row]} key={row} onPress={onPress} />
  );

  return <View style={styles.root}>{rows.map(renderRow)}</View>;
};

export default BaseVirtualKeyboard;

interface RowProps {
  row: string[];
  onPress: (key: string) => void;
}

const Row: React.FC<RowProps> = memo(({row, onPress}) => {
  const renderControlKey = useCallback((key: string) => {
    if (key === 'up') {
      return <SVGIcons.UpSVG size={39 * SCREEN_RATIO} />;
    }

    if (key === 'back') {
      return (
        <SVGIcons.ArrowLeft
          width={39 * SCREEN_RATIO}
          height={28 * SCREEN_RATIO}
        />
      );
    }

    return <Text style={styles.key}>{key}</Text>;
  }, []);

  const renderKey = useCallback(
    (key: string) => {
      const isLarge = key === '!#1' || key === 'back' || key === 'ABC';
      const isUp = key === 'up' || key === '1/2' || key === '2/2';
      const shortLeft = key === '‘';
      const shortRight = key === '•';

      return (
        <TouchableOpacity
          key={key}
          onPress={() => onPress(key)}
          style={[
            styles.keyButton,
            isLarge && styles.keyLarge,
            isUp && styles.keyUp,
            shortLeft && {
              marginLeft: 42 * SCREEN_RATIO
            },
            shortRight && {marginRight: 42 * SCREEN_RATIO}
          ]}>
          {renderControlKey(key)}
        </TouchableOpacity>
      );
    },
    [onPress, renderControlKey]
  );

  return <View style={styles.row}>{row.map(renderKey)}</View>;
});

const styles = StyleSheet.create({
  root: {
    marginTop: 32 * SCREEN_RATIO
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20 * SCREEN_RATIO
  },
  keyButton: {
    borderWidth: 2 * SCREEN_RATIO,
    borderColor: ROOT.text_white,
    width: KEY_SIZE,
    height: KEY_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10 * SCREEN_RATIO
  },
  key: {
    color: ROOT.text_white,
    fontFamily: FONT.pretendardMed,
    fontSize: 31 * SCREEN_RATIO
  },

  keyLarge: {
    width: KEY_SIZE_LARGE,
    backgroundColor: ROOT.slate_grey,
    borderColor: ROOT.slate_grey
  },

  keyUp: {
    backgroundColor: ROOT.slate_grey,
    borderColor: ROOT.slate_grey
  }
});
