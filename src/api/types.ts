import {
  GenderBEType,
  SentimentTypes,
  ClosetItemDataObject,
  AIScanRegister,
  SubCategory,
  ItemRecommendObj,
  GeocodeDataObj,
  WeatherDataObj,
  ItemMainDataObj,
  TaskStatusDataObj,
  AIAnalyseResult
} from '../types';

export interface APIErrorResponseData {
  error: {
    code: string;
    message: string;
  };
}

export interface GenericAPIResponseError {
  data: APIErrorResponseData;
  success: false;
}

export interface GenericAPIResponseSuccess {
  data:
    | ClosetItemDataObject[]
    | AIScanRegister
    | ItemRecommendData
    | APIGetWeatherByLatLngSuccessData
    | ItemMainDataObj[]
    | TaskStatusDataObj
    | AIAnalyseResult;

  success: true;
}

export type GenericAPIResponseUnion =
  | GenericAPIResponseError
  | GenericAPIResponseSuccess;

export interface APILoginEmailData {
  accessToken: TokenData;
  accountId: number;
  name: string;
  refreshToken: TokenData;
}

export interface TokenData {
  createdAt: string;
  expiredAt: string;
  token: string;
}

export interface JWTTokenDecode {
  auth: string; // ROLE_USER
  exp: number; // 1674578012
  sub: string; // test@catsrun.io
}

export interface HomeStatisticData {
  count: number;
  sentiments: HomeStatisticSentiments;
}

export interface HomeStatisticSentiments {
  CHIC: number;
  ELEGANCE: number;
  LOVELY: number;
  NATURAL: number;
  ATHLEISURE: number;
  MINIMAL: number;
  CLASSIC: number;
  LUXURY: number;
  ETHNIC: number;
  ROMANTIC: number;
  FEMININE: number;
  NEWTRO: number;
  UTILITY: number;
  CASUAL: number;
}

export type APIType = 'account' | 'mirror' | 'task' | 'recommend' | 'weather';

export type ItemRegisterType = 'MODEL' | 'PARTICIPANT';

export interface GetClosetFilteredItemParams {
  gender: GenderBEType;
  page: number;
  registerType?: ItemRegisterType;
  sentimentType: SentimentTypes;
  size: number;
}

export interface GetHomeFilteredItemParams {
  gender: GenderBEType;
  brandName: string;
  registerType: ItemRegisterType;
}

export type ItemRecommendData = Record<SubCategory, ItemRecommendObj>;

export interface APIGetWeatherByLatLngSuccessData {
  geocode: GeocodeDataObj;
  weather: WeatherDataObj;
}
