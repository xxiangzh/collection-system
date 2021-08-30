/*
 * @Author: LenGxin
 * @Date: 2021-07-19 14:58:06
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 字典表模块（枚举类）
 */
import { formatObj } from '@/utils/util';
import getDictData from '@/utils/cache/dict-cache';
import dictConfig from '@/enums/dictionaryEnum.js';

const states = {};
let commits = {};
Object.values(dictConfig).forEach((i) => {
  states[i.state] = {};
  commits = {
    ...commits,
    [i.commit](state, payload) {
      state[i.state] = payload;
    },
  };
});

const state = () => states;

const getters = {};

const actions = {
  /**
   * 获取字典列表
   * @param {Object} params {"dictCode": "string", "dictItemCode": "string"}
   * dictCode:
   *  CLTTP	客户端类型
   * @param {String} commit 提交的Mutation
   */
  async getDictEnums({ commit }, dictCode) {
    try {
      const data = await getDictData(dictCode, dictConfig[dictCode].options);
      const formatData = await formatObj(data, { label: 'text', value: 'code' });
      const commitType = dictConfig[dictCode]?.commit;
      commit(commitType, formatData);
    } catch (error) {
      console.log('字典列表报错信息：', error);
    }
  },
};

const mutations = commits;

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
