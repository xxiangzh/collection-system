import { Message } from 'element-ui';
import Api from './api';

// 获取当前月
export function getDefaultDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
  return `${year}-${month}`;
}

export async function getTableData(params, urlName) {
  try {
    const { data } = await Api.baseApi(params, urlName);
    return data;
  } catch (error) {
    return { records: [], total: 0 };
  }
}

export async function handleCalculate(params) {
  try {
    const { data } = await Api.baseApi(params, 'handleCalculate');
    Message.success('操作成功');
    return data;
  } catch (error) {
    Message.error(error.message);
  }
}

export async function fetch(params, type, configParams = {}) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi({ ...params }, type, configParams);
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}
