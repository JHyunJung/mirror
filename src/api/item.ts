import axios, {AxiosResponse} from 'axios';
import {genericAPIExecutionWithParams, getAPIEndPoint} from '../utils/api';
import {GetClosetFilteredItemParams} from './types';
import {isValidToken} from '../utils/auth';
import {GenderBEType} from '../types';

export class ItemAPIController {
  token?: string;

  constructor(token?: string) {
    this.token = token;
  }

  static async getStatistic() {
    return await genericAPIExecutionWithParams(
      'GET',
      'mirror',
      'item/statistics',
      undefined,
      true,
      true
    );
  }

  static async getClosetFilteredItems(params: GetClosetFilteredItemParams) {
    return await genericAPIExecutionWithParams(
      'GET',
      'mirror',
      'item/filter',
      {...params},
      true,
      true
    );
  }

  // static async getHomeFilteredItems(params: GetHomeFilteredItemParams) {}

  static async addItemTask(
    file: FormData
  ): Promise<AxiosResponse['data'] | undefined> {
    const token = await isValidToken(true);
    const url = getAPIEndPoint('/task/add');

    if (token) {
      try {
        const res = await axios.post(url, file, {
          headers: {
            Accept: 'application/json',
            Authorization: token,
            'Content-Type': 'multipart/form-data'
          }
        });

        return res.data;
      } catch (err: any) {
        throw new Error(err.message);
      }
    }
  }

  static async getTaskDetail(taskId: string) {
    return await genericAPIExecutionWithParams(
      'GET',
      'mirror',
      `item/${taskId}`,
      undefined,
      true,
      true
    );
  }

  static async getTaskDetailPublic(taskId: string) {
    return await genericAPIExecutionWithParams(
      'GET',
      'item',
      `full/${taskId}`,
      undefined,
      true,
      true
    );
  }

  static async getItemRecommend(taskId: string, status?: string) {
    return await genericAPIExecutionWithParams(
      'GET',
      'recommend',
      `mirror/item/list/${taskId}`,
      {status},
      true,
      true
    );
  }

  static async getMainItems(
    age: number = 10,
    gender: GenderBEType = 'W',
    weatherMsg: string = '구름많음'
  ) {
    return await genericAPIExecutionWithParams(
      'GET',
      'recommend',
      `mirror/main/filter`,
      {age, gender, weatherMsg},
      true,
      true
    );
  }

  static async getTaskStatus(taskId: string) {
    return await genericAPIExecutionWithParams(
      'GET',
      'task',
      `status/${taskId}`,
      undefined,
      true
    );
  }
}
