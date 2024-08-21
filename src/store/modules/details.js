/*
 * @Author: liying
 * @Date: 2021-07-12 10:42:52
 * @Last Modified by: liying
 * @Last Modified time: 2021-08-04 15:33:11
 * @Description: 详情
 */

import Vue from 'vue';
import sApi from '@/api/details';
import router from '@/router';

const state = () => {};

const getters = {};

const actions = {
  async getDetailsData({ rootState }, payload) {
    const { params = {} } = payload;
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    return new Promise(async (resolve, reject) => {
      try {
        const { data } = await sApi.details(params, typeName);
        Vue.prototype.$operationLog.setDetail(data);
        resolve(data);
      } catch (error) {
        console.log(`详情报错信息：`, error);
        reject(error);
      }
    });
  },
};

const mutations = {};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
