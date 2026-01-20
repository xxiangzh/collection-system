import store from '@/store';
import { findFirstTarget } from '@/utils/util';
import router from '@/router';

export default [
  {
    path: '/fund-trade',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '交易对账',
    },
    children: [
      {
        path: '/fund-trade/batch',
        component: () => import('@/views/fund-trade/batch/index.vue'),
        meta: {
          title: '对账批次',
          typeName: 'fund-trade-batch',
        },
      },
      {
        path: '/fund-trade/result',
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
        props: {
          matchedPath: '/fund-trade/result',
        },
        meta: {
          title: '对账结果',
          type: 'horizontal',
        },
        children: [
          {
            path: '/fund-trade/result/result',
            component: () => import('@/views/fund-trade/result/result/index.vue'),
            meta: {
              title: '对账结果',
              typeName: 'fund-trade-result-result',
              activeMenu: '/fund-trade/result',
              isHiddenTitle: true,
            },
          },
          {
            path: '/fund-trade/result/detail',
            component: () => import('@/views/fund-trade/result/detail/index.vue'),
            meta: {
              title: '对账明细',
              typeName: 'fund-trade-result-detail',
              activeMenu: '/fund-trade/result',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/fund-trade/cash',
        component: () => import('@/views/fund-trade/cash/index.vue'),
        meta: {
          title: '现金存现单',
          typeName: 'fund-trade-cash',
        },
      },
    ],
  },
];
