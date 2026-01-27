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
      {
        path: '/fund-serial/fund-serial-check',
        component: () => import('@/views/fund-serial/fund-serial-check/index.vue'),
        meta: {
          title: '流水余额校验',
          typeName: 'fund-serial-check',
        },
      },
      {
        path: '/fund-serial/fund-serial-claim',
        component: () => import('@/views/fund-serial/fund-serial-claim/index.vue'),
        meta: {
          title: '资金认领',
          typeName: 'fund-serial-claim',
        },
      },
    ],
  },
];
