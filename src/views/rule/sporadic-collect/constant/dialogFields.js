/*
 * @Author: your name
 * @Date: 2021-11-10 14:00:11
 * @LastEditTime: 2021-11-11 11:02:12
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\sporadic-collect\constant\parentFields.js
 */
export const RULES = {};

export const FIELD_LIST = [
  {
    label: '收费类别',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      disabled: true,
      clearable: true,
    },
  },
  {
    label: '收费项',
    value: 'code',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '编码',
    value: 'code',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '计算精度',
    value: 'type',
    type: 'select',
    list: 'feeCategoriesTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '是否提成',
    value: 'isEnergy1',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '临时收费',
    value: 'isEnergy1',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '移动收费',
    value: 'isEnergy1',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '备注',
    value: 'code1',
    type: 'input',
    el: {
      type: 'textarea',
      rows: 3,
      'show-word-limit': true,
      maxlength: '200',
    },
  },
  {
    label: '是否启用',
    value: 'isEnergy',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '',
    value: 'text',
    type: 'slot',
    className: 'form-col-start-1',
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];

export const FIELD_NEW_TYPE = [
  {
    label: '收费类别',
    value: 'categoryName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '编码',
    value: 'taxCode',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '备注',
    value: 'description',
    type: 'textarea',
    el: {
      type: 'textarea',
      rows: 4,
      clearable: true,
      maxlength: 200,
      showWordLimit: true,
    },
  },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
