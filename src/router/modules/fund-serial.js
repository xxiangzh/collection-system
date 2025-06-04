export default [
  {
    path: '/fund-serial',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '资金对账',
    },
    children: [
      {
        path: '/fund-serial/fund-serial-list',
        component: () => import('@/views/fund-serial/fund-serial-list/index.vue'),
        meta: {
          title: '资金流水',
          typeName: 'fund-serial-list',
        },
      },
    ],
  },
];
