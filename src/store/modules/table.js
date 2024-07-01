/*
 * @Author: LenGxin
 * @Date: 2021-07-07 09:48:09
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 列表模块
 */
import tableApi from '@/api/tables';
import router from '@/router';
import { SET_TABLE_DATA, SET_TOTAL, SET_EXPAND, SET_REST } from '../mutation-types/table';
import { SET_LOADING } from '../mutation-types/common';

const state = () => ({
  statistData: {},
  tableData: [],
  total: 0,
  tableRestData: {},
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
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    const params = payload?.params;
    const isResetData = payload?.isResetData || false;
    const { keywords, tableQuery } = rootState.common;
    commit(`common/${SET_LOADING}`, true, { root: true });
    try {
      if (typeName === 'customer-collection') {
        const {
          data: {
            chargeObjectsCount,
            totalAmount,
            receivableObjects: { records, total },
          },
        } = await tableApi.pageList({ ...tableQuery, ...keywords }, typeName);
        commit(SET_TABLE_DATA, records);
        commit(SET_TOTAL, total);
        commit('SET_STATIST_DATA', { chargeObjectsCount, totalAmount });
        commit(`common/${SET_LOADING}`, false, { root: true });
        return;
      }
      const {
        data: { records, total, ...rest },
        data,
      } = await tableApi.pageList(params ? params : { ...tableQuery, ...keywords }, typeName);
      if (!isResetData) {
        if (records && records.length) {
          commit(SET_TABLE_DATA, records);
        } else if (data && data.length) {
          commit(SET_TABLE_DATA, data);
        } else {
          commit(SET_TABLE_DATA, []);
        }

        commit(SET_TOTAL, total);
        commit(SET_REST, rest);
      }
      commit(`common/${SET_LOADING}`, false, { root: true });
      return data;
    } catch (error) {
      if (!isResetData) {
        commit(SET_TABLE_DATA, []);
        commit(SET_TOTAL, 0);
      }
      commit(`common/${SET_LOADING}`, false, { root: true });
      return Promise.reject(error);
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
  [SET_REST](state, payload) {
    state.tableRestData = payload;
  },
  SET_STATIST_DATA(state, payload) {
    state.statistData = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
