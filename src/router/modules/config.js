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
            component: () => import('@/views/config/category/basic-config/index.vue'),
            meta: {
              title: '常规收费项配置',
              typeName: 'config-basic-config',
            },
          },
          {
            path: '/config/category/basic-link',
            component: () => import('@/views/config/category/basic-link/index/index.vue'),
            meta: {
              title: '常规收费项关联',
              typeName: 'config-basic-link',
            },
          },
          {
            path: '/config/category/basic-link/batch',
            component: () => import('@/views/config/category/basic-link/batch/index.vue'),
            meta: {
              title: '批量关联',
              isHidden: true,
              activeMenu: '/config/category/basic-link',
            },
          },
          {
            path: '/config/category/basic-link/cancel',
            component: () => import('@/views/config/category/basic-link/batch/index.vue'),
            meta: {
              title: '批量取消关联',
              isHidden: true,
              activeMenu: '/config/category/basic-link',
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
            component: () => import('@/views/config/category/sporadic-config/index.vue'),
            meta: {
              title: '零星计价方案',
              typeName: 'config-sporadic-valuation',
            },
          },
        ],
      },
      {
        path: '/config/charge',
        component: () => import('@/layouts/BlankLayout.vue'),
        meta: {
          title: '收费配置',
        },
        children: [
          {
            path: '/config/charge/charge-config',
            component: () => import('@/views/config/charge/charge-config/index.vue'),
            meta: {
              title: '收费设置',
              typeName: 'config-charge-config',
            },
          },
          {
            path: '/config/charge/collection-config',
            component: () => import('@/views/config/charge/charge-config/index.vue'),
            meta: {
              title: '托收配置',
              typeName: 'config-collection-config',
            },
          },
          {
            path: '/config/charge/charge-account',
            component: () => import('@/views/config/charge/charge-config/index.vue'),
            meta: {
              title: '收款账户',
              typeName: 'config-charge-account',
            },
          },
          {
            path: '/config/charge/charge-code',
            component: () => import('@/views/config/charge/charge-config/index.vue'),
            meta: {
              title: '收款码牌',
              typeName: 'config-charge-code',
            },
          },
          {
            path: '/config/charge/charge-wx',
            component: () => import('@/views/config/charge/charge-config/index.vue'),
            meta: {
              title: '收费公众号',
              typeName: 'config-charge-wx',
            },
          },
        ],
      },
    ],
  },
];
