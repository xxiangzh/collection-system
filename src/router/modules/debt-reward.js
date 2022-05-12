export default [
  {
    path: '/debt-reward',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '清欠奖励',
    },
    children: [
      {
        path: '/debt-reward/share-config',
        component: () => import('@/views/debt-reward/share-config/index.vue'),
        meta: {
          title: '分润配置',
          typeName: 'share-config',
        },
      },
      {
        path: '/debt-reward/clear-share',
        component: () => import('@/views/debt-reward/clear-share/index.vue'),
        meta: {
          title: '清欠分润',
          typeName: 'clear-share',
        },
      },
      {
        path: '/debt-reward/withdrawal',
        component: () => import('@/views/debt-reward/withdrawal/index.vue'),
        meta: {
          title: '提现渠道',
          typeName: 'withdrawal-channel',
        },
      },
    ],
  },
];
