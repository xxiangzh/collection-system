import Vue from 'vue';
import VueRouter from 'vue-router';

import rule from './modules/rule';
import receivable from './modules/receivable';
import operation from './modules/operation';
import charge from './modules/charge';
import errorPage from './modules/error-page';
import contract from './modules/contract';

Vue.use(VueRouter);

const defaultRoute = {
  path: '/',
  component: () => import('@/layouts/BasicLayout.vue'),
  redirect: '/index',
  children: [
    {
      path: '/index',
      component: () => import('@/views/index.vue'),
      meta: {
        isHidden: true,
      },
    },
    ...rule,
    ...receivable,
    ...operation,
    ...charge,
    ...contract,
    ...errorPage,
  ],
};

const routes = [
  defaultRoute,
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
