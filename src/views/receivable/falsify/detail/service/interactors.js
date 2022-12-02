// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function batchTableList(params) {
  const { data } = await Api.baseApi({ ...params, ratio: params.ratio / 100 }, 'batchTableList');
  return data;
}
export async function batchSave(params) {
  const { data } = await Api.baseApi({ ...params, ratio: params.ratio / 100 }, 'batchSave');
  Message.success('批量调整成功');
  return data;
}
export async function batchTotal(params) {
  const { data } = await Api.baseApi({ ...params, ratio: params.ratio / 100 }, 'batchTotal');
  return data?.penalAmount || 0;
}

export async function fetch(params, urlName) {
  const { data } = await Api.baseApi(params, urlName);
  return data;
}
