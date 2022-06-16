/*
 * @Author: LenGxin
 * @Date: 2021-07-07 09:48:09
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 列表模块
 */
import tableApi from '@/api/tables';
import router from '@/router';
import { useProject } from '@/hooks/event/useProject';
import { SET_TABLE_DATA, SET_TOTAL, SET_EXPAND } from '../mutation-types/table';
import { SET_LOADING } from '../mutation-types/common';

const state = () => ({
  tableData: [],
  total: 0,
  isExpand: false, // 搜索框是否展开（改变table高度使用）
});

const getters = {};

/**
 * { commit, dispatch, state, rootState, rootGetters } = store 获取不同modules的action和mutation交互
 * @dispatch A模块调用B模块的actions，视情况而定
 * @commit A模块调用更新B模块的mutations
 * { root: true }: 若调用其他模块这个一定要带上，告诉vuex是其他模块的
 * @typeName 必传，表示是哪个类型的列表
 */
const actions = {
  async getTableData({ commit, rootState }, payload) {
    const typeName = payload?.typeName || router.currentRoute.meta?.typeName;
    const params = payload?.params;
    const { keywords, tableQuery } = rootState.common;
    commit(`common/${SET_LOADING}`, true, { root: true });
    try {
      const {
        data: { records, total },
        data,
      } = await tableApi.pageList(params ? params : { ...tableQuery, ...keywords }, typeName);
      if (keywords?.projectId) {
        records.forEach((el) => {
          el.projectName = el.projectName ?? useProject().projectName;
        });
      }
      console.log(records, data);
      if (records && records.length) {
        commit(SET_TABLE_DATA, records);
      } else if (data && data.length) {
        commit(SET_TABLE_DATA, data);
      } else {
        commit(SET_TABLE_DATA, []);
      }
      commit(SET_TOTAL, total);
      commit(`common/${SET_LOADING}`, false, { root: true });
      return data;
    } catch (error) {
      commit(SET_TABLE_DATA, []);
      commit(SET_TOTAL, 0);
      commit(`common/${SET_LOADING}`, false, { root: true });
    }
  },
};

const mutations = {
  [SET_TABLE_DATA](state, payload) {
    state.tableData = payload;
  },
  [SET_TOTAL](state, total) {
    state.total = total;
  },
  [SET_EXPAND](state, payload) {
    state.isExpand = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
