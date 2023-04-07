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
        title: '违约金明细',
      },
    },
    // {
    //   path: '/receivable/falsify/customer',
    //   meta: {
    //     title: '客户违约金',
    //   },
    // },
  ],
  collection: [
    {
      path: '/charge/collection/manage',
      meta: {
        title: '托收清单',
      },
    },
    {
      path: '/charge/collection/financialResult',
      meta: {
        title: '导入回盘(金融联)',
      },
    },
    {
      path: '/charge/collection/operation',
      meta: {
        title: '手动托收',
      },
    },
    {
      path: '/charge/collection/sign',
      meta: {
        title: '托收签约',
      },
    },
    {
      path: '/charge/collection/code',
      meta: {
        title: '托收二维码',
      },
    },
  ],
  basic: [
    {
      path: '/charge/basic/collect',
      meta: {
        title: '常规收款单',
      },
    },
    {
      path: '/charge/basic/refund',
      meta: {
        title: '常规退款单',
      },
    },
    {
      path: '/charge/basic/adjust',
      meta: {
        title: '常规调账单',
      },
    },
  ],
  sporadic: [
    {
      path: '/charge/sporadic/collect',
      meta: {
        title: '收款列表',
      },
    },
    {
      path: '/charge/sporadic/deposit',
      meta: {
        title: '押金列表',
      },
    },
    {
      path: '/charge/sporadic/refund',
      meta: {
        title: '退款列表',
      },
    },
    {
      path: '/charge/sporadic/collect-migration',
      meta: {
        title: '收款余额管理（迁移）',
      },
    },
  ],
  collectionConfig: [
    {
      path: '/config/charge/collection/merchant',
      meta: {
        title: '主商户号',
      },
    },
    {
      path: '/config/charge/collection/org',
      meta: {
        title: '托收机构',
      },
    },
  ],
  advance: [
    {
      path: '/charge/advance/flow',
      meta: {
        title: '预收流水',
      },
    },
    {
      path: '/charge/advance/deductionFlow',
      meta: {
        title: '预收抵扣流水',
      },
    },
    {
      path: '/charge/advance/rule',
      meta: {
        title: '预收抵扣规则',
      },
    },
  ],
  receipt: [
    {
      path: '/charge/receipt/list',
      meta: {
        title: '收据清单',
      },
    },
    {
      path: '/charge/receipt/invoice',
      meta: {
        title: '发票清单',
      },
    },
    {
      path: '/charge/receipt/seal',
      meta: {
        title: '电子印章',
      },
    },
  ],
  falsify: [
    {
      path: '/receivable/falsify/detail',
      meta: {
        title: '违约金明细',
      },
    },
    {
      path: '/receivable/falsify/record',
      meta: {
        title: '调整记录',
      },
    },
  ],
  adjust: [
    {
      path: '/receivable/adjust/detail',
      meta: {
        title: '应收调整',
      },
    },
    {
      path: '/receivable/adjust/record',
      meta: {
        title: '调整记录',
      },
    },
  ],
};
