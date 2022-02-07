// import store from '@/store';
import Api from './api';

export async function getNewsDetail(params) {
  const data = await Api.baseApi(params, 'dialog-detail');
  return data;
}
