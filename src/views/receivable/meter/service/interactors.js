import store from '@/store';
import { Message, MessageBox } from 'element-ui';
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

export async function unlock(id) {
  MessageBox.confirm(`请确认是否取消锁定`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    customClass: 'danger-msg',
    center: true,
    roundButton: true,
  })
    .then(async () => {
      await Api.baseApi({ id }, 'unlock');
      await store.dispatch(`table/getTableData`);
      await store.dispatch(`statistics/getStatisticData`);
      Message.success('取消锁定成功');
    })
    .catch((err) => {
      console.log(err);
    });
}
