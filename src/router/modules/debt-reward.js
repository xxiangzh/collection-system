import store from '@/store';
import { findFirstTarget } from '@/utils/util';
import router from '@/router';

export default [
  {
    path: '/debt-reward',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '清欠奖励',
      shortTitle: '清欠',
    },
    children: [
      {
        path: '/debt-reward/reward-setting',
        component: () => import('@/views/debt-reward/reward-setting/index.vue'),
        meta: {
          title: '分润设置',
          typeName: 'debt-reward-reward-setting',
          rootPath: '/debt-reward',
        },
      },
      {
        path: '/debt-reward/reward-detail-layout',
        redirect: '/debt-reward/reward-detail',
        meta: {
          title: '分润明细',
        },
      },
      {
        path: '/debt-reward/reward-detail',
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
          activeMenu: '/debt-reward/reward-detail-layout',
        },
        children: [
          {
            path: '/debt-reward/reward-detail/reward-detail',
            component: () => import('@/views/debt-reward/reward-detail/reward-detail/index.vue'),
            meta: {
              title: '分润明细',
              typeName: 'reward-detail',
              activeMenu: '/debt-reward/reward-detail-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/debt-reward/reward-detail/defendant-detail',
            component: () => import('@/views/debt-reward/reward-detail/defendant-detail/index.vue'),
            meta: {
              title: '涉诉客户',
              typeName: 'defendant-detail',
              activeMenu: '/debt-reward/reward-detail-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
    ],
  },
];
