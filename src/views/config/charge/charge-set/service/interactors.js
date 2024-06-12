// import store from '@/store';
import Api from './api';

export async function details(id) {
  const { data } = await Api.baseApi({ id }, 'details');
  return data;
}

export async function applyProjectList(obj) {
  const { data } = await Api.baseApi(obj, 'applyProjectList');
  return data;
}

export async function applyProject(obj) {
  const { data } = await Api.baseApi(obj, 'applyProject');
  return data;
}

export async function unapplyProjectList(obj) {
  const { data } = await Api.baseApi(obj, 'unapplyProjectList');
  return data;
}
