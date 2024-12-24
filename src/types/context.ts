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
  setShowQRButton: React.Dispatch<React.SetStateAction<boolean>>;
  showQRButton: boolean;
  setBackDrop: React.Dispatch<React.SetStateAction<boolean>>;
  setInitialRoute: React.Dispatch<React.SetStateAction<string | null>>;
  initialRoute: string | null;
  backdrop: boolean;
  errorModal: PopupModalContentName;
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
}
