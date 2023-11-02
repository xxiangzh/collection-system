import tabsEnum from '@/enums/tabsEnum';
import store from '@/store';
import { findFirstTarget } from '@/utils/util';
import router from '@/router';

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
            path: '/config/category/basic',
            name: '/config/category/basic',
            component: () => import('@/views/config/category/basic/index.vue'),
            meta: {
              title: '常规收费项配置',
              typeName: 'config-basic-config',
            },
          },
          {
            path: '/config/category/basic-link-layout',
            redirect: '/config/category/basic-link-parent',
            meta: {
              title: '常规收费项关联',
            },
          },
          {
            path: '/config/category/basic-link-parent',
            redirect: (route) => {
              const parentIndex = route.matched.length - 1;
              const curPath = route.matched[parentIndex].path;
              const curChildren = router
                .getRoutes()
                .filter((i) => i.parent?.path === curPath)
                .map((i) => i.path);
              return findFirstTarget(store.state.menu.menuData, curChildren);
            },
            component: () => import('@/layouts/horizontalLayout.vue'),
            meta: {
              isHidden: true,
              activeMenu: '/config/category/basic-link-layout',
            },
            children: [
              {
                path: '/config/category/basic-link',
                name: '/config/category/basic-link',
                component: () => import('@/views/config/category/basic-link/index/index.vue'),
                meta: {
                  title: '常规收费项关联',
                  typeName: 'config-basic-link',
                  activeMenu: '/config/category/basic-link-layout',
                  isHiddenTitle: true,
                },
              },
              {
                path: '/config/category/basic-link/batch',
                component: () => import('@/views/config/category/basic-link/batch/index.vue'),
                meta: {
                  title: '批量关联',
                  typeName: 'config-basic-link-batch',
                  activeMenu: '/config/category/basic-link-layout',
                  isHiddenTitle: true,
                },
              },
              {
                path: '/config/category/basic-link/cancel',
                component: () => import('@/views/config/category/basic-link/cancel/index.vue'),
                meta: {
                  title: '批量取消关联',
                  typeName: 'config-basic-link-cancel',
                  activeMenu: '/config/category/basic-link-layout',
                  isHiddenTitle: true,
                },
              },
              {
                path: '/config/category/basic-link/manage',
                component: () => import('@/views/config/category/basic-link/manage/index.vue'),
                meta: {
                  title: '收费项关联管理',
                  typeName: 'config-basic-link-manage',
                  activeMenu: '/config/category/basic-link-layout',
                  isHiddenTitle: true,
                },
              },
            ],
          },
          {
            path: '/config/category/sporadic-config',
            component: () => import('@/views/config/category/sporadic-config/index.vue'),
            meta: {
              title: '零星收费项配置',
              typeName: 'config-sporadic-config-category',
            },
          },
          {
            path: '/config/category/sporadic-valuation',
            component: () => import('@/views/config/category/sporadic-valuation/index.vue'),
            meta: {
              title: '零星计价方案',
              typeName: 'config-sporadic-valuation',
            },
          },
        ],
      },
      {
        path: '/config/receivable',
        component: () => import('@/layouts/BlankLayout.vue'),
        meta: {
          title: '应收配置',
        },
        children: [
          {
            path: '/config/receivable/date',
            component: () => import('@/views/config/receivable/date/index.vue'),
            meta: {
              title: '应收日期配置',
              typeName: 'config-receivable-date',
            },
          },
          {
            path: '/config/share-rule',
            component: () => import('@/views/config/receivable/share-rule/index.vue'),
            meta: {
              title: '分摊方案',
              typeName: 'share-rule',
            },
          },
          {
            path: '/config/penalty',
            component: () => import('@/views/config/receivable/penalty/index.vue'),
            meta: {
              title: '违约金配置',
              typeName: 'config-penalty',
            },
          },
          {
            path: '/config/receivable/news-push',
            component: () => import('@/views/config/receivable/news-push/index.vue'),
            meta: {
              title: '消息推送配置',
              typeName: 'config-news-push',
            },
          },
          {
            path: '/config/receivable/template',
            component: () => import('@/views/config/receivable/template/index.vue'),
            meta: {
              title: '模板配置',
              typeName: 'config-receivable-template',
            },
          },
        ],
      },
      {
        path: '/config/charge',
        component: () => import('@/layouts/BlankLayout.vue'),
        meta: {
          title: '收款配置',
        },
        children: [
          {
            path: '/config/charge/charge-set',
            component: () => import('@/views/config/charge/charge-set/index.vue'),
            meta: {
              title: '收费设置',
              typeName: 'config-charge-set',
            },
          },
          {
            path: '/config/charge/charge-schedule',
            component: () => import('@/views/config/charge/charge-schedule/index.vue'),
            meta: {
              title: '收费明细配置',
              typeName: 'config-charge-schedule',
            },
          },
          {
            path: '/config/charge/payment-methods',
            component: () => import('@/views/config/charge/payment-methods/index.vue'),
            meta: {
              title: '收款方式设置',
              typeName: 'config-payment-methods',
            },
          },
          {
            path: '/config/charge/collection/layout',
            redirect: '/config/charge/collection',
            component: () => import('@/layouts/BlankLayout.vue'),
            meta: {
              title: '托收配置',
            },
          },
          {
            path: '/config/charge/collection',
            // redirect: '/config/charge/collection/merchant',
            redirect: () => {
              const childrenList = ['/config/charge/collection/merchant', '/config/charge/collection/org'];
              return findFirstTarget(store.state.menu.menuData, childrenList);
            },
            component: () => import('@/layouts/horizontalLayout.vue'),
            meta: {
              isHidden: true,
              activeMenu: '/config/charge/collection/layout',
              tabsEnum: tabsEnum.collectionConfig,
            },
            children: [
              {
                path: '/config/charge/collection/org',
                component: () => import('@/views/config/charge/collection/org/index.vue'),
                meta: {
                  title: '托收机构',
                  activeMenu: '/config/charge/collection/layout',
                  isHiddenTitle: true,
                  typeName: 'config-collection-org',
                },
              },
              {
                path: '/config/charge/collection/merchant',
                component: () => import('@/views/config/charge/collection/merchant/index.vue'),
                meta: {
                  title: '主商户号',
                  activeMenu: '/config/charge/collection/layout',
                  isHiddenTitle: true,
                  typeName: 'config-collection-merchant',
                },
              },
            ],
          },
          {
            path: '/config/charge/charge-code',
            component: () => import('@/views/config/charge/charge-code/index.vue'),
            meta: {
              title: '收款码设置',
              typeName: 'config-charge-code',
            },
          },
          // {
          //   path: '/config/charge/account',
          //   component: () => import('@/views/config/charge/account/index.vue'),
          //   meta: {
          //     title: '收款账户',
          //     typeName: 'config-charge-account',
          //   },
          // },
          {
            path: '/config/charge/monthclose',
            component: () => import('@/views/config/charge/monthclose/index.vue'),
            meta: {
              title: '自动月结配置',
              typeName: 'config-charge-monthclose',
            },
          },
          // {
          //   path: '/config/charge/wx',
          //   component: () => import('@/views/config/charge/wx/index.vue'),
          //   meta: {
          //     title: '收费公众号',
          //     typeName: 'config-charge-wx',
          //   },
          // },
        ],
      },
    ],
  },
];
