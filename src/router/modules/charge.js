import tabsEnum from '@/enums/tabsEnum';
import store from '@/store';
import { findFirstTarget } from '@/utils/util';
import router from '@/router';

export default [
  {
    path: '/charge',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '收费管理',
      shortTitle: '收费',
    },
    children: [
      {
        path: '/charge/detail',
        component: () => import('@/views/charge/detail/index.vue'),
        meta: {
          title: '收款明细',
          typeName: 'charge-detail',
        },
      },
      {
        path: '/charge/parking',
        component: () => import('@/views/charge/parking/index.vue'),
        meta: {
          title: '停车缴费',
          typeName: 'charge-parking',
        },
      },
      // 零星收款
      {
        path: '/charge/sporadic/layout',
        redirect: '/charge/sporadic',
        meta: {
          title: '零星收款',
        },
      },
      {
        path: '/charge/sporadic',
        // redirect: '/charge/sporadic/collect',
        redirect: () => {
          const childrenList = ['/charge/sporadic/collect', '/charge/sporadic/refund'];
          return findFirstTarget(store.state.menu.menuData, childrenList);
        },
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/charge/sporadic/layout',
          tabsEnum: tabsEnum.sporadic,
        },
        children: [
          {
            path: '/charge/sporadic/collect',
            component: () => import('@/views/charge/sporadic/collect/index.vue'),
            meta: {
              title: '收款列表',
              typeName: 'charge-sporadic-collect',
              activeMenu: '/charge/sporadic/layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/sporadic/deposit',
            component: () => import('@/views/charge/sporadic/deposit/index.vue'),
            meta: {
              title: '押金列表',
              typeName: 'charge-sporadic-deposit',
              activeMenu: '/charge/sporadic/layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/sporadic/refund',
            component: () => import('@/views/charge/sporadic/refund/index.vue'),
            meta: {
              title: '退款列表',
              typeName: 'charge-sporadic-refund',
              activeMenu: '/charge/sporadic/layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/sporadic/collect-migration',
            component: () => import('@/views/charge/sporadic/collect-migration/index.vue'),
            meta: {
              title: '收款余额管理（迁移）',
              typeName: 'charge-sporadic-collect-migration',
              activeMenu: '/charge/sporadic/layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      // 预收管理
      {
        path: '/charge/advance-layout',
        redirect: '/charge/advance',
        meta: {
          title: '预收管理',
        },
      },
      {
        path: '/charge/advance',
        // redirect: '/charge/advance/flow',
        redirect: () => {
          const childrenList = ['/charge/advance/flow', '/charge/advance/deductionFlow', '/charge/advance/rule'];
          return findFirstTarget(store.state.menu.menuData, childrenList);
        },
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/charge/advance-layout',
          tabsEnum: tabsEnum.advance,
        },
        children: [
          {
            path: '/charge/advance/flow',
            component: () => import('@/views/charge/advance/flow/index.vue'),
            meta: {
              title: '预收流水',
              typeName: 'charge-advance-flow',
              activeMenu: '/charge/advance-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/advance/deductionFlow',
            component: () => import('@/views/charge/advance/deductionFlow/index.vue'),
            meta: {
              title: '预收抵扣流水',
              typeName: 'charge-advance-deductionFlow',
              activeMenu: '/charge/advance-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/advance/rule',
            component: () => import('@/views/charge/advance/rule/index.vue'),
            meta: {
              title: '预收抵扣设置',
              typeName: 'charge-advance-rule',
              activeMenu: '/charge/advance-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/charge/refund-management',
        component: () => import('@/views/charge/refund/index.vue'),
        meta: {
          title: '退款管理',
          typeName: 'charge-refund-management',
        },
      },
      // 托收管理
      {
        path: '/charge/collection-layout',
        component: () => import('@/layouts/BlankLayout.vue'),
        redirect: '/charge/collection',
        meta: {
          title: '托收管理',
        },
      },
      {
        path: '/charge/collection',
        // redirect: '/charge/collection/manage',
        redirect: () => {
          const childrenList = [
            '/charge/collection/manage',
            '/charge/collection/financialResult',
            '/charge/collection/operation',
            '/charge/collection/sign',
            '/charge/collection/code',
          ];
          return findFirstTarget(store.state.menu.menuData, childrenList);
        },
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/charge/collection-layout',
          tabsEnum: tabsEnum.collection,
        },
        children: [
          {
            path: '/charge/collection/manage',
            component: () => import('@/views/charge/collection/manage/index.vue'),
            meta: {
              title: '托收管理',
              typeName: 'charge-collection-manage',
              activeMenu: '/charge/collection-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/collection/financialResult',
            component: () => import('@/views/charge/collection/financialResult/index.vue'),
            meta: {
              title: '导入回盘(金融联)',
              activeMenu: '/charge/collection-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/collection/operation',
            component: () => import('@/views/charge/collection/operation/index.vue'),
            meta: {
              title: '手动托收',
              typeName: 'charge-collection-operation',
              activeMenu: '/charge/collection-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/collection/sign',
            component: () => import('@/views/charge/collection/sign/index.vue'),
            meta: {
              title: '托收签约',
              typeName: 'charge-collection-sign',
              activeMenu: '/charge/collection-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/collection/code',
            component: () => import('@/views/charge/collection/code/index.vue'),
            meta: {
              title: '托收二维码',
              activeMenu: '/charge/collection-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/charge/monthclose',
        component: () => import('@/views/charge/monthclose/index.vue'),
        meta: {
          title: '月结管理',
          typeName: 'charge-monthclose',
        },
      },
      // 收据管理
      {
        path: '/charge/receipt-layout',
        redirect: '/charge/receipt',
        meta: {
          title: '票据管理',
        },
      },
      {
        path: '/charge/receipt',
        // redirect: '/charge/receipt/list',
        redirect: () => {
          // console.log(children, 'ren');
          const childrenList = ['/charge/receipt/list', '/charge/receipt/invoice', '/charge/receipt/seal'];
          return findFirstTarget(store.state.menu.menuData, childrenList);
        },
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/charge/receipt-layout',
          tabsEnum: tabsEnum.receipt,
        },
        children: [
          {
            path: '/charge/receipt/list',
            component: () => import('@/views/charge/receipt/list/index.vue'),
            meta: {
              title: '收据清单',
              typeName: 'charge-receipt-list',
              activeMenu: '/charge/receipt-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/receipt/invoice',
            component: () => import('@/views/charge/receipt/invoice/index.vue'),
            meta: {
              title: '发票清单',
              typeName: 'charge-receipt-invoice',
              activeMenu: '/charge/receipt-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/receipt/seal',
            component: () => import('@/views/charge/receipt/seal/index.vue'),
            meta: {
              title: '电子印章',
              typeName: 'charge-receipt-seal',
              activeMenu: '/charge/receipt-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/charge/data-check-layout',
        component: () => import('@/layouts/BlankLayout.vue'),
        redirect: '/charge/data-check-parent',
        meta: {
          title: '数据校验',
        },
      },
      {
        path: '/charge/data-check-parent',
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
          activeMenu: '/charge/data-check-layout',
        },
        children: [
          {
            path: '/charge/data-check',
            component: () => import('@/views/charge/data-check/index.vue'),
            meta: {
              title: '数据校验',
              typeName: 'charge-data-check',
              activeMenu: '/charge/data-check-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/data-check-result',
            component: () => import('@/views/charge/data-check-result/index.vue'),
            meta: {
              title: '数据校验结果',
              typeName: 'charge-data-check-result',
              activeMenu: '/charge/data-check-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },

      {
        path: '/charge/serial-sharing-detail-layout',
        redirect: '/charge/serial-sharing-detail-parent',
        meta: {
          title: '分账明细',
        },
      },
      {
        path: '/charge/serial-sharing-detail-parent',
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
          activeMenu: '/charge/serial-sharing-detail-layout',
        },
        children: [
          {
            path: '/charge/serial-sharing-detail',
            component: () => import('@/views/charge/serial-sharing-detail/index.vue'),
            meta: {
              title: '分账明细',
              typeName: 'charge-serial-sharing-detail',
              activeMenu: '/charge/serial-sharing-detail-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/serial-sharing-detail-records',
            component: () => import('@/views/charge/serial-sharing-detail/records/index.vue'),
            meta: {
              title: '提现记录',
              typeName: 'charge-serial-sharing-detail-records',
              activeMenu: '/charge/serial-sharing-detail-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/charge/annual-payment-record',
        component: () => import('@/views/charge/annual-payment-record/index.vue'),
        meta: {
          title: '活动缴费记录',
          typeName: 'charge-annual-payment-record',
        },
      },
    ],
  },
];
