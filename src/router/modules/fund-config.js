export default [
  {
    path: '/fund-config',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '对账配置',
      shortTitle: '对账',
    },
    children: [
      {
        path: '/fund-config/funds',
        component: () => import('@/views/fund-config/funds/index.vue'),
        meta: {
          title: '资金对账配置',
          typeName: 'fund-config-funds',
        },
      },
      {
        path: '/fund-config/trades',
        component: () => import('@/views/fund-config/trades/index.vue'),
        meta: {
          title: '交易对账配置',
          typeName: 'fund-config-trades',
        },
      },
      {
        path: '/fund-config/merchant',
        component: () => import('@/views/fund-config/merchant/index.vue'),
        meta: {
          title: '客商账户配置',
          typeName: 'fund-config-merchant',
        },
      },
    ],
  },
];
