const lessValidator = (rule, value, callback) => {
  if (value > 10000) {
    return callback(new Error('请输入小于10000的数值'));
  }
  callback();
};

export const RULES = {
  startFloor: [
    {
      required: true,
      validator: lessValidator,
    },
  ],
  endFloor: [
    {
      required: true,
      validator: lessValidator,
    },
  ],
  startWeight: [
    {
      required: true,
      validator: lessValidator,
    },
  ],
  increasingFloorQuantity: [
    {
      required: true,
      validator: lessValidator,
    },
  ],
  increasingWeight: [
    {
      required: true,
      validator: lessValidator,
    },
  ],
};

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
    label: '分摊类型',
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
      filterable: true,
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
      filterable: true,
    },
  },
  {
    label: '是否走表',
    value: 'isUseMeter',
    type: 'radio',
    list: 'orList',
    defaultProps: {
      label: 'label_1',
      value: 'value',
    },
    className: 'form-col-start-1',
  },
  {
    label: '空置房参与分摊',
    value: 'isExcludeEmpty',
    type: 'radio',
    list: 'reverseOrList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    className: 'form-col-start-1',
  },
  {
    label: '状态',
    value: 'isEnable',
    type: 'radio',
    list: 'orList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    className: 'form-col-start-1',
  },
];
export const RADIO_FIELD_LIST = [
  {
    label: '起始楼层',
    value: 'startFloor',
    type: 'inputNumber',
    required: true,
    el: {
      controls: false,
      clearable: true,
      placeholder: '请输入起始楼层',
    },
  },
  {
    label: '结束楼层',
    value: 'endFloor',
    type: 'inputNumber',
    required: true,
    el: {
      controls: false,
      clearable: true,
      placeholder: '请输入结束楼层',
    },
  },
  {
    label: '起始系数',
    value: 'startRate',
    type: 'inputNumber',
    required: true,
    el: {
      controls: false,
      precision: 4,
      clearable: true,
      placeholder: '请输入起始系数',
    },
  },
  {
    label: '每递增楼层数',
    value: 'incFloors',
    type: 'inputNumber',
    required: true,
    el: {
      controls: false,
      clearable: true,
      placeholder: '请输入每递增楼层数',
      precision: 0,
    },
  },
  {
    label: '递增系数',
    value: 'incRate',
    type: 'inputNumber',
    required: true,
    el: {
      controls: false,
      precision: 4,
      clearable: true,
      placeholder: '请输入递增系数',
    },
  },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
