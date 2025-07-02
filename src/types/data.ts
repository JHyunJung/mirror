import {SubCategory} from './common';
export interface ClosetItemDataObject {
  mirrorItemId: number;
  thumbnail: string;
  taskId: string;
}

export interface AIScanRegister {
  userId: number;
}

export interface AIScanResult {
  accountId: number;
  imagePath: string;
  pendingCount: number;
  taskId: string;
}

export interface AIAnalyseResult {
  thumbnail: 'https://storage.googleapis.com/closet-proto/MAIN_ITEM/2408020640302524237a-24b7-4e03-97fe-7e2cc01d267c.jpg';
  predict: AIScanResultPredict;
  description: string;
}

export interface AIScanResultSentimentPerCategory {
  chic: number;
  lovely: number;
  elegance: number;
  ethnic: number;
  classic: number;
  natural: number;
  sexy: number;
  vintage: number;
  active: number;
  wild: number;
}

export type AIScanResultSentiment = Record<
  SubCategory,
  AIScanResultSentimentPerCategory
>;

export interface AIScanObjectNumeric {
  english_korea: Record<string, string>;
  english: Record<string, string>;
  korean: Record<string, string>;
}

export type AIScanObjects = Record<SubCategory, AIScanObjectDetails>;
export interface AIScanObjectDetails {
  object_detection: number[];
  numeric: AIScanObjectNumeric;
}
export interface AIScanResultPredict {
  sentiment: AIScanResultSentiment;
  userInfo: {
    closetId: number;
    userId: string;
  };
  objects: AIScanObjects;
  look_title: string;
}

export interface ItemRecommendObj {
  image_link: string;
  id: string;
  title: string;
  mobile_link: string | null;
  scores: number;
  sentence: string;
  sap_price: number | null;
  event_words: string | null;
  floorMap: string | null;
  coupon: string;
  normal_price: number;
  category_name4: string | null;
  category_name3: string | null;
  brand: string;
  qr: string | null;
}

export interface GeocodeDataObj {
  fullAddress: string;
  region1: string;
  region2: string;
  region3: string;
  region4: string;
}
export interface WeatherDataObj {
  msg: string;
  pcp: null;
  pop: null;
  pty: null;
  reh: string | null;
  sky: null;
  sno: null;
  tmn: string | null;
  tmx: string | null;
  wsd: string | null;
  sentence: string | null;
}

export interface ItemMainDataObj {
  collection: string;
  coupon: string;
  ep_id: string;
  id: string;
  manufactureDefineNumber: string;
  normalPrice: number;
  sapPrice: number;
  floorMap: string;
  season: string;
  supplierName: string;
  thumbnail: string;
  title: string;
  brand: string;
  qr: string | null;
}

export interface TaskStatusDataObj {
  closetId: number;
  defaultImagePath: string;
  itemList: any;
  status: 'DONE' | 'PENDING' | 'FAILED';
  taskId: string;
}
