import Vue from 'vue';
import Vuex from 'vuex';
import createLogger from 'vuex/dist/logger';
import user from './modules/user';
import common from './modules/common';
import table from './modules/table';
import statistics from './modules/statistics';
import deletes from './modules/deletes';
import saves from './modules/saves';
import updates from './modules/updates';
import upload from './modules/upload';
import selects from './modules/selects';
import dictionary from './modules/dictionary';
import menu from './modules/menu';
import project from './modules/project';
import logs from './modules/logs';
import getters from './getters';
import isEnable from './modules/isEnable';
import details from './modules/details';

Vue.use(Vuex);

// const debug = process.env.NODE_ENV !== 'production';
const debug = false;

export const createStore = (useRoute = { meta: {} }) =>
  new Vuex.Store({
    namespaced: true,
    modules: {
      user,
      common,
      table,
      statistics,
      deletes,
      saves,
      updates,
      upload,
      selects,
      dictionary,
      menu,
      project,
      logs,
      isEnable,
      details,
      useRoute: {
        state: useRoute,
      },
    },
    getters,
    strict: debug,
    plugins: debug ? [createLogger()] : [],
  });
const store = createStore();
export default store;

const storeMap = new Map();
const useStoreList = [];
Vue.use(function (_Vue) {
  _Vue.mixin({
    beforeCreate() {
      if (this.$options.useStore) {
        useStoreList.push(this.$options.useStore);
      }

      const useStore = this.$options.useStore || this.$parent?._useStore;
      if (useStore) {
        this._useStore = useStore;
        this.$store = useStore;
      } else {
        const path = this.$route?.path;
        if (path) {
          this._routePath = path;
          let s = storeMap.get(path);
          if (!s) {
            s = createStore();
            storeMap.set(path, s);
          }
          this.$store = s;
        }
      }
    },
    beforeDestroy() {
      if (this.$options.useStore && useStoreList.indexOf(this.$options.useStore) > -1) {
        useStoreList.splice(useStoreList.indexOf(this.$options.useStore), 1);
      }
    },
  });
});

export function getRouteStore() {
  return useStoreList.length > 0
    ? useStoreList[useStoreList.length - 1]
    : storeMap.get(window.app?.__vue__.$route?.path) || store;
}
