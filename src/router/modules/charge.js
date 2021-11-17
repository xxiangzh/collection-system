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
      //   path: '/charge/collecting-layout',
      //   component: () => import('@/layouts/BlankLayout.vue'),
      //   redirect: '/charge/collecting',
      //   meta: {
      //     title: '托收管理',
      //   },
      // },
      // {
      //   path: '/charge/collecting',
      //   redirect: '/charge/collecting/manage',
      //   component: () => import('@/layouts/horizontalLayout.vue'),
      //   meta: {
      //     isHidden: true,
      //     activeMenu: '/charge/collecting-layout',
      //     tabsEnum: tabsEnum.collection,
      //   },
      //   children: [
      //     {
      //       path: '/charge/collecting/manage',
      //       component: () => import('@/views/charge/collecting/manage/index.vue'),
      //       meta: {
      //         title: '托收管理',
      //         typeName: 'charge-type',
      //         activeMenu: '/charge/collecting-layout',
      //         isHiddenTitle: true,
      //       },
      //     },
      //     {
      //       path: '/charge/collecting/config',
      //       component: () => import('@/views/charge/collecting/config/index.vue'),
      //       meta: {
      //         title: '托收配置',
      //         typeName: 'charge-link',
      //         activeMenu: '/charge/collecting-layout',
      //         isHiddenTitle: true,
      //       },
      //     },
      //   ],
      // },
      // {
      //   path: '/charge/monthly',
      //   component: () => import('@/views/charge/monthly/index.vue'),
      //   meta: {
      //     title: '月结管理',
      //     typeName: 'receivable-monthly',
      //   },
      // },
      {
        path: '/charge/basic/layout',
        redirect: '/charge/basic',
        meta: {
          title: '常规收款管理',
        },
      },
      {
        path: '/charge/basic',
        redirect: '/charge/basic/collect',
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/charge/basic/layout',
          tabsEnum: tabsEnum.basic,
        },
        children: [
          {
            path: '/charge/basic/collect',
            component: () => import('@/views/charge/basic/collect/index.vue'),
            meta: {
              title: '常规收款单',
              typeName: 'charge-basic-collect',
              activeMenu: '/charge/basic/layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/basic/refund',
            component: () => import('@/views/charge/basic/refund/index.vue'),
            meta: {
              title: '常规退款单',
              typeName: 'charge-basic-refund',
              activeMenu: '/charge/basic/layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/basic/adjust',
            component: () => import('@/views/charge/basic/adjust/index.vue'),
            meta: {
              title: '常规调账单',
              typeName: 'charge-basic-adjust',
              activeMenu: '/charge/basic/layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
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
    ],
  },
];
