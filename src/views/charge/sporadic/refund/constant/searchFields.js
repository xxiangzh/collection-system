export const FIELD_LIST = [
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
    event: 'chargeTime',
    el: {
      clearable: false,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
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
  // {
  //   label: '确认状态',
  //   value: 'checkStatus',
  //   type: 'select',
  //   list: 'approveList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  // },
  {
    label: '门牌号',
    value: 'streetNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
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
];
