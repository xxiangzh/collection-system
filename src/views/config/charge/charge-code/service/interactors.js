// import { Message } from 'element-ui';
// import { useProject } from '@/hooks/event/useProject';
import Api from './api';

/**
 * 实时获取二维码
 */
export async function getGeneralUrl(params) {
  const { data } = await Api.baseApi(params, 'getGeneralUrl');
  return data;
}
