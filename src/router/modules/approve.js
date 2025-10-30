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
      {
        path: '/approve/reduction',
        name: 'approveReduction',
        component: () => import('@/views/approve/reduction/index.vue'),
        meta: {
          title: '减免审批',
          typeName: 'approve-reduction',
        },
      },
      {
        path: '/approve/reduction/detail/:id',
        component: () => import('@/views/approve/reduction/detail/index.vue'),
        meta: {
          title: '减免审批详情',
          typeName: 'approve-reduction',
          activeMenu: '/approve/reduction',
          isHidden: true,
        },
      },
    ],
  },
];
