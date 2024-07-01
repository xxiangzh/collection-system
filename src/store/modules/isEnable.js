/*
 * @Author: LenGxin
 * @Date: 2021-08-04 11:53:25
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-08-05 13:36:48
 * @Description: 启用禁用、注销、上下线模块
 */

import { Message } from 'element-ui';
import dApi from '@/api/isEnable';
import router from '@/router';

const state = () => ({});

const getters = {};

/**
 * { commit, dispatch, state, rootState, rootGetters } = store 获取不同modules的action和mutation交互
 * @dispatch A模块调用B模块的actions，视情况而定
 * @commit A模块调用更新B模块的mutations
 * @root 若调用其他模块这个一定要带上{ root: true }，告诉vuex是其他模块的
 * @params 传参
 * @message 自定义提示文本
 */
const actions = {
  async enableData({ dispatch, rootState }, payload) {
    const { params = {}, message = '', refresh = true } = payload;
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    const tableTypeName = payload?.tableTypeName || typeName;
    return new Promise(async (resolve, reject) => {
      try {
        await dApi.enable({ ...params }, typeName);
        Message.success(message || '操作成功');
        resolve(true);
        if (refresh) {
          dispatch('table/getTableData', { tableTypeName }, { root: true });
          dispatch('statistics/getStatisticData', { typeName }, { root: true });
        }
      } catch (error) {
        console.log('注销、上下线模块报错', error);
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
