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
  checkData: {},
});

const getters = {};

const actions = {
  async getStatisticData({ commit, rootState }, payload) {
    const params = payload?.params || {};
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    const objectTypeCode =
      payload?.objectTypeCode || rootState.useRoute?.meta?.objectTypeCode || router.currentRoute.meta?.objectTypeCode;
    const { keywords } = rootState.common;
    try {
      const res = await sApi.statistic({ ...keywords, ...params }, typeName);
      if (res) {
        const { data } = res;
        commit('SET_STATIST_DATA', data);
      }
      setTimeout(() => {
        sApi.checkStatistics({ ...keywords, ...params, objectTypeCode }).then((res1) => {
          if (res1) {
            const { data } = res1;
            commit('SET_CHECK_DATA', {
              count: data,
              name: {
                CONTRACT: '合同',
                METER_READING: '修改户表抄表读数',
                PRODUCT: '收费项',
                PRODUCT_RELATION: '收费项关联信息',
                SHARE_RULE: '分摊方案',
              }[objectTypeCode],
            });
          }
        });
      }, 1000);
    } catch (error) {
      console.log('统计信息报错信息：', error);
    }
  },
};

const mutations = {
  SET_STATIST_DATA(state, payload) {
    state.statistData = payload;
  },
  SET_CHECK_DATA(state, payload) {
    state.checkData = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
