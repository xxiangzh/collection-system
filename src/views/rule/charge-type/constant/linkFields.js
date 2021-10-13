export const RULES = {};

export const FIELD_LIST = [
  {
    label: '收费类别名称',
    value: 'productName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '收费类别编码',
    value: 'code',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '关联对象',
    value: 'chargeObjectType',
    type: 'select',
    list: 'chargeObjectList',
    event: 'chargeObject',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
];

export const ROOM_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '楼栋',
    prop: 'chargeObjectName',
    width: 180,
  },
  {
    label: '房间号',
    prop: 'chargeObjectNo',
    showOverflowTooltip: true,
    width: 180,
  },
  {
    label: '关联时间',
    prop: 'relationTime',
  },
  {
    label: '取消关联时间',
    prop: 'cancelRelationTime',
    width: 180,
    showOverflowTooltip: true,
  },
];

export const CAR_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '车位名称',
    prop: 'chargeObjectName',
    width: 180,
  },
  {
    label: '车位号',
    prop: 'chargeObjectNo',
    showOverflowTooltip: true,
    width: 180,
  },
  {
    label: '关联时间',
    prop: 'relationTime',
  },
  {
    label: '取消关联时间',
    prop: 'cancelRelationTime',
    width: 180,
    showOverflowTooltip: true,
  },
];
