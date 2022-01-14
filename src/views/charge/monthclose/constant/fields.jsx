export const RULES = {};

export const FIELD_LIST = [
  {
    label: '所在城市',
    value: 'cityCode',
    type: 'select',
    event: 'cityList',
    list: 'cityList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    event: 'projectId',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
    },
  },
  {
    label: '上次月结时间',
    value: 'periodStartTime',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '当前月结时间',
    value: 'periodEndTime',
    type: 'date',
    required: true,
    el: {
      clearable: true,
      type: 'datetime',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'picker-options': {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
      }
    },
  },
  {
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];

export const FIELD_LIST_ENABLE = [
  {
    label: '所在城市',
    value: 'cityCode',
    type: 'select',
    event: 'cityList',
    list: 'cityList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      clearable: true,
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    event: 'projectId',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      filterable: true,
    },
  },
  {
    label: '上次月结时间',
    value: 'periodStartTime',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '当前月结时间',
    value: 'periodEndTime',
    type: 'date',
    required: true,
    el: {
      clearable: true,
      type: 'datetime',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'picker-options': {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
      }
    },
  },
  {
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];

export const FIELD_LIST_DISABLE = [
  {
    label: '所在城市',
    value: 'cityCode',
    type: 'select',
    event: 'cityList',
    list: 'cityList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      clearable: true,
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
    },
  },
  {
    label: '月结月',
    value: 'closeMonth',
    type: 'date',
    el: {
      type: 'month',
      clearable: true,
      disabled: true,
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
    },
  },
  {
    label: '反月结类型',
    value: 'openType',
    type: 'select',
    list: 'antiMonthCloseList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];

export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];