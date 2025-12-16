export const FIELD_LIST = [
  {
    label: '楼栋单元',
    value: 'buildingIdList',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      clearable: true,
      placeholder: '请输入楼栋/房号/公区',
    },
  },
  {
    label: '收款时间',
    value: 'chargeTime',
    type: 'date',
    hidden: true,
    event: 'chargeTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
    },
  },
  {
    label: '付款方式',
    value: 'payWay',
    type: 'select',
    list: 'paywayList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '月结月份',
  //   value: 'closeMonth',
  //   type: 'date',
  //   hidden: true,
  //   el: {
  //     clearable: true,
  //     type: 'month',
  //     valueFormat: 'yyyy-MM',
  //   },
  // },
  {
    label: '业务月份',
    value: 'businessMonth',
    type: 'date',
    hidden: true,
    event: 'businessMonth',
    el: {
      clearable: true,
      type: 'month',
      valueFormat: 'yyyy-MM',
      'picker-options': {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
      },
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '客户状态',
  //   value: 'customerStatus',
  //   type: 'select',
  //   list: 'customerStatusList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '业主名称',
    value: 'ownerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '业主状态',
    value: 'ownerStatus',
    type: 'select',
    list: 'customerStatusList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '作废状态',
    value: 'isValid',
    type: 'select',
    list: 'validStatusList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '交易流水号',
    value: 'externalTradeNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '银行流水号',
    value: 'bankTranNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '缴费入口',
    value: 'chargeChannelList',
    type: 'select',
    list: 'chargeChannelTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
  {
    label: '收费类别',
    value: 'categoryIdList',
    type: 'select',
    event: 'categoryIdList',
    list: 'categoryList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
  {
    label: '收费项',
    value: 'productIdList',
    type: 'select',
    list: 'productList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
  {
    label: '是否临时收费',
    value: 'isTemp',
    type: 'select',
    list: 'orList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '门牌号',
    value: 'streetNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
];
export const FIELD_DIALOG_LIST = [
  {
    label: '客户名称',
    value: 'customerName',
    type: 'slot',
    // required: true,
  },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '业务月份',
    value: 'businessMonth',
    type: 'date',
    required: true,
    event: 'businessMonth',
    el: {
      clearable: true,
      type: 'month',
      valueFormat: 'yyyy-MM',
      'picker-options': {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
      },
    },
  },
  {
    label: '计价方案',
    value: 'details',
    type: 'slot',
    // required: true,
  },
  {
    label: '收款金额',
    value: 'chargeAmount',
    type: 'inputNumber',
    el: {
      disabled: true,
      precision: 2,
      controls: false,
    },
  },
  {
    label: '收据摘要',
    value: 'receiptRemark',
    type: 'input',
    el: {
      clearable: true,
    },
  },
];
