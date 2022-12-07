// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function handleSave(params, type) {
  await Api.baseApi(params, type);
  Message.success('操作成功');
}

export async function fetch(params, urlName) {
  const { data } = await Api.baseApi(params, urlName);
  return data;
}
