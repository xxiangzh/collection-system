// import store from '@/store';
import { useProject } from '@/hooks/event/useProject';
import Api from './api';

export async function getByProject() {
  const { data } = await Api.baseApi({ projectId: useProject().projectId }, 'getByProject');
  return data;
}
