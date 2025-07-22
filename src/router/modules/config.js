import tabsEnum from '@/enums/tabsEnum';
import store from '@/store';
import { findFirstTarget } from '@/utils/util';
import router from '@/router';

/*
 * 菜单Excel修改
 * 1.菜单Excel父级去掉隐藏，改成菜单名
 * 2.删掉本用于重定向的菜单
 *
 * 代码修改
 * 1.删掉本用于重定向的菜单
 * 2.原父级meta增加 title、type，去掉 isHidden
 * 3.对应子集下children的activeMenu 改成父级path
 */

export default [
  {
    path: '/config',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: {
      title: '配置管理',
      shortTitle: '配置',
    },
    children: [
      {
        path: '/config/category',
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
          title: '收费项配置',
          type: 'horizontal',
        },
        children: [
          {
            path: '/config/category/basic',
            name: '/config/category/basic',
            component: () => import('@/views/config/category/basic/index.vue'),
            meta: {
              title: '常规收费项配置',
              typeName: 'config-basic-config',
              activeMenu: '/config/category',
              isHiddenTitle: true,
              objectTypeCode: 'PRODUCT',
            },
          },
          {
            path: '/config/category/basic-link',
            name: '/config/category/basic-link',
            component: () => import('@/views/config/category/basic-link/index/index.vue'),
            meta: {
              title: '收费项关联',
              typeName: 'config-basic-link',
              activeMenu: '/config/category',
              isHiddenTitle: true,
              objectTypeCode: 'PRODUCT_RELATION',
            },
          },
          {
            path: '/config/category/basic-link/batch',
            component: () => import('@/views/config/category/basic-link/batch/index.vue'),
            meta: {
              title: '批量关联',
              typeName: 'config-basic-link-batch',
              activeMenu: '/config/category',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/category/basic-link/cancel',
            component: () => import('@/views/config/category/basic-link/cancel/index.vue'),
            meta: {
              title: '批量取消关联',
              typeName: 'config-basic-link-cancel',
              activeMenu: '/config/category',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/category/basic-link/manage',
            component: () => import('@/views/config/category/basic-link/manage/index.vue'),
            meta: {
              title: '收费项关联管理',
              typeName: 'config-basic-link-manage',
              activeMenu: '/config/category',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/category/sporadic-config',
            component: () => import('@/views/config/category/sporadic-config/index.vue'),
            meta: {
              title: '零星收费项配置',
              typeName: 'config-sporadic-config-category',
              activeMenu: '/config/category',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/category/sporadic-valuation',
            component: () => import('@/views/config/category/sporadic-valuation/index.vue'),
            meta: {
              title: '零星计价方案',
              typeName: 'config-sporadic-valuation',
              activeMenu: '/config/category',
              isHiddenTitle: true,
            },
          },
        ],
      },
      {
        path: '/config/receivable',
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
        props: {
          matchedPath: '/config/receivable',
        },
        meta: {
          title: '应收配置',
          type: 'horizontal',
        },
        children: [
          {
            path: '/config/receivable/date',
            component: () => import('@/views/config/receivable/date/index.vue'),
            meta: {
              title: '应收日期配置',
              typeName: 'config-receivable-date',
              activeMenu: '/config/receivable',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/share-rule',
            component: () => import('@/views/config/receivable/share-rule/index.vue'),
            meta: {
              title: '分摊方案',
              typeName: 'share-rule',
              activeMenu: '/config/receivable',
              isHiddenTitle: true,
              objectTypeCode: 'SHARE_RULE',
            },
          },
          {
            path: '/config/penalty',
            component: () => import('@/views/config/receivable/penalty/index.vue'),
            meta: {
              title: '违约金配置',
              typeName: 'config-penalty',
              activeMenu: '/config/receivable',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/receivable/news-push',
            component: () => import('@/views/config/receivable/news-push/index.vue'),
            meta: {
              title: '消息推送配置',
              typeName: 'config-news-push',
              activeMenu: '/config/receivable',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/receivable/template',
            component: () => import('@/views/config/receivable/template/index.vue'),
            meta: {
              title: '模板配置',
              typeName: 'config-receivable-template',
              activeMenu: '/config/receivable',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/receivable/logo',
            redirect: () => {
              const childrenList = ['/config/receivable/logo/project', '/config/receivable/logo/tenant'];
              return findFirstTarget(store.state.menu.menuData, childrenList);
            },
            component: () => import('@/layouts/horizontalLayout.vue'),
            props: { inHorizontal: true },
            meta: {
              title: 'Logo管理',
              type: 'horizontal',
            },
            children: [
              {
                path: '/config/receivable/logo/project',
                component: () => import('@/views/config/receivable/logo/index.vue'),
                meta: {
                  title: 'Logo列表',
                  typeName: 'config-receivable-template-logo',
                  activeMenu: '/config/receivable',
                  isHiddenTitle: true,
                },
              },
              {
                path: '/config/receivable/logo/tenant',
                component: () => import('@/views/config/receivable/logo-tenant/index.vue'),
                meta: {
                  title: 'Logo分配',
                  typeName: 'config-receivable-template-logo-tenant',
                  activeMenu: '/config/receivable',
                  isHiddenTitle: true,
                },
              },
            ],
          },
        ],
      },
      {
        path: '/config/charge',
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
        props: {
          matchedPath: '/config/charge',
        },
        meta: {
          title: '收款配置',
          type: 'horizontal',
        },
        children: [
          {
            path: '/config/charge/charge-set',
            component: () => import('@/views/config/charge/charge-set/index.vue'),
            meta: {
              title: '收费设置',
              typeName: 'config-charge-set',
              activeMenu: '/config/charge',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/charge/charge-schedule',
            component: () => import('@/views/config/charge/charge-schedule/index.vue'),
            meta: {
              title: '收费明细配置',
              typeName: 'config-charge-schedule',
              activeMenu: '/config/charge',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/charge/payment-methods',
            component: () => import('@/views/config/charge/payment-methods/index.vue'),
            meta: {
              title: '收款方式设置',
              typeName: 'config-payment-methods',
              activeMenu: '/config/charge',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/charge/collection',
            redirect: () => {
              const childrenList = ['/config/charge/collection/merchant', '/config/charge/collection/org'];
              return findFirstTarget(store.state.menu.menuData, childrenList);
            },
            component: () => import('@/layouts/horizontalLayout.vue'),
            props: { inHorizontal: true },
            meta: {
              title: '托收配置',
              type: 'horizontal',
              tabsEnum: tabsEnum.collectionConfig,
            },
            children: [
              {
                path: '/config/charge/collection/org',
                component: () => import('@/views/config/charge/collection/org/index.vue'),
                meta: {
                  title: '托收机构',
                  activeMenu: '/config/charge',
                  isHiddenTitle: true,
                  typeName: 'config-collection-org',
                },
              },
              {
                path: '/config/charge/collection/merchant',
                component: () => import('@/views/config/charge/collection/merchant/index.vue'),
                meta: {
                  title: '主商户号',
                  activeMenu: '/config/charge',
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
              activeMenu: '/config/charge',
              isHiddenTitle: true,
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
              activeMenu: '/config/charge',
              isHiddenTitle: true,
            },
          },
          {
            path: '/config/charge/withdraw-job',
            component: () => import('@/views/config/charge/withdraw-job/index.vue'),
            meta: {
              title: '自动提现配置',
              typeName: 'config-charge-withdraw-job',
              activeMenu: '/config/charge',
              isHiddenTitle: true,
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
      {
        path: '/config/serial-sharing',
        component: () => import('@/views/config/serial-sharing/index.vue'),
        meta: {
          title: '分账管理',
          typeName: 'config-serial-sharing',
        },
      },
    ],
  },
];
