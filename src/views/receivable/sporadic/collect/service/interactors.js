// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

// export async function batchTableList(params) {
//   const { data } = await Api.baseApi({ ...params, ratio: params.ratio / 100 }, 'batchTableList');
//   return data;
// }
// export async function batchSave(params) {
//   const { data } = await Api.baseApi({ ...params, ratio: params.ratio / 100 }, 'batchSave');
//   Message.success('批量减免成功');
//   return data;
// }
// export async function batchTotal(params) {
//   const { data } = await Api.baseApi({ ...params, ratio: params.ratio / 100 }, 'batchTotal');
//   return data?.penalAmount || 0;
// }

/**
 * 获取dialog中tableData
 */
export async function getTableData(params, urlName, type = 'base') {
  try {
    if (type === 'core') {
      const { data } = await Api.coreApi(params, urlName);
      return data;
    } else {
      const { data } = await Api.baseApi(params, urlName);
      return data;
    }
  } catch (error) {
    return { records: [], total: 0 };
  }
}

export async function createSporadicCollect(params) {
  const { data } = await Api.baseApi(params, 'createSporadicCollect');
  Message.success('操作成功');
  return data;
}
