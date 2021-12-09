import tabsEnum from '@/enums/tabsEnum';

export default [
  {
    path: '/receivable',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '应收管理',
    },
    children: [
      {
        path: '/receivable/basic',
        component: () => import('@/views/receivable/basic/index.vue'),
        meta: {
          title: '应收总览-常规',
          typeName: 'receivable-detail-basic',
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
      // {
      //   path: '/receivable/arrearage',
      //   component: () => import('@/views/receivable/arrearage/index.vue'),
      //   meta: {
      //     title: '实时欠费',
      //     typeName: 'receivable-arrearage',
      //   },
      // },
      {
        path: '/receivable/falsify/layout',
        redirect: '/receivable/falsify',
        meta: {
          title: '违约金明细',
        },
      },
      {
        path: '/receivable/falsify',
        redirect: '/receivable/falsify/detail',
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/receivable/falsify/layout',
          tabsEnum: tabsEnum.receive,
        },
        children: [
          {
            path: '/receivable/falsify/detail',
            component: () => import('@/views/receivable/falsify/detail/index.vue'),
            meta: {
              title: '违约金明细',
              typeName: 'falsify-detail',
              activeMenu: '/receivable/falsify/layout',
              isHiddenTitle: true,
            },
          },
          // {
          //   path: '/receivable/falsify/customer',
          //   component: () => import('@/views/receivable/falsify/customer/index.vue'),
          //   meta: {
          //     title: '客户违约金',
          //     typeName: 'falsify-customer',
          //     activeMenu: '/receivable/falsify/layout',
          //     isHiddenTitle: true,
          //   },
          // },
        ],
      },
      {
        path: '/receivable/meter/house',
        component: () => import('@/views/receivable/meter-house/index.vue'),
        meta: {
          title: '户表抄表',
          typeName: 'receivable-meter-house',
        },
      },
      {
        path: '/receivable/meter/house/import',
        component: () => import('@/views/receivable/meter-house/import.vue'),
        meta: {
          title: '导入',
          isHidden: true,
          activeMenu: '/receivable/meter/house',
        },
      },
      {
        path: '/receivable/meter/share',
        component: () => import('@/views/receivable/meter-share/index.vue'),
        meta: {
          title: '分摊抄表',
          typeName: 'receivable-meter-share',
        },
      },
      {
        path: '/receivable/share-detail',
        component: () => import('@/views/receivable/share-detail/index.vue'),
        meta: {
          title: '分摊明细',
          typeName: 'receivable-share-detail',
        },
      },
      {
        path: '/receivable/check',
        component: () => import('@/views/receivable/check/index.vue'),
        meta: {
          title: '应收校验',
          typeName: 'receivable-check',
        },
      },
      {
        path: '/receivable/adjust',
        component: () => import('@/views/receivable/adjust/index.vue'),
        meta: {
          title: '应收调整',
          typeName: 'receivable-adjust',
        },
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
