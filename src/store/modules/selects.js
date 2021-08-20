/*
 * @Author: LenGxin
 * @Date: 2021-07-12 10:42:52
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 下拉选择列表模块
 */

import sApi from '@/api/select';
import { formatObj } from '@/utils/util';

const state = () => ({
  selectList: [], // 例子，可删
});

const getters = {};

/**
 * { commit, dispatch, state, rootState, rootGetters } = store 获取不同modules的action和mutation交互
 * @dispatch A模块调用B模块的actions，视情况而定
 * @commit A模块调用更新B模块的mutations
 * @root 若调用其他模块这个一定要带上{ root: true }，告诉vuex是其他模块的
 * @typeName 必传，表示是哪个类型的列表
 * @params 传参
 * @text 自定义提示文本
 */
const actions = {
  async getSelectData({ commit }) {
    try {
      const { data } = await sApi.selectList({});
      const formatData = formatObj(data);
      commit('SET_SELECT_LIST', formatData);
    } catch (error) {
      console.log('岗位列表报错信息：', error);
    }
  },
};

const mutations = {
  SET_SELECT_LIST(state, payload) {
    state.selectList = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
