// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function batchTableList(params) {
  return new Promise(async (resolve, reject) => {
    try {
      console.log(params);
      const { data } = await Api.baseApi({ ...params }, 'batchTableList');
      console.log(data, 'data');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}
export async function batchSave(params, option) {
  const { data } = await Api.baseApi(
    { ...params, adjustRatio: params?.adjustRatio ? params?.adjustRatio / 100 : '' },
    'batchSave',
    option
  );
  Message.success('应收批量调整成功');
  return data;
}
export async function batchTotal(params) {
  const { data } = await Api.baseApi({ ...params }, 'batchTotal');
  return data?.totalAmount || 0;
}

// 获取当前月
export function getDefaultMonth() {
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
  return `${year}-${month}`;
}
