import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function handleConfirm(params) {
  await Api.baseApi(params, 'confirm');
  await store.dispatch('table/getTableData');
  Message.success('操作成功');
}
