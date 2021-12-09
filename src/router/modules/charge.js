import tabsEnum from '@/enums/tabsEnum';

export default [
  {
    path: '/charge',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '收费管理',
    },
    children: [
      // {
      //   path: '/charge/wx-config',
      //   component: () => import('@/views/charge/wx-config/index.vue'),
      //   meta: {
      //     title: '公众号配置',
      //     typeName: 'receivable-wx-config',
      //   },
      // },
      // {
      //   path: '/charge/monthly',
      //   component: () => import('@/views/charge/monthly/index.vue'),
      //   meta: {
      //     title: '月结管理',
      //     typeName: 'receivable-monthly',
      //   },
      // },
      // 常规收款
      // {
      //   path: '/charge/basic/layout',
      //   redirect: '/charge/basic',
      //   meta: {
      //     title: '常规收款管理',
      //   },
      // },
      // {
      //   path: '/charge/basic',
      //   redirect: '/charge/basic/collect',
      //   component: () => import('@/layouts/horizontalLayout.vue'),
      //   meta: {
      //     isHidden: true,
      //     activeMenu: '/charge/basic/layout',
      //     tabsEnum: tabsEnum.basic,
      //   },
      //   children: [
      //     {
      //       path: '/charge/basic/collect',
      //       component: () => import('@/views/charge/basic/collect/index.vue'),
      //       meta: {
      //         title: '常规收款单',
      //         typeName: 'charge-basic-collect',
      //         activeMenu: '/charge/basic/layout',
      //         isHiddenTitle: true,
      //       },
      //     },
      //     {
      //       path: '/charge/basic/refund',
      //       component: () => import('@/views/charge/basic/refund/index.vue'),
      //       meta: {
      //         title: '常规退款单',
      //         typeName: 'charge-basic-refund',
      //         activeMenu: '/charge/basic/layout',
      //         isHiddenTitle: true,
      //       },
      //     },
      //     {
      //       path: '/charge/basic/adjust',
      //       component: () => import('@/views/charge/basic/adjust/index.vue'),
      //       meta: {
      //         title: '常规调账单',
      //         typeName: 'charge-basic-adjust',
      //         activeMenu: '/charge/basic/layout',
      //         isHiddenTitle: true,
      //       },
      //     },
      //   ],
      // },
      // 零星
      {
        path: '/charge/sporadic/layout',
        redirect: '/charge/sporadic',
        meta: {
          title: '零星收款管理',
        },
      },
      {
        path: '/charge/sporadic',
        redirect: '/charge/sporadic/collect',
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
              title: '零星收款单',
              typeName: 'charge-sporadic-collect',
              activeMenu: '/charge/sporadic/layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/sporadic/refund',
            component: () => import('@/views/charge/sporadic/refund/index.vue'),
            meta: {
              title: '零星退款单',
              typeName: 'charge-sporadic-refund',
              activeMenu: '/charge/sporadic/layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/sporadic/adjust',
            component: () => import('@/views/charge/sporadic/adjust/index.vue'),
            meta: {
              title: '零星调账单',
              typeName: 'charge-sporadic-adjust',
              activeMenu: '/charge/sporadic/layout',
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
        redirect: '/charge/collection/manage',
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
            path: '/charge/collection/operation',
            component: () => import('@/views/charge/collection/operation/index.vue'),
            meta: {
              title: '手动托收',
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
        redirect: '/charge/advance/flow',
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
          title: '收据管理',
        },
      },
      {
        path: '/charge/receipt',
        redirect: '/charge/receipt/list',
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
    ],
  },
];
