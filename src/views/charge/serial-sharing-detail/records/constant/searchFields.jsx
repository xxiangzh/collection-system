export const FIELD_LIST = [
  {
    label: '商户编号',
    value: 'no',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '商户名称',
    value: 'name',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '操作人',
    value: 'createBy',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '操作时间',
    value: 'createTime',
    type: 'date',
    event: 'createTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
      'start-placeholder': '开始日期',
      'end-placeholder': '结束日期',
    },
    hidden: true,
  },
];
