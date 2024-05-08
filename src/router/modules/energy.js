export default [
  {
    path: '/energy',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '田丁能耗',
    },
    children: [
      {
        path: '/energy/give-alarm',
        component: () => import('@/views/energy/give-alarm/index.vue'),
        meta: {
          title: '告警列表',
          typeName: 'energy-give-alarm',
        },
      },
      {
        path: '/energy/energy-analysis',
        component: () => import('@/views/energy/energy-analysis/index.vue'),
        meta: {
          title: '能耗分析',
          typeName: 'energy-energy-analysis',
        },
      },
    ],
  },
];
