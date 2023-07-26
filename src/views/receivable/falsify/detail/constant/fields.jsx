/*
 * @Author: your name
 * @Date: 2022-01-15 15:52:41
 * @LastEditTime: 2022-12-02 18:01:40
 * @LastEditors: caihuijie
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\receivable\falsify\detail\constant\fields.jsx
 */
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
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '应收月份',
    value: 'receivableMonth',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '收费项',
    value: 'productName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '基本费',
    value: 'amount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '违约金额',
    value: 'penalAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整金额',
    value: 'deductionAmount',
    type: 'inputNumber',
    required: true,
    el: {
      controls: false,
      precision: 2,
      placeholder: '请输入调整金额',
    },
  },
  {
    label: '调整原因',
    value: 'adjustReason',
    type: 'textarea',
    required: true,
    el: {
      placeholder: '请输入调整原因',
      maxlength: 100,
      type: 'textarea',
      resize: 'none',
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
