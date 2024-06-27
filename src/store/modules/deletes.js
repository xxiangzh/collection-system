/*
 * @Author: LenGxin
 * @Date: 2021-07-19 14:58:06
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-08-12 10:51:17
 * @Description: 删除模块
 */

import { Message, MessageBox } from 'element-ui';
import dApi from '@/api/deletes';
import router from '@/router';
import { DELETE_TEXT } from '../Enums';
import { SET_QUERY } from '../mutation-types/common';

const state = () => ({});

const getters = {};

/**
 * { commit, dispatch, state, rootState, rootGetters } = store 获取不同modules的action和mutation交互
 * @dispatch A模块调用B模块的actions，视情况而定
 * @commit A模块调用更新B模块的mutations
 * @root 若调用其他模块这个一定要带上{ root: true }，告诉vuex是其他模块的
 * @params 传参
 * @text 自定义提示文本
 */
const actions = {
  async deleteData({ dispatch, rootState, commit }, payload, deleteText = DELETE_TEXT) {
    const { id, data, message } = payload;
    const text = payload?.text || deleteText;
    const {
      table: { total },
      common: { tableQuery },
    } = rootState;
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    const refresh = payload?.refresh ?? true;
    return new Promise(async (resolve, reject) => {
      try {
        MessageBox.confirm(`${text}`, '信息提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          customClass: 'danger-msg',
          center: true,
          roundButton: true,
        })
          .then(async () => {
            await dApi.delete(id ? { id } : data, typeName);
            Message.success(message ?? '删除成功！');
            resolve(true);
            /**
             * 处理删除分页逻辑
             */
            if (total % tableQuery.pageSize && tableQuery.pageNo > 1) {
              const PAGE_NO = tableQuery.pageNo - 1;
              commit(`common/${SET_QUERY}`, { ...tableQuery, pageNo: PAGE_NO }, { root: true });
            }
            if (!refresh) {
              return false;
            }
            dispatch('table/getTableData', { typeName }, { root: true });
            dispatch('statistics/getStatisticData', { typeName }, { root: true });
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (error) {
        console.log('删除模块报错信息', error);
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
