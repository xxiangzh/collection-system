// import store from '@/store';
import Api from './api';

export async function getShopName(params) {
  const { data } = await Api.baseApi({ ...params }, 'getShopName');
  return data && data.length ? data[0].shopperName : '';
}
