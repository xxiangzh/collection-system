import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function lockDetail(projectId) {
  const { data } = await Api.baseApi({ id: projectId }, 'lockDetail');
  return data;
}

export async function receivableDetail(projectId) {
  const { data } = await Api.baseApi({ id: projectId }, 'receivableDetail');
  return data;
}

/**
 * 子类型详情
 * @id 子类型id
 */
export async function lock(projectId) {
  await Api.baseApi({ id: projectId }, 'lock');
  await store.dispatch(`table/getTableData`);
  await store.dispatch(`statistics/getStatisticData`);
  Message.success('锁定成功');
}

export async function receivable(projectId) {
  await Api.baseApi({ id: projectId }, 'receivable');
  await store.dispatch(`table/getTableData`);
  await store.dispatch(`statistics/getStatisticData`);
  Message.success('应收生成成功');
}
