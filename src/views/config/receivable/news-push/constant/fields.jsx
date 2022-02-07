/*
 * @Author: your name
 * @Date: 2022-01-20 11:10:26
 * @LastEditTime: 2022-01-21 14:43:41
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\config\receivable\news-push\constant\fields.jsx
 */
const deductionAmount = (rule, value, callback) => {
  if (value <= 0) {
    return callback(new Error('计费单价必须大于0'));
  }
  callback();
};
export const RULES = {
  deductionAmount: [{ validator: deductionAmount, trigger: 'blur' }],
};

export const FIELD_LIST = [
  {
    label: '推送类型',
    value: 'type',
    type: 'select',
    list: 'pushTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '推送方式',
    value: 'pushMode',
    type: 'select',
    list: 'pushWayList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '模板文本',
    value: 'tplText',
    type: 'input',
    required: true,
    el: {
      type: 'textarea',
      rows: 3,
      'show-word-limit': false,
      maxlength: '200',
      style: {
        width: '900px',
      },
    },
  },
  {
    label: '推送时效',
    value: 'prescription',
    type: 'select',
    event: 'prescription',
    list: 'prescriptionList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '延时天数',
    value: 'days',
    type: 'slot',
    show: true,
    required: true,
  },
  {
    label: '指定时间',
    value: 'time',
    type: 'slot',
    show: true,
    required: true,
  },
  {
    label: '',
    value: 'projectIds',
    type: 'slot',
    // required: true,
  },
  //   {
  //     type: 'button',
  //     className: 'form-item--btns',
  //   },
];
export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
