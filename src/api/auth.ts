import {genericPostAPIExecutionWithArgs, postAPIWithArgs} from '../utils/api';
import {GenericAPIResponseUnion} from './types';

export class AuthAPIController {
  token?: string;

  constructor(token?: string) {
    this.token = token;
  }

  static async loginEmail(
    email: string,
    password: string
  ): Promise<GenericAPIResponseUnion> {
    return await genericPostAPIExecutionWithArgs(
      {email, password},
      postAPIWithArgs,
      'login/password',
      'account',
      false,
      false
    );
  }

  static async reissueToken(accessToken: string, refreshToken: string) {
    return await genericPostAPIExecutionWithArgs(
      {accessToken, refreshToken},
      postAPIWithArgs,
      'reset/access-token',
      'token',
      false,
      false
    );
  }

  static async updatePhone(phone: string, userId: number, taskId: string) {
    return await genericPostAPIExecutionWithArgs(
      {phone, userId, taskId},
      postAPIWithArgs,
      'user/update/phone',
      'mirror',
      false,
      false
    );
  }
}
