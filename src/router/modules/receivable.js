import tabsEnum from '@/enums/tabsEnum';
import store from '@/store';
import { findFirstTarget } from '@/utils/util';
import router from '@/router';

export default [
  {
    path: '/receivable',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '应收管理',
      shortTitle: '应收',
    },
    children: [
      {
        path: '/receivable/basic',
        component: () => import('@/views/receivable/basic/index.vue'),
        meta: {
          title: '应收总览-常规',
          typeName: 'receivable-detail-basic',
          rootPath: '/receivable',
        },
      },
      {
        path: '/receivable/multi',
        component: () => import('@/views/receivable/multi/index.vue'),
        meta: {
          title: '应收总览-多经',
          typeName: 'receivable-detail-multi',
          rootPath: '/receivable',
        },
      },
      {
        path: '/receivable/detail',
        component: () => import('@/views/receivable/detail/index.vue'),
        meta: {
          title: '应收明细',
          typeName: 'receivable-detail',
        },
      },
      // 零星收款(移到收费管理中，暂保留，待删除)
      // {
      //   path: '/receivable/sporadic/layout',
      //   redirect: '/receivable/sporadic',
      //   meta: {
      //     title: '零星收款',
      //   },
      // },
      // {
      //   path: '/receivable/sporadic',
      //   redirect: '/receivable/sporadic/collect',
      //   component: () => import('@/layouts/horizontalLayout.vue'),
      //   meta: {
      //     isHidden: true,
      //     activeMenu: '/receivable/sporadic/layout',
      //     tabsEnum: tabsEnum.sporadic,
      //   },
      //   children: [
      //     {
      //       path: '/receivable/sporadic/collect',
      //       component: () => import('@/views/receivable/sporadic/collect/index.vue'),
      //       meta: {
      //         title: '收款列表',
      //         typeName: 'receivable-sporadic-collect',
      //         activeMenu: '/receivable/sporadic/layout',
      //         isHiddenTitle: true,
      //       },
      //     },
      //     {
      //       path: '/receivable/sporadic/refund',
      //       component: () => import('@/views/receivable/sporadic/refund/index.vue'),
      //       meta: {
      //         title: '退款列表',
      //         typeName: 'receivable-sporadic-refund',
      //         activeMenu: '/receivable/sporadic/layout',
      //         isHiddenTitle: true,
      //       },
      //     },
      //   ],
      // },
      {
        path: '/receivable/falsify-layout',
        redirect: '/receivable/falsify',
        meta: {
          title: '违约金明细',
        },
      },
      {
        path: '/receivable/falsify',
        redirect: () => {
          const childrenList = ['/receivable/falsify/detail', '/receivable/falsify/record'];
          return findFirstTarget(store.state.menu.menuData, childrenList);
        },
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/receivable/falsify-layout',
          tabsEnum: tabsEnum.falsify,
        },
        children: [
          {
            path: '/receivable/falsify/detail',
            component: () => import('@/views/receivable/falsify/detail/index.vue'),
            meta: {
              title: '违约金明细',
              typeName: 'falsify-detail',
              activeMenu: '/receivable/falsify-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/receivable/falsify/record',
            component: () => import('@/views/receivable/falsify/record/index.vue'),
            meta: {
              title: '调整记录',
              typeName: 'falsify-record',
              activeMenu: '/receivable/falsify-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      // 抄表
      {
        path: '/receivable/meter-layout',
        redirect: '/receivable/meter',
        meta: {
          title: '抄表',
        },
      },
      {
        path: '/receivable/meter',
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
          activeMenu: '/receivable/meter-layout',
        },
        children: [
          {
            path: '/receivable/meter/house',
            component: () => import('@/views/receivable/meter-house/index.vue'),
            meta: {
              title: '户表抄表',
              typeName: 'receivable-meter-house',
              // keepAlive: true,
              activeMenu: '/receivable/meter-layout',
              isHiddenTitle: true,
              objectTypeCode: 'METER_READING',
            },
          },
          // {
          //   path: '/receivable/meter/house/import',
          //   component: () => import('@/views/receivable/meter-house/import.vue'),
          //   meta: {
          //     title: '导入',
          //     isHidden: true,
          //     activeMenu: '/receivable/meter/house',
          //   },
          // },
          {
            path: '/receivable/meter/share',
            component: () => import('@/views/receivable/meter-share/index.vue'),
            meta: {
              title: '分摊抄表',
              typeName: 'receivable-meter-share',
              activeMenu: '/receivable/meter-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/receivable/share-detail',
            component: () => import('@/views/receivable/share-detail/index.vue'),
            meta: {
              title: '分摊明细',
              typeName: 'receivable-share-detail',
              activeMenu: '/receivable/meter-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/receivable/check-layout',
        meta: {
          title: '应收校验',
          type: 'horizontal',
        },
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
        children: [
          {
            path: '/receivable/check',
            component: () => import('@/views/receivable/check/index.vue'),
            meta: {
              title: '应收校验',
              typeName: 'receivable-check',
              activeMenu: '/receivable/check-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/receivable/status',
            component: () => import('@/views/receivable/status/index.vue'),
            meta: {
              title: '应收状态',
              typeName: 'receivable-status',
              activeMenu: '/receivable/check-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/receivable/adjust-layout',
        redirect: '/receivable/adjust',
        meta: {
          title: '应收调整',
        },
      },
      {
        path: '/receivable/adjust',
        redirect: () => {
          const childrenList = ['/receivable/adjust/detail', '/receivable/adjust/record'];
          return findFirstTarget(store.state.menu.menuData, childrenList);
        },
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/receivable/adjust-layout',
          tabsEnum: tabsEnum.adjust,
        },
        children: [
          {
            path: '/receivable/adjust/detail',
            component: () => import('@/views/receivable/adjust/detail/index.vue'),
            meta: {
              title: '应收调整',
              typeName: 'receivable-adjust',
              activeMenu: '/receivable/adjust-layout',
              isHiddenTitle: true,
              rootPath: '/receivable',
            },
          },
          {
            path: '/receivable/adjust/record',
            component: () => import('@/views/receivable/adjust/record/index.vue'),
            meta: {
              title: '调整记录',
              typeName: 'adjust-record',
              activeMenu: '/receivable/adjust-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/receivable/payment-notice',
        component: () => import('@/views/receivable/payment-notice/index.vue'),
        meta: {
          title: '缴费通知单',
          typeName: 'receivable-payment-notice',
        },
      },
    ],
  },
];
