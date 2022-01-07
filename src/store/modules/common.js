/*
 * @Author: LenGxin
 * @Date: 2021-07-07 10:40:58
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 公共模块处理
 */
// import { isEmpty } from '@/utils/util.js';
import { SET_SEARCH_KEYS, SET_LOADING, SET_QUERY } from '../mutation-types/common';
import { QUERY_DATA } from '../Enums';

/**
 * @keywords 搜索字段
 * @isLoading 加载
 * @tableQuery 表格数据请求参数 pageNum pageSize
 */
const state = () => ({
  keywords: {},
  isLoading: false,
  tableQuery: QUERY_DATA,
});

const getters = {};

// actions
const actions = {
  // 重置表格参数（可能会将一些参数存入其中，避免重置的时候缺失）
  defaultQuery({ state, commit }, value) {
    commit('SET_QUERY', { ...state.tableQuery, ...value });
  },
  // 重置表格参数（完全重置，切换路由时使用）
  resetQuery({ commit }) {
    commit('SET_QUERY', QUERY_DATA);
  },
  // 清空表格参数 无分页的情况
  clearQuery({ commit }) {
    commit('SET_QUERY', {});
  },
};

// mutations
const mutations = {
  [SET_SEARCH_KEYS](state, payload) {
    state.keywords = { ...payload };
  },
  [SET_LOADING](state, loading) {
    state.isLoading = loading;
  },
  [SET_QUERY](state, payload) {
    state.tableQuery = { ...payload };
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
