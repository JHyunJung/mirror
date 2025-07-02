import {jwtDecode} from 'jwt-decode';
import {APILoginEmailData, JWTTokenDecode} from '../api/types';
import {
  secureRemoveAValue,
  secureRetrieveAValue,
  secureStoreAValue
} from './data';
import {AuthAPIController} from '../api/auth';
import {secureStorage} from '../global';
import {navigateToAuth} from './api';

let hasReissued = false;

// Check if token is expired
const isTokenExpired = (date: number): boolean => {
  let expiryDate = 0;
  const currentDate = +new Date();
  const dateLength = date.toString().length;

  expiryDate = dateLength === 10 ? +new Date(date * 1000) : +new Date(date);

  return expiryDate < currentDate;
};

export const isValidToken = async (
  isNotAuthScreen?: boolean,
  data?: any
): Promise<any> => {
  console.log('is not auth screen:', isNotAuthScreen);

  let auth: any;

  if (data) {
    auth = data;
  } else {
    auth = await secureRetrieveAValue(secureStorage.token);
  }

  if (!auth) {
    console.log('isValidToken - no auth data');
    isNotAuthScreen && navigateToAuth();
    return;
  }

  if (!auth.accessToken || !auth.refreshToken) {
    console.log('isValidToken - no auth token');
    isNotAuthScreen && navigateToAuth();
    return;
  }

  const {accessToken, refreshToken} = auth as APILoginEmailData;
  const accessTokenExp = jwtDecode(accessToken.token) as JWTTokenDecode;
  const refreshTokenExp = jwtDecode(refreshToken.token) as JWTTokenDecode;

  if (isTokenExpired(accessTokenExp.exp)) {
    // refresh token expiry date check
    console.log('isValidToken - access token expired', accessToken);

    if (isTokenExpired(refreshTokenExp.exp) && !hasReissued) {
      console.log('isValidToken - refresh token expired', refreshToken);

      secureRemoveAValue(secureStorage.token);
      isNotAuthScreen && navigateToAuth();
      return;
    } else {
      console.log('isValidToken - refresh token valid');
      hasReissued = true;

      const res = await AuthAPIController.reissueToken(
        accessToken.token,
        refreshToken.token
      );
      if (res && 'success' in res && res.success) {
        await secureStoreAValue(res.data, secureStorage.token);
        return (res.data as any).accessToken;
      } else {
        isNotAuthScreen && navigateToAuth();
      }
    }
  } else {
    console.log('isValidToken - access token valid');
    console.log(accessToken);
    hasReissued = false;
    return accessToken.token;
  }
};
