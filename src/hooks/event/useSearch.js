/*
 * @Author: LenGxin
 * @Date: 2021-07-21 15:17:56
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 09:38:49
 * @Description: 字典表数据统一处理
 */
import { getRouteStore } from '@/store';
import { useProject } from '@/hooks/event/useProject.js';
import { SET_SEARCH_KEYS } from '@/store/mutation-types/common.js';
import { QUERY_DATA } from '@/store/Enums.js';

export async function useSearch(keywords) {
  const store = getRouteStore();
  return new Promise(async (resolve, reject) => {
    try {
      store.commit(`common/${SET_SEARCH_KEYS}`, keywords);
      /* 查询表格分页参数，page：1,pageSize：继承 */
      store.dispatch(`common/defaultQuery`, { pageNo: 1 });
      const data = await store.dispatch(`table/getTableData`);
      await store.dispatch(`statistics/getStatisticData`);
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}
export async function resetSearch(keywords, initProjectId = false) {
  const store = getRouteStore();
  return new Promise(async (resolve, reject) => {
    try {
      if (!initProjectId) {
        const { projectId } = useProject();
        Object.assign(keywords, { projectId });
      }
      store.commit(`common/${SET_SEARCH_KEYS}`, keywords);
      /* 重置表格分页参数 */
      store.dispatch(`common/defaultQuery`, QUERY_DATA);
      const data = await store.dispatch(`table/getTableData`);
      await store.dispatch(`statistics/getStatisticData`);
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}
