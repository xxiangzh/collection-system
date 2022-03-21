import Api from './api';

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
