/*
 * @Author: liying
 * @Date: 2021-07-19 14:58:06
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 字典表模块（枚举类）
 */
import sApi from '@/api/select';
import { formatObj } from '@/utils/util';

const state = () => ({
  projectId: null,
  projectName: null,
  projectList: [],
});

const getters = {};

const actions = {
  /**
   * 获取字典列表
   * @param {Object} params {"dictCode": "string", "dictItemCode": "string"}
   * dictCode:
   *  CLTTP	客户端类型
   * @param {String} commit 提交的Mutation
   */
  async getProjectList({ commit }, params) {
    const alias = { label: 'name', value: 'id' };
    const keepRest = false;
    return new Promise(async (resolve, reject) => {
      try {
        const { data } = await sApi.projectList(params || {});
        const formatData = formatObj(data, alias, keepRest);
        commit('SET_PROJECT_LIST', formatData);
        if (!sessionStorage.getItem('projectId') || !formatData[sessionStorage.getItem('projectId') / 1]) {
          const ids = Object.values(formatData);
          commit('SET_PROJECT_ID', ids.length ? ids[0].value : '');
          commit('SET_PROJECT_NAME', ids.length ? ids[0].label : '');
        } else {
          commit('SET_PROJECT_ID', sessionStorage.getItem('projectId') / 1);
          commit('SET_PROJECT_NAME', sessionStorage.getItem('projectName'));
        }
        resolve(true);
      } catch (error) {
        reject(error);
        console.log(`项目报错信息：`, error);
      }
    });
  },
};

const mutations = {
  SET_PROJECT_LIST(state, payload) {
    state.projectList = payload;
  },
  SET_PROJECT_ID(state, payload) {
    sessionStorage.setItem('projectId', payload);
    state.projectId = payload;
  },
  SET_PROJECT_NAME(state, payload) {
    sessionStorage.setItem('projectName', payload);
    state.projectName = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
