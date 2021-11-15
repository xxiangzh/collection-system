export default [
  {
    path: '/rule',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '收费配置',
      // icon: 'menu-rule',
    },
    children: [
      {
        path: '/rule/share',
        component: () => import('@/views/rule/share/index.vue'),
        meta: {
          title: '分摊方案',
          typeName: 'share-way',
        },
      },
      {
        path: '/rule/sporadic-collect',
        component: () => import('@/views/rule/sporadic-collect/index.vue'),
        meta: {
          title: '零星收费类别',
          typeName: 'rule-sporadic-collect',
        },
      },
    ],
  },
];
