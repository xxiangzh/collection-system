/*
 * @Author: LenGxin
 * @Date: 2021-07-21 15:17:56
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 09:38:49
 * @Description: 字典表数据统一处理
 */
import store from '@/store';
import { SET_SEARCH_KEYS } from '@/store/mutation-types/common.js';

/**
 * @name useDictionary 使用字典表数据
 * @param {String} dictCode 字典类型
 * @param {String} commitType commit类型
 * @param {Object} options 选择性参数
 */
export async function useSearch(keywords) {
  return new Promise(async (resolve, reject) => {
    try {
      await store.commit(`common/${SET_SEARCH_KEYS}`, keywords);
      /* 重置表格分页参数 */
      store.dispatch(`common/defaultQuery`);
      await store.dispatch(`table/getTableData`);
      await store.dispatch(`statistics/getStatisticData`);
      resolve(true);
    } catch (error) {
      reject(error);
    }
  });
}
