export default [
  {
    path: '/checking-config',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '对账配置',
      shortTitle: '对账',
    },
    children: [
      {
        path: '/checking-config/funds',
        component: () => import('@/views/checking-config/funds/index.vue'),
        meta: {
          title: '资金对账配置',
          typeName: 'checking-config-funds',
        },
      },
    ],
  },
];
