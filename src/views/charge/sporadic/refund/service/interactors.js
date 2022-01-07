// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function handleRefund(params) {
  const { data } = await Api.baseApi(params, 'charge-confirm');
  Message.success('操作成功');
  return data;
}
