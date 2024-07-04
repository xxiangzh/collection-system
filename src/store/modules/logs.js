/*
 * @Author: liying
 * @Date: 2021-07-07 09:48:09
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 列表模块
 */
import logsApi from '@/api/logs';
import router from '@/router';

const state = () => ({});

const getters = {};

/**
 * { commit, dispatch, state, rootState, rootGetters } = store 获取不同modules的action和mutation交互
 * @dispatch A模块调用B模块的actions，视情况而定
 * @commit A模块调用更新B模块的mutations
 * { root: true }: 若调用其他模块这个一定要带上，告诉vuex是其他模块的
 * @typeName 必传，表示是哪个类型的列表
 */
const actions = {
  async getlogsData({ rootState }, payload) {
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    const { params } = payload;
    return new Promise(async (resolve, reject) => {
      try {
        const { data } = await logsApi.logs({ ...params }, typeName);
        resolve(data);
      } catch (error) {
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
