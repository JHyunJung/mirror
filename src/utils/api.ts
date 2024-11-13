import {APIType, GenericAPIResponseUnion} from '../api/types';
import navigation from '../app/navigation';
import {ScenceKey} from '../global';
import {Config} from '../global/config';
import {RequestType} from '../types';
import {isValidToken} from './auth';
import {removeNullKey} from './common';

// Get API endpoint
export const getAPIEndPoint = (url: string): string => {
  const baseUrl = Config.BASE_URL_API + url;

  return baseUrl;
};

interface RequestInfo {
  method: RequestType;
  headers: {
    Accept: string;
    'Content-Type': string;
    Authorization?: string;
  };
  body?: string | FormData;
  signal?: AbortSignal;
}

// Send API request to BE
export const sendAPIRequest = async <T>(
  method: RequestType,
  url: string,
  reqData?: T,
  isAuthenticated?: boolean,
  signal?: AbortSignal,
  isNotAuthScreen?: boolean,
  token?: string,
  isFormData?: boolean
): Promise<GenericAPIResponseUnion> => {
  const reqOption: RequestInfo = {
    method,
    headers: {
      Accept: 'application/json',
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json'
    },
    signal
  };

  if (method !== 'GET' && reqData) {
    reqOption.body = isFormData ? reqData : JSON.stringify(reqData);
  }

  if (isAuthenticated) {
    const accessToken = token ? token : await isValidToken(isNotAuthScreen);

    if (!accessToken) {
      // console.log('invalid access token')
      // navigation.resetRoot(ScenceKey.AuthNavigator)
    }

    reqOption.headers.Authorization = accessToken as string;
  }

  return (await fetch(getAPIEndPoint(url), reqOption)).json();
};

export const genericAPIExecutionWithParams = async <
  T extends Record<string, unknown>
>(
  method: RequestType,
  apiType?: APIType,
  name?: string,
  params?: T,
  isAuth?: boolean,
  isNotAuthScreen?: boolean,
  token?: string,
  isFormData?: boolean
): Promise<GenericAPIResponseUnion | undefined> => {
  const baseUrl =
    (apiType ? `/${apiType}` : '') + (name ? `/${name}` : params ? '/' : '');

  const isCloset = apiType === 'closet' || baseUrl.includes('item/public');
  const query = params
    ? isCloset
      ? getClosetFilterParams(params)
      : getFetchParams(params)
    : '';

  try {
    const res = await sendAPIRequest(
      method,
      baseUrl + query,
      undefined,
      isAuth,
      undefined,
      isNotAuthScreen,
      token,
      isFormData
    );

    if ('success' in res && res?.success) {
      console.log(`$API - ${baseUrl + query} - success`);
    } else {
      console.log(`API - ${baseUrl + query} - failed`, res);
    }

    return res;
  } catch (err) {
    console.log(err);
  }
};

export const getClosetFilterParams = <T extends Record<string, unknown>>(
  args: T
) => {
  const filtered = Object.entries(args).reduce(
    (acc: Record<string, unknown>, [key, value]) => {
      if (Array.isArray(value)) {
        if (value.length) {
          acc[key] = value;
        }
      } else {
        if (value) {
          acc[key] = value;
        }
      }

      return acc;
    },
    {}
  );
  const lastIndex = Object.keys(filtered).length - 1;

  return Object.entries(filtered).reduce((txt: string, [key, value], index) => {
    const isLastIndex = lastIndex === index;

    if (!Array.isArray(value)) {
      txt = txt + `${key}=${value}${isLastIndex ? '' : '&'}`;
    } else {
      value.map((item, id) => {
        const isLast = value.length - 1 === id;

        txt = txt + `${key}=${item}${isLastIndex && isLast ? '' : '&'}`;
      });
    }

    return txt;
  }, '?');
};

export const getFetchParams = <T extends Record<string, unknown>>(req: T) => {
  const formattedReq = removeNullKey(req);

  const lastIndex = Object.keys(formattedReq).length - 1;

  const entries = Object.entries(formattedReq).map(
    ([key, value]: [string, unknown], id: number) => {
      const isNumber = typeof value === 'number';
      const valueString = value ? (isNumber ? value.toString() : value) : '';

      const entry = value
        ? key + '=' + valueString + (lastIndex === id ? '' : '&')
        : '';

      return entry;
    }
  );

  return `?${entries.join('')}`;
};

// Navigate back to Authentication:
export const navigateToAuth = () =>
  navigation.changeStack(ScenceKey.AdminLogin);

export const genericPostAPIExecutionWithArgs = async <T>(
  args: T,
  api: (
    vars: T,
    name?: string,
    apiType?: string,
    isAuth?: boolean,
    signal?: AbortSignal,
    isNotAuthScreen?: boolean,
    token?: string,
    method?: RequestType,
    isFormData?: boolean
  ) => Promise<GenericAPIResponseUnion>,
  name: string,
  apiType: string,
  isNotAuthScreen?: boolean,
  isAuth: boolean | undefined = true,
  token?: string,
  method?: RequestType,
  isFormData?: boolean
) => {
  try {
    const res = await api(
      {...args},
      name,
      apiType,
      isAuth,
      undefined,
      isNotAuthScreen,
      token,
      method,
      isFormData
    );

    if (
      (res && 'success' in res && res.success) ||
      (res && 'data' in res && 'accessToken' in res.data)
    ) {
      console.log(`POST ${name} - success`);
      return res;
    } else {
      console.log(`POST ${name} - fail`, res, args);
      return res;
    }
  } catch (err) {
    throw new Error('Network Error');
  }
};

// Generic POST request operation
export const postAPIWithArgs = async <T>(
  args: T,
  name?: string,
  apiType?: string,
  isAuth: boolean | undefined = true,
  signal?: AbortSignal,
  isNotAuthScreen?: boolean,
  token?: string,
  method?: RequestType,
  isFormData?: boolean
) => {
  const url = `/${apiType}` + (name ? `/${name}` : '');
  console.log('POST - ', url, args);

  return await sendAPIRequest(
    method || 'POST',
    url,
    args,
    isAuth,
    signal,
    isNotAuthScreen,
    token,
    isFormData
  );
};
