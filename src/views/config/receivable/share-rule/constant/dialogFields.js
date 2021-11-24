/*
 * @Author: your name
 * @Date: 2021-11-23 11:32:44
 * @LastEditTime: 2021-11-23 16:05:09
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\config\receivable\share-rule\constant\dialogFields.js
 */
export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    // list: 'projectList',
    // defaultProps: {
    //   label: 'label',
    //   value: 'value',
    // },
    // required: true,
    el: {
      // clearable: true,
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
  // {
  //   label: '分摊方案编码',
  //   value: 'shareRuleCode	',
  //   type: 'input',
  //   required: true,
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '分摊方式',
    value: 'shareRuleType',
    type: 'select',
    list: 'shareTypeList',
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
    label: '状态',
    value: 'isEnable',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
