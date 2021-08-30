import Vue from 'vue';
// ele二次封装
import ElmUi from '@poly/elm-ui';
import { SET_SEARCH_KEYS } from '@/store/mutation-types/common.js';
import { setToken } from '@/utils/auth';
import App from './App.vue';
import router from './router';
import store from './store';

// 全局注册element常用组件
import './plugins/elem-ui';
import '@poly/elm-ui/lib/elm-ui.css';
// 全局样式
import './styles/index.scss';

// Register icon Sprite
import 'vite-plugin-svg-icons/register';
import globalEnums from './enums/globalEnum.js';

// 全局路由拦截器
import '@/router/beforeEach.global';

Vue.use(ElmUi);
Vue.prototype.GLOBAL = globalEnums;

router.beforeEach((to, from, next) => {
  /* 重置搜索框参数 */
  store.commit(`common/${SET_SEARCH_KEYS}`, {});
  /* 重置表格分页参数 */
  store.dispatch(`common/defaultQuery`);

  /* 路由发生变化修改页面title */
  if (to.meta.title) {
    document.title = to.meta.title;
  }

  setToken();
  next();
});

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount('#app');
