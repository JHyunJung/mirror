import {
  APIGetWeatherByLatLngSuccessData,
  HomeStatisticData,
  ItemRecommendData
} from '../api/types';
import {PopupModalContentName} from './common';
import {Translation} from './settings';

export interface AppContextType {
  trans: Translation;
  lang: string;
  language: string;
  setShowQRButton: React.Dispatch<React.SetStateAction<boolean>>;
  showQRButton: boolean;
  setBackDrop: React.Dispatch<React.SetStateAction<boolean>>;
  setInitialRoute: React.Dispatch<React.SetStateAction<string | undefined>>;
  initialRoute: string | undefined;
  backdrop: boolean;
  errorModal: PopupModalContentName | undefined;
  setErrorModal: React.Dispatch<
    React.SetStateAction<PopupModalContentName | undefined>
  >;
  openErrorModal: boolean;
  setOpenErrorModal: React.Dispatch<React.SetStateAction<boolean>>;
  handlePopupNotice: (type: PopupModalContentName) => void;
}

export interface ItemContextType {
  statistic?: HomeStatisticData;
  itemRecommend: ItemRecommendData | null;
  setItemRecommend: React.Dispatch<
    React.SetStateAction<ItemRecommendData | null>
  >;
  setUpdateList: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface PermissionContextType {
  weather: APIGetWeatherByLatLngSuccessData;
  setUpdateWeather: React.Dispatch<React.SetStateAction<boolean>>;
  coords: {latitude: number; longitude: number};
  permission: Record<string, boolean | string>;
}
