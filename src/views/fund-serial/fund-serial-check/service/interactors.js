import store from '@/store';
import api from './api';

export async function getFundsTreeList(additional = { isIncludeProject: true }) {
  const { employeeId } = store.state.user.userData;
  const { data } = await api.baseApi({ treeCode: 'FUNDS', employeeId, ...additional }, 'getFundsTreeList');
  return data ?? [];
}
