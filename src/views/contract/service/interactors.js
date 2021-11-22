import store from '@/store';
import { SET_QUERY } from '@/store/mutation-types/common';

// 页面刷新
export function pageRefresh(params) {
  store.commit(`common/${SET_QUERY}`, params);
  store.dispatch(`table/getTableData`);
  store.dispatch(`statistics/getStatisticData`);
}
