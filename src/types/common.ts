import {
  NavigationProp,
  ParamListBase,
  RouteProp
} from '@react-navigation/native';

import {Translation} from './settings';

export type RequestType = 'POST' | 'GET' | 'PUT' | 'DELETE';

export interface GenericRouteType {
  navigation: NavigationProp<ParamListBase>;
  route: RouteProp<ParamListBase>;
}

export type GenderKey = keyof Translation['common']['gender'];

export type PopupModalContentName = 'invalidInfo';

export type ValueOfObject<T> = T[keyof T];

export type GenderBEType = 'M' | 'W';

export type AgeOptions = 10 | 20 | 30 | 40 | 50 | 60;

export type SentimentTypes =
  | 'ACTIVE'
  | 'CHIC'
  | 'CLASSIC'
  | 'ELEGANCE'
  | 'ETHNIC'
  | 'LOVELY'
  | 'NATURAL'
  | 'SEXY'
  | 'VINTAGE'
  | 'WILD';

export type SubCategory =
  | 'outer'
  | 'top'
  | 'pants'
  | 'skirt'
  | 'one_piece'
  | 'shirt/blouse'
  | 'outerwear'
  | 'dress';

export type SentimentAIScanResult =
  | 'acive'
  | 'chic'
  | 'classic'
  | 'elegance'
  | 'ethnic'
  | 'lovely'
  | 'natural'
  | 'sexy'
  | 'vintage'
  | 'wild';

export type WeatherMessageType = keyof Translation['weatherMessage'];
