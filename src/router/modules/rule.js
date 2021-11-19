/* ---------------------- 此模块已挪到别的模块，已弃用 ---------------------*/
// export default [
//   {
//     path: '/rule',
//     component: () => import('@/layouts/BlankLayout.vue'),
//     meta: {
//       title: '收费配置',
//       // icon: 'menu-rule',
//     },
//     children: [
//       {
//         path: '/rule/charge-type',
//         component: () => import('@/views/rule/charge-type/index.vue'),
//         meta: {
//           title: '收费类别配置',
//           typeName: 'charge-type',
//         },
//       },
//       {
//         path: '/rule/charge-link',
//         component: () => import('@/views/rule/charge-link/index/index.vue'),
//         meta: {
//           title: '收费类别关联',
//           typeName: 'charge-link',
//         },
//       },
//       {
//         path: '/rule/charge-link/batch',
//         component: () => import('@/views/rule/charge-link/batch/index.vue'),
//         meta: {
//           title: '批量关联',
//           isHidden: true,
//           activeMenu: '/rule/charge-link',
//         },
//       },
//       {
//         path: '/rule/charge-link/batch/cancel',
//         component: () => import('@/views/rule/charge-link/batch/index.vue'),
//         meta: {
//           title: '批量取消关联',
//           isHidden: true,
//           activeMenu: '/rule/charge-link',
//         },
//       },
//       {
//         path: '/rule/share-rule',
//         component: () => import('@/views/rule/share-rule/index.vue'),
//         meta: {
//           title: '分摊方案',
//           typeName: 'share-rule',
//         },
//       },
//       {
//         path: '/rule/sporadic-collect',
//         component: () => import('@/views/rule/sporadic-collect/index.vue'),
//         meta: {
//           title: '零星收费类别',
//           typeName: 'rule-sporadic-collect',
//         },
//       },
//     ],
//   },
// ];
