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

export async function fetch(params, urlName) {
  const { data } = await Api.baseApi(params, urlName);
  return data;
}
