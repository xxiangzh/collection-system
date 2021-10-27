export default {
  charge: [
    {
      path: '/rule/charge/type',
      meta: {
        title: '收费类别',
      },
    },
    {
      path: '/rule/charge/link',
      meta: {
        title: '收费类别关联',
      },
    },
  ],
  receive: [
    {
      path: '/receivable/falsify/detail',
      meta: {
        title: '明细违约金',
      },
    },
    {
      path: '/receivable/falsify/customer',
      meta: {
        title: '客户违约金',
      },
    },
  ],
  collection: [
    {
      path: '/charge/collecting/manage',
      meta: {
        title: '托收管理',
      },
    },
    {
      path: '/charge/collecting/config',
      meta: {
        title: '托收配置',
      },
    },
  ],
};
