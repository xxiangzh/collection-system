export default [
  {
    path: '/report',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '报表管理',
      shortTitle: '报表',
    },
    children: [
      {
        path: '/report/basic',
        component: () => import('@/views/report/basic/index.vue'),
        meta: {
          title: '基础报表',
          typeName: 'basic',
        },
      },
      {
        path: '/report/monthclose',
        component: () => import('@/views/report/monthclose/index.vue'),
        meta: {
          title: '月结报表',
          typeName: 'monthclose',
        },
      },
      {
        path: '/report/idc',
        component: () => import('@/views/report/idc/index.vue'),
        meta: {
          title: '催收报表',
          typeName: 'idc',
        },
      },
      {
        path: '/report/aicd',
        component: () => import('@/views/report/aicd/index.vue'),
        meta: {
          title: '催收报表',
          typeName: 'aicd',
        },
      },
    ],
  },
];
