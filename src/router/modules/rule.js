import tabsEnum from '@/enums/tabsEnum';

export default [
  {
    path: '/rule',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '计费平台',
    },
    children: [
      {
        path: '/rule/charge/layout',
        redirect: '/rule/charge',
        meta: {
          title: '基本收费项目',
        },
      },
      {
        path: '/rule/charge',
        redirect: '/rule/charge/type',
        component: () => import('@/layouts/horizontalLayout.vue'),
        meta: {
          isHidden: true,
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
              isHiddenTitle: true,
            },
          },
          {
            path: '/rule/charge/link',
            component: () => import('@/views/rule/charge/link/index.vue'),
            meta: {
              title: '收费类别关联',
              typeName: 'charge-link',
              activeMenu: '/rule/charge/layout',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/rule/share',
        // redirect: '/rule/share/index',
        component: () => import('@/views/rule/share/index.vue'),
        meta: {
          title: '分摊方案',
          typeName: 'share-way',
        },
      },
    ],
  },
];
