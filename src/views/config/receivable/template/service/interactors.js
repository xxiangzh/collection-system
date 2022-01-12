// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function handleTemplate(params) {
  await Api.baseApi(params, 'enabled-template');
  Message.success('操作成功');
}

export async function getProjectList(params) {
  const { data = [] } = await Api.baseApi(params, 'getProjectList');
  return data;
}

export async function handleDistribution(params) {
  await Api.baseApi(params, 'distributionTpl');
  Message.success('分配成功');
}
