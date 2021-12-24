export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '分摊方案名称',
    value: 'shareRuleName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊方式',
    value: 'shareRuleType',
    type: 'select',
    list: 'shareTypeList',
    event: 'shareRuleType',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊基数类型',
    value: 'shareRuleWay',
    type: 'select',
    list: 'shareWayList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊值计入',
    value: 'productId',
    type: 'select',
    list: 'shareValueList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '指定项目收费项',
    value: 'productChargeId',
    type: 'select',
    show: false,
    list: 'productChargeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '状态',
    value: 'isEnable',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
];
export const RADIO_FIELD_LIST = [
  {
    label: '起始楼层',
    value: 'startFloor',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '结束楼层',
    value: 'endFloor',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '起始系数',
    value: 'startWeight',
    type: 'inputNumber',
    required: true,
    el: {
      controls: false,
      clearable: true,
      placeholder: '请输入起始系数',
    },
  },
  {
    label: '每递增楼层数',
    value: 'increasingFloorQuantity',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '递增系数',
    value: 'increasingWeight',
    type: 'inputNumber',
    required: true,
    el: {
      controls: false,
      clearable: true,
      placeholder: '请输入递增系数',
    },
  },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
