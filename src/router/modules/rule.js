import tabsEnum from '@/enums/tabsEnum';

export default [
  {
    path: '/rule',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '计费平台',
      icon: 'menu-rule',
    },
    children: [
      {
        path: '/rule/charge/1',
        redirect: '/rule/charge',
        meta: {
          title: '违约金方案',
        },
      },
      {
        path: '/rule/charge/2',
        redirect: '/rule/charge',
        meta: {
          title: '基本收费项目',
        },
      },
      {
        path: '/rule/charge/layout',
        redirect: '/rule/charge',
        meta: {
          title: '分摊方案',
        },
      },
      {
        path: '/rule/charge',
        redirect: '/rule/charge/type',
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          hidden: true,
          activeMenu: '/rule/charge/layout',
          tabsEnum: tabsEnum.charge,
        },
        children: [
          {
            path: '/rule/charge/type',
            component: () => import('@/views/rule/charge/type/index.vue'),
            meta: {
              title: '收费类别',
              typeName: 'charge-type',
              activeMenu: '/rule/charge/layout',
            },
          },
          {
            path: '/rule/charge/link',
            component: () => import('@/views/rule/charge/link/index.vue'),
            meta: {
              title: '收费类关联',
              typeName: 'charge-link',
              activeMenu: '/rule/charge/layout',
            },
          },
        ],
      },
    ],
  },
];
