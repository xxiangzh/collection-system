import Vue from 'vue';
import VueRouter from 'vue-router';
import { qiankunWindow } from 'vite-plugin-qiankun/dist/helper';

// import rule from './modules/rule';
import receivable from './modules/receivable';
import charge from './modules/charge';
import errorPage from './modules/error-page';
import config from './modules/config';
import contract from './modules/contract';
import report from './modules/report';
import debtReward from './modules/debt-reward';
import collection from './modules/collection';
import energy from './modules/energy';
import trade from './modules/trade';
import payment from './modules/payment';
import approve from './modules/approve';
import fundConfig from './modules/fund-config';
import fundSerial from './modules/fund-serial';
import fundTrade from './modules/fund-trade';

const defineProperty = Object.defineProperty;
Object.defineProperty = function (...rest) {
  if (rest[0] === Vue.prototype && rest[1] === '$route') {
    return defineProperty.call(Object, Vue.prototype, '$route', {
      get: function get() {
        const _route = this._routerRoot._route;
        if (!this._inactive) {
          this._inactiveUseRoute = _route;
          return _route;
        } else {
          return this._inactiveUseRoute || _route;
        }
      },
    });
  }
  return defineProperty.call(Object, ...rest);
};
Vue.use(VueRouter);
Object.defineProperty = defineProperty;
// 路由导航冗余报错（路由重复）
const originalReplace = VueRouter.prototype.replace;
VueRouter.prototype.replace = function replace(location) {
  return originalReplace.call(this, location).catch((err) => err);
};

const defaultRoute = {
  path: '/',
  component: () => {
    if (qiankunWindow.__POWERED_BY_QIANKUN__) {
      return import('@/layouts/BlankLayoutWithoutAlive.vue');
    } else {
      return import('@/layouts/BasicLayout.vue');
    }
  },
  redirect: '/index',
  children: [
    {
      path: '/index',
      component: () => import('@/views/index.vue'),
      meta: {
        isHidden: true,
        title: '首页',
      },
    },
    ...receivable,
    ...charge,
    ...contract,
    ...config,
    ...report,
    ...collection,
    ...trade,
    ...errorPage,
    ...debtReward,
    ...energy,
    ...payment,
    ...approve,
    ...fundConfig,
    ...fundSerial,
    ...fundTrade,
  ],
};

const routes = [
  defaultRoute,
  {
    name: 'templateIdc',
    path: '/template-idc/index',
    component: () => import('@/views/template/index.vue'),
    meta: {
      isHidden: true,
      title: '模板',
    },
  },
  {
    // 此路由勿删，提供后端调用node接口使用
    name: 'template',
    path: '/template',
    redirect: '/template/index',
    component: () => import('@/layouts/BlankLayout.vue'),
    children: [
      {
        name: 'templatePrint',
        path: '/template/index',
        component: () => import('@/components/PrintTemplate/index.vue'),
        meta: {
          isHidden: true,
          title: '打印模板',
        },
      },
    ],
  },
  {
    name: 'ebank',
    path: '/ebank/index',
    component: () => import('@/views/ebank/index.vue'),
    meta: {
      isHidden: true,
      title: '网银支付',
    },
  },
  {
    path: '*',
    redirect: '/error-page/404',
    meta: {
      hidden: true,
      title: 404,
    },
  },
];

const router = new VueRouter({
  routes,
});

export default router;
