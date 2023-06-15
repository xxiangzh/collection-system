export default [
  {
    path: '/collection',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '催收平台',
    },
    children: [
      {
        path: '/collection/collection-reduction',
        component: () => import('@/views/collection/collection-reduction/index.vue'),
        meta: {
          title: '减免策略',
          typeName: 'collection-reduction',
        },
      },
      {
        path: '/collection/collection-strategy',
        component: () => import('@/views/collection/collection-strategy/index.vue'),
        meta: {
          title: '催收策略',
          typeName: 'collection-strategy',
        },
      },
      {
        path: '/collection/customer-collection',
        component: () => import('@/views/collection/customer-collection/index.vue'),
        meta: {
          title: '客户催收',
          typeName: 'customer-collection',
        },
      },
      {
        path: '/collection/letters-manage',
        component: () => import('@/views/collection/letters-manage/index.vue'),
        meta: {
          title: '函件管理',
          typeName: 'letters-manage',
        },
      },
      {
        path: '/collection/sms-combination',
        component: () => import('@/views/collection/sms-combination/index.vue'),
        meta: {
          title: '短信组合',
          typeName: 'sms-combination',
        },
      },
    ],
  },
];
