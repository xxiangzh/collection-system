export default [
  {
    path: '/operation',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '运营平台',
    },
    children: [
      {
        path: '/operation/config',
        component: () => import('@/views/operation/config/index.vue'),
        meta: {
          title: '收费配置',
          typeName: 'operation-config',
        },
      },
    ],
  },
];
