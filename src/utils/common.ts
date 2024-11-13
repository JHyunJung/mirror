import {Resources} from '../global';
import {PopupModalContentName, Translation, WeatherMessageType} from '../types';

export type ValidationType =
  | 'email'
  | 'password'
  | 'nickname'
  | 'name'
  | 'dob'
  | 'phone';

export const REGEX: Record<ValidationType, RegExp> = {
  email:
    /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*[@]{1}[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*[.]{1}[a-zA-Z]{2,3}$/i, // 숫자 또는 알파벳으로 시작 (대문자도 허용), 중간에 -, _, . 문자가 올 수 있음, @ 는 무조건 하나, @ 뒤에 온점 무조건 하나
  // password: /^(?=.*[A-Za-z])(?=.*\d)[A_Za-z\d]{8,}$/, // 최소 8자, 하나 이상의 문자와 숫자
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/, // 최소 8자, 하나 이상의 문자와 숫자
  nickname: /^[\w\Wㄱ-ㅎㅏ-ㅣ가-힣]{2,}$/, // 숫자, 영문, 한글, 특수문자 가능, (최소 2자 이상)
  name: /^[가-힣a-zA-Z]{2,}$/, // 한글과 영어만 가능, 최소 2자 이상
  // dob: /^(19[0-9][0-9]|20\d{2})(0[0-9]|1[0-2])(0[1-9]|[1-2][0-9]|3[0-1])$/,
  dob: /([0-9]{4}-([0-9]{2})-([0-9]{2}))/,
  phone: /(^01.{1}|[0-9]{3})([0-9]+)([0-9]{4})/
};

// Get modal content text by type
export const getPopupModalText = (
  type: PopupModalContentName,
  trans: Translation
) => {
  if (type && typeof type === 'string') {
    if (trans.errors[type]) {
      return trans.errors[type];
    } else {
      return type;
    }
  }
};

// Remove all null pair value key
export const removeNullKey = <T extends Record<string, unknown>>(obj: T) =>
  Object.entries(obj).reduce((acc: Record<string, unknown>, [key, value]) => {
    if (value) {
      acc[key] = value;
    }

    return acc;
  }, {});

// Get Max value of object keys
export const getObjKeyMaxValueAndSum = (obj: Record<string, number>) => {
  const valueArray = Object.values(obj);
  const sum = valueArray.reduce((acc, item) => acc + item, 0);

  const max = Math.max(...(valueArray as any));

  return {
    sum,
    max
  };
};

// Object key value pair inverter
export const objectKeyValueInverter = (obj: Record<any, any>) =>
  Object.entries(obj).reduce((invertedObj: Record<any, any>, [key, value]) => {
    invertedObj[value] = key;

    return invertedObj;
  }, {});

export const getWeatherImgByMessage = (
  msg: string,
  trans: Translation,
  isOutOfService: boolean
) => {
  const formattedMsg = objectKeyValueInverter(trans.weatherMessage)[
    msg
  ] as WeatherMessageType;

  if (isOutOfService) {
    return Resources.weather.oos;
  }

  switch (formattedMsg) {
    case 'blur':
      return Resources.weather.blur;
    case 'cloudyRainy':
      return Resources.weather.cloudyRainy;
    case 'cloudyRainy2':
      return Resources.weather.cloudyRainy2;
    case 'cloudyRainySnow':
      return Resources.weather.cloudyRainySnow;
    case 'cloudyRainySnow2':
      return Resources.weather.cloudyRainySnow2;
    case 'cloudySnowery':
      return Resources.weather.cloudySnowery;
    case 'cloudySnowery2':
      return Resources.weather.cloudySnowery2;
    case 'cloudySnowy':
      return Resources.weather.cloudySnowy;
    case 'cloudySnowy2':
      return Resources.weather.cloudySnowy2;
    case 'lotsOfCloud':
      return Resources.weather.lotsOfCloud;
    case 'mostlySunny':
      return Resources.weather.mostlySunny;
    case 'sunny':
      return Resources.weather.sunny;
    default:
      return Resources.weather.blur;
  }
};
