// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function batchTableList(params) {
  const { data } = await Api.baseApi(params, 'batchTableList');
  return data;
}
export async function batchSave(params) {
  const { data } = await Api.baseApi(params, 'batchSave');
  Message.success('应收批量调整成功');
  return data;
}
export async function batchTotal(params) {
  const { data } = await Api.baseApi(params, 'batchTotal');
  return data?.totalReceivableAmount || 0;
}
