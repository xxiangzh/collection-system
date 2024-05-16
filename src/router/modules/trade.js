export default [
  {
    path: '/trade',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '交易管理',
    },
    children: [
      {
        path: '/pm/trade/order/tradeIndex',
        component: () => import('@/views/trade/index.vue'),
        meta: {
          title: '交易订单',
        },
      },
      {
        path: '/trade/order/balanceIndex',
        component: () => import('@/views/trade/index.vue'),
        meta: {
          title: '余额订单',
        },
      },
      {
        path: '/trade/order/dataReport',
        component: () => import('@/views/trade/index.vue'),
        meta: {
          title: '数据报表',
        },
      },
    ],
  },
];
