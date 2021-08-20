/*
 * @Author: LenGxin
 * @Date: 2021-07-19 14:58:06
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 删除模块
 */

import dApi from '@/api/deletes';
import router from '@/router';
import { Message, MessageBox } from 'element-ui';
import { DELETE_TEXT } from '../Enums';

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
  async deleteData({ dispatch }, payload, deleteText = DELETE_TEXT) {
    const { params = {}, typeName = router.currentRoute.meta?.typeName } = payload;
    const text = payload?.text || deleteText;
    return new Promise((resolve, reject) => {
      try {
        MessageBox.confirm(`${text}`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          customClass: 'danger-msg',
          center: true,
          roundButton: true,
        })
          .then(async () => {
            await dApi.delete({ ...params }, typeName);
            Message.success('删除成功！');
            resolve(true);
            dispatch('table/getTableData', { typeName }, { root: true });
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
