// import { Message } from 'element-ui';
import Api from './api';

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
  // Message.success('操作成功');
  return data;
}

// serPay 存储参数
export async function setPay(params) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi(params, 'setPay');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

export async function fetch(params, urlName) {
  const { data } = await Api.baseApi(params, urlName);
  return data;
}
