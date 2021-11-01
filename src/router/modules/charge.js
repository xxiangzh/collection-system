import tabsEnum from '@/enums/tabsEnum';

export default [
  {
    path: '/charge',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '收费平台',
      // icon: 'charge',
    },
    children: [
      {
        path: '/charge/wx-config',
        component: () => import('@/views/charge/wx-config/index.vue'),
        meta: {
          title: '公众号配置',
          typeName: 'receivable-wx-config',
        },
      },
      {
        path: '/charge/collecting-layout',
        component: () => import('@/layouts/BlankLayout.vue'),
        redirect: '/charge/collecting',
        meta: {
          title: '托收管理',
        },
      },
      {
        path: '/charge/collecting',
        redirect: '/charge/collecting/manage',
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
          activeMenu: '/charge/collecting-layout',
          tabsEnum: tabsEnum.collection,
        },
        children: [
          {
            path: '/charge/collecting/manage',
            component: () => import('@/views/charge/collecting/manage/index.vue'),
            meta: {
              title: '托收管理',
              typeName: 'charge-type',
              activeMenu: '/charge/collecting-layout',
              isHiddenTitle: true,
            },
          },
          {
            path: '/charge/collecting/config',
            component: () => import('@/views/charge/collecting/config/index.vue'),
            meta: {
              title: '托收配置',
              typeName: 'charge-link',
              activeMenu: '/charge/collecting-layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/charge/monthly',
        component: () => import('@/views/charge/monthly/index.vue'),
        meta: {
          title: '月结管理',
          typeName: 'receivable-monthly',
        },
      },
    ],
  },
];
