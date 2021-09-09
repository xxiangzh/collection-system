export default [
  {
    path: '/error-page',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '异常页',
      isHidden: true,
    },
    children: [
      {
        path: '/error-page/:status',
        component: () => import('@/views/error-page/index.vue'),
        meta: {
          isHidden: true,
        },
        props: true,
      },
    ],
  },
];
