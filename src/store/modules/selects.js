/*
 * @Author: LenGxin
 * @Date: 2021-07-12 10:42:52
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-08-06 10:05:04
 * @Description: 下拉选择列表模块
 */

import sApi from '@/api/select';
import { formatObj } from '@/utils/util';
/**
 * 使用下拉模块，需要在 enums 目录 selectEnum.js 设置相应的 state、commit
 */
import selectConfig from '@/enums/selectEnum.js';

const states = {};

let commits = {};
Object.values(selectConfig).forEach((i) => {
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
  async getSelectData({ commit }, payload) {
    return new Promise(async (resolve, reject) => {
      const { apiName, params = '', format = true, alias = { label: 'name', value: 'id' }, keepRest = false } = payload;
      try {
        const { data } = await sApi[apiName](params);
        let formatData = data;
        // 收费项格式统一处理
        const feeListFormatApi = [
          'relationRoomFeeList',
          'productList',
          'isRelationProductList',
          'multiProductList',
          'normalProductList',
        ];
        if (feeListFormatApi.includes(apiName)) {
          formatData = data.map((item) => {
            return {
              ...item,
              name: `${item.name} ${item.code ? `(${item.code})` : ''}`,
            };
          });
        }
        formatData = format ? formatObj(formatData, alias, keepRest) : formatData;

        if (selectConfig[apiName]) {
          const commitType = selectConfig[apiName]?.commit;
          commit(commitType, formatData);
        }
        resolve(formatData);
      } catch (error) {
        console.log(`${apiName}报错信息：`, error);
        reject(error);
      }
    });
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
