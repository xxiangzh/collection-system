import { getToken } from '@/utils/auth';
import { SET_USER_DATA, SET_ACCESS_TOKEN } from '../mutation-types/user';

const state = () => ({
  userData: {},
  token: getToken(),
});

const getters = {};

// actions
const actions = {};

// mutations
const mutations = {
  [SET_USER_DATA](state, payload) {
    state.userData = { ...payload };
  },
  [SET_ACCESS_TOKEN](state, payload) {
    state.token = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
