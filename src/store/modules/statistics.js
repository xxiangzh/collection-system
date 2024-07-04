/*
 * @Author: LenGxin
 * @Date: 2021-07-07 09:51:05
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 统计表格数量
 */

import sApi from '@/api/statistics';
import router from '@/router';

const state = () => ({
  statistData: {},
});

const getters = {};

const actions = {
  async getStatisticData({ commit, rootState }, payload) {
    const params = payload?.params || {};
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    const { keywords } = rootState.common;
    try {
      const res = await sApi.statistic({ ...keywords, ...params }, typeName);
      if (res) {
        const { data } = res;
        commit('SET_STATIST_DATA', data);
      }
    } catch (error) {
      console.log('统计信息报错信息：', error);
    }
  },
};

const mutations = {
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
