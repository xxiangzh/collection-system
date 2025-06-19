export default [
  {
    path: '/fund-trade',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '交易对账',
    },
    children: [
      {
        path: '/fund-trade/batch',
        component: () => import('@/views/fund-trade/batch/index.vue'),
        meta: {
          title: '对账批次',
          typeName: 'fund-trade-batch',
        },
      },
    ],
  },
];
