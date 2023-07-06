// import store from '@/store';
import Api from './api';

export async function details(id) {
  const { data } = await Api.baseApi({ id }, 'details');
  return data;
}
