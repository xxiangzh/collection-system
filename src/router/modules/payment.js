export default [
  {
    path: '/payment',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '支付配置',
      shortTitle: '支付',
    },
    children: [
      {
        path: '/payment/charge-set',
        component: () => import('@/views/config/charge/charge-set/index.vue'),
        meta: {
          title: '收费设置',
          typeName: 'config-charge-set',
        },
      },
    ],
  },
];
