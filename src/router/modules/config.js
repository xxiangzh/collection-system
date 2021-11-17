export default [
  {
    path: '/config',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '配置管理',
    },
    children: [
      {
        path: '/config/category',
        component: () => import('@/layouts/BlankLayout.vue'),
        meta: {
          title: '收费项配置',
        },
        children: [
          {
            path: '/config/category/basic-config',
            component: () => import('@/views/config/category/sporadic-config/index.vue'),
            meta: {
              title: '常规收费项配置',
              typeName: 'config-basic-config',
            },
          },
          {
            path: '/config/category/basic-link',
            component: () => import('@/views/config/category/sporadic-config/index.vue'),
            meta: {
              title: '常规收费项关联',
              typeName: 'config-basic-link',
            },
          },
          {
            path: '/config/category/sporadic-config',
            component: () => import('@/views/config/category/sporadic-config/index.vue'),
            meta: {
              title: '零星收费项配置',
              typeName: 'config-sporadic-config',
            },
          },
          {
            path: '/config/category/sporadic-valuation',
            component: () => import('@/views/config/category/sporadic-valuation/index.vue'),
            meta: {
              title: '零星计价方案',
              typeName: 'config-sporadic-valuation',
            },
          },
        ],
      },
      // {
      //   path: '/config/receivable',
      //   meta: {
      //     title: '收费项配置',
      //   },
      // },
    ],
  },
];
