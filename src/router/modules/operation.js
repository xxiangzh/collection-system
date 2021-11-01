/*
 * @Author: your name
 * @Date: 2021-10-29 09:26:25
 * @LastEditTime: 2021-11-01 10:59:58
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\router\modules\operation.js
 */
export default [
  {
    path: '/operation',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '运营平台',
      // icon: 'operation',
    },
    children: [
      {
        path: '/operation/config',
        component: () => import('@/views/operation/config/index.vue'),
        meta: {
          title: '收费配置',
          typeName: 'operation-config',
        },
      },
    ],
  },
];
