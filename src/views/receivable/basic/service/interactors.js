import Api from './api';

export async function fetch(params, type) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi({ ...params }, type);
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}
