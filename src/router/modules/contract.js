export default [
  {
    path: '/contract',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '合同管理',
      shortTitle: '合同',
    },
    children: [
      {
        path: '/contract/check/detail/detail/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '合同详情',
          activeMenu: '/contract/check',
          typeName: 'detail',
        },
      },
      {
        path: '/contract/multi',
        component: () => import('@/views/contract/pages/contractManage/index.vue'),
        meta: {
          title: '多经合同管理',
          typeName: 'contract-multi',
          objectTypeCode: 'CONTRACT',
        },
      },
      {
        path: '/contract/multi/detail/detail/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '多经合同详情',
          activeMenu: '/contract/multi',
          typeName: 'detail',
        },
      },
      {
        path: '/contract/multi/detail/add',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '新建多经合同',
          activeMenu: '/contract/multi',
          typeName: 'add',
        },
      },
      {
        path: '/contract/multi/detail/update/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '修改多经合同',
          activeMenu: '/contract/multi',
          typeName: 'update',
        },
      },
      {
        path: '/contract/multi/detail/renew/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '续签多经合同',
          activeMenu: '/contract/multi',
          typeName: 'renew',
        },
      },
      {
        path: '/contract/multi/detail/modify/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '变更多经合同',
          activeMenu: '/contract/multi',
          typeName: 'modify',
        },
      },
      {
        path: '/contract/rent',
        component: () => import('@/views/contract/pages/contractManage/index.vue'),
        meta: {
          title: '租赁合同管理',
          typeName: 'contract-rent',
        },
      },
      {
        path: '/contract/rent/detail/add',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '新建租赁合同',
          activeMenu: '/contract/rent',
          typeName: 'add',
        },
      },
      {
        path: '/contract/rent/detail/detail/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '租赁合同详情',
          activeMenu: '/contract/rent',
          typeName: 'detail',
        },
      },
      {
        path: '/contract/rent/detail/update/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '修改租赁合同',
          activeMenu: '/contract/rent',
          typeName: 'update',
        },
      },
      {
        path: '/contract/rent/detail/renew/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '续签租赁合同',
          activeMenu: '/contract/rent',
          typeName: 'renew',
        },
      },
      {
        path: '/contract/rent/detail/modify/:id',
        component: () => import('@/views/contract/pages/detail/index.vue'),
        meta: {
          isHidden: true,
          title: '变更租赁合同',
          activeMenu: '/contract/rent',
          typeName: 'modify',
        },
      },
    ],
  },
];
