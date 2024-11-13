import {GenderBEType} from '../types';
import {
  genericAPIExecutionWithParams,
  genericPostAPIExecutionWithArgs,
  postAPIWithArgs
} from '../utils/api';
import {GenericAPIResponseUnion} from './types';

export class CommonAPIController {
  static async registerUser(
    age: string,
    gender: GenderBEType
  ): Promise<GenericAPIResponseUnion> {
    return await genericPostAPIExecutionWithArgs(
      {age, gender},
      postAPIWithArgs,
      'register',
      'mirror/user',
      false,
      false
    );
  }

  static async getWeather(
    lat: number,
    lon: number,
    targetDate: string
  ): Promise<GenericAPIResponseUnion | undefined> {
    return await genericAPIExecutionWithParams(
      'POST',
      'weather',
      undefined,
      {lat, lon, targetDate},
      true,
      true
    );
  }
}
