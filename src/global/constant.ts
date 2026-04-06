import {GenderBEType, GenderKey} from '../types';

export const ScenceKey = {
  // Auth
  AdminLogin: 'AdminLogin',

  WelcomeScreen: 'WelcomeScreen',
  WelcomeScreenMusinsa: 'WelcomeScreenMusinsa',

  //Tab Navigation
  TabNavigator: 'TabNavigator',
  HomeNavigator: 'HomeNavigator',
  ClosetNavigator: 'ClosetNavigator',

  // Home Navigation
  HomeScreen: 'HomeScreen',
  HomeQR: 'HomeQR',
  HomeAIScan: 'HomeAIScan',
  HomeCamera: 'HomeCamera',
  HomeAIResult: 'HomeAIResult',
  HomeShareOne: 'HomeShareOne',
  HomeShareTwo: 'HomeShareTwo',
  HomeShare: 'HomeShare',

  // Closet AI Result
  ClosetAIResult: 'ClosetAIResult',

  ClosetScreen: 'ClosetScreen',
  // Vton Result
  VtonResult: 'VtonResult',
  VtonShareOne: 'VtonShareOne',
  VtonShareTwo: 'VtonShareTwo'
};

export const ageOptions = [10, 20, 30, 40, 50];

export const asyncStorage = {
  guideActive: 'guideActive',
  brandName: 'brandName',
  tutorial: 'tutorial',
  eventScreenShow: 'eventScreenShow',
  outfitCreateGuide: 'outfitCreateGuide',
  userAvatar: 'userAvatar'
};

export const secureStorage = {
  token: 'localToken',
  user: 'localUser'
};

export const keyboard: Record<number, string[]> = {
  1: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  2: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  3: ['up', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  4: ['!#1', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'back']
};

export const keyboard2: Record<number, string[]> = {
  2: ['+', 'x', '÷', '=', '/', '₩', '<', '>', '(', ')'],
  3: ['1/2', '!', '@', '#', '~', '%', '^', '&', '*', '-'],
  4: ['ABC', "'", '"', ':', ';', ',', '.', '?', 'back']
};

export const keyboard3: Record<number, string[]> = {
  2: ['‘', '_', '\\', '|', '{', '}', '[', ']', '•'],
  3: ['2/2', '○', '●', '◻︎', '◼︎', '◇', '◆', '$', '€', '£'],
  4: ['ABC', '￥', '°', '※', '«', '»', '¡', '¿', 'back']
};

export const genderMappingBE: Record<GenderKey, GenderBEType> = {
  male: 'M',
  female: 'W'
};

export const sentimentMapping = {
  ACTIVE: 'ATHLEISURE',
  CHIC: 'MINIMAL',
  CLASSIC: 'CLASSIC',
  ELEGANCE: 'LUXURY',
  ETHNIC: 'ETHNIC',
  LOVELY: 'ROMANTIC',
  SEXY: 'FEMININE',
  VINTAGE: 'NEWTRO',
  WILD: 'UTILITY',
  NATURAL: 'CASUAL'
};

export const INACTIVE_TIMEOUT = 30000;
export const INACTIVE_TIME = 30;
