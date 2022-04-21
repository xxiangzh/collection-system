export default [
  {
    path: '/report',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '报表管理',
    },
    children: [
      {
        path: '/report/basic',
        component: () => import('@/views/report/basic/index.vue'),
        meta: {
          title: '基础报表',
          typeName: 'report-basic',
        },
      },
    ],
  },
];
