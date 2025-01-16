export default [
  {
    path: '/approve',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '审批管理',
      shortTitle: '审批',
    },
    children: [
      {
        path: '/approve/manage',
        component: () => import('@/views/approve/manage/index.vue'),
        meta: {
          title: '审批管理',
          typeName: 'approve-manage',
        },
      },
    ],
  },
];
