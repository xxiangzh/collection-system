export const RULES = {};

export const FIELD_LIST = [
  // {
  //   label: '所在城市',
  //   value: 'cityCode',
  //   type: 'select',
  //   event: 'cityList',
  //   list: 'cityList',
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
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
    label: '印章名称',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      maxlength: 50,
    }
  },
  {
    label: '上传印章',
    value: 'attachmentUrl',
    type: 'slot',
    required: true,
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