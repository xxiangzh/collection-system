// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function batchTableList(params) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi({ ...params, ratio: params.ratio / 100 }, 'batchTableList');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}
export async function batchSave(params) {
  const { data } = await Api.baseApi({ ...params, adjustRatio: params?.adjustRatio / 100 }, 'batchSave');
  Message.success('应收批量调整成功');
  return data;
}
export async function batchTotal(params) {
  const { data } = await Api.baseApi({ ...params, ratio: params.ratio / 100 }, 'batchTotal');
  return data?.totalAmount || 0;
}
