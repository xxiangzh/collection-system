import store from '@/store';
import { findFirstTarget } from '@/utils/util';
import router from '@/router';

export default [
  {
    path: '/collection',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '催收平台',
      shortTitle: '催收',
    },
    children: [
      {
        path: '/collection/collection-reduction',
        component: () => import('@/views/collection/collection-reduction/index.vue'),
        meta: {
          title: '减免策略',
          typeName: 'collection-reduction',
        },
      },
      {
        path: '/collection/strategy-layout',
        redirect: '/collection/strategy',
        meta: {
          title: '催收策略',
        },
      },
      {
        path: '/collection/strategy',
        redirect: (route) => {
          const parentIndex = route.matched.length - 1;
          const curPath = route.matched[parentIndex].path;
          const curChildren = router
            .getRoutes()
            .filter((i) => i.parent?.path === curPath)
            .map((i) => i.path);
          return findFirstTarget(store.state.menu.menuData, curChildren);
        },
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/collection/strategy-layout',
        },
        children: [
          {
            path: '/collection/collection-strategy',
            component: () => import('@/views/collection/collection-strategy/index.vue'),
            meta: {
              title: '催收策略',
              typeName: 'collection-strategy',
              activeMenu: '/collection/strategy-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/collection/sms-combination/sms-combination',
            component: () => import('@/views/collection/sms-combination/index.vue'),
            meta: {
              title: '短信组合',
              typeName: 'sms-combination',
              activeMenu: '/collection/strategy-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/collection/sms-combination/sms-blacklist',
            component: () => import('@/views/collection/sms-blacklist/index.vue'),
            meta: {
              title: '短信黑名单',
              typeName: 'sms-blacklist',
              activeMenu: '/collection/strategy-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/collection/customer-collection',
        component: () => import('@/views/collection/customer-collection/index.vue'),
        meta: {
          title: '客户催收',
          typeName: 'customer-collection',
        },
      },
      {
        path: '/collection/letters-manage',
        component: () => import('@/views/collection/letters-manage/index.vue'),
        meta: {
          title: '函件管理',
          typeName: 'letters-manage',
        },
      },
    ],
  },
];
