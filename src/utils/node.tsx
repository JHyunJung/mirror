import React from 'react';
import {StyleProp, Text, TextStyle} from 'react-native';

export const formatText = (
  txt: string,
  textStyle?: StyleProp<TextStyle>,
  variable?: string | number,
  varStyle?: StyleProp<TextStyle>
) => {
  const split = txt.split('/');

  if (split.length > 1) {
    return (
      <>
        <Text style={textStyle}>{split[0]}</Text>
        {variable && <Text style={varStyle}>{variable}</Text>}
        <Text style={textStyle}>{split[1]}</Text>
        {split[2] && <Text style={textStyle}>{split[2] ? split[2] : ''}</Text>}
      </>
    );
  }

  return <Text style={textStyle}>{txt}</Text>;
};
