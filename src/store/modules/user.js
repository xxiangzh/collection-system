import { getToken, removeToken } from '@/utils/auth';

import { unifiedURI } from '@/configs/baseUrl';
import sApi from '@/api/user';
import { SET_USER_DATA, SET_ACCESS_TOKEN } from '../mutation-types/user';

const state = () => ({
  userData: {},
  token: getToken(),
});

const getters = {};

// actions
const actions = {
  // 退出登录
  async logout(store) {
    store.commit(SET_USER_DATA);
    try {
      await sApi.logout();
    } catch (error) {
      console.log(error);
    }
    removeToken();
    window.location.replace(`${unifiedURI()}#/login`);
  },
  async getUserInfo({ commit }) {
    const { data } = await sApi.userInfo({});
    commit(SET_USER_DATA, data);
  },
};

// mutations
const mutations = {
  [SET_USER_DATA](state, payload) {
    state.userData = { ...payload };
  },
  [SET_ACCESS_TOKEN](state) {
    state.token = getToken();
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
