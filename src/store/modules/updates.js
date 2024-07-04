/*
 * @Author: LenGxin
 * @Date: 2021-07-07 09:51:05
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: （表单）更新模块
 */

import { Message } from 'element-ui';
import uApi from '@/api/updates';
import router from '@/router';
import { UPDATE_TEXT } from '../Enums';

const state = () => ({});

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
  updateData({ dispatch, rootState }, payload, text = UPDATE_TEXT) {
    const { params = {}, configParams } = payload;
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    const reqType = payload?.reqType || 'post';
    const TEXT = payload?.text || text;
    const immediateUpdate = payload?.immediate ?? true;
    return new Promise(async (resolve, reject) => {
      try {
        await uApi.update({ ...params }, typeName, reqType, configParams);
        Message.success(TEXT);
        if (immediateUpdate) {
          dispatch('table/getTableData', { typeName }, { root: true });
          dispatch('statistics/getStatisticData', { typeName }, { root: true });
        }
        // dispatch('statistics/getStatisticData', { typeName }, { root: true });
        resolve(true);
      } catch (error) {
        console.log('修改报错信息：', error);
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
