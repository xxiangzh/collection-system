import Vue from 'vue';
// ele二次封装
import ElmUi from '@poly/elm-ui';

// 数字加减乘除等：加 plus、减 minus、乘 times、除 div
import Big from 'big.js';
import directive from '@/directives/button';
// 防止二次点击
import preventReClick from './directives/preventReClick';
// 数字小数输入限制
import inputLimit from './directives/inputLimit';
// 表格右侧操作项，超出就展开更多
import { TableHandleMore } from './components/TableHandleMore/index.jsx';

import App from './App.vue';
import router from './router';
import store from './store';

// 全局注册element常用组件
import './plugins/elem-ui';
import './plugins/vxe-table';
import '@poly/elm-ui/lib/elm-ui.css';
import 'element-ui/lib/theme-chalk/icon.css';

// 全局样式
import './styles/index.scss';

// Register icon Sprite
import 'vite-plugin-svg-icons/register';
import globalEnums from './enums/globalEnum.js';
import directivesEnum from './enums/directivesEnum.js';
// 全局路由拦截器
import '@/router/beforeEach.global';

Vue.use(ElmUi);
Vue.use(preventReClick);
Vue.use(inputLimit);
Vue.prototype.GLOBAL = globalEnums; // 全局数据
Vue.prototype.directives = directivesEnum; // 自定义指令
Vue.prototype.Big = function (num) {
  return Big(Number(num) ? num : 0);
}; // 数字加减乘除等
Vue.prototype.getPermissionBtn = directive.getPermissionBtn;
Vue.prototype.TableHandleMore = TableHandleMore;
Vue.prototype.$findItem = function (data, key) {
  return data.find((item) => item.value === key);
};

ElmUi.ElmPagination.options.props.pageSizes.default = () => globalEnums.pageSizes;
directive.install(Vue);

// router.afterEach(async (to, from) => {
//   if (store._modules.root.state[from.meta.namespace]) {
//     store.unregisterModule(from.meta.namespace);
//   }
// });

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount('#app');
