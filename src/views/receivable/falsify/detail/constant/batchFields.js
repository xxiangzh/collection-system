/*
 * @Author: your name
 * @Date: 2021-10-14 15:44:23
 * @LastEditTime: 2021-10-27 10:24:05
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\falsify\detail\constant\batchFields.js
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
    label: '楼栋单元',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '房间号',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const COLUMNS = [
  {
    label: '物业项目名称',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋房间号',
    prop: 'buildFloorRoom',
    showOverflowTooltip: true,
  },
  {
    label: '违约时段',
    prop: 'penalDate',
    showOverflowTooltip: true,
    width: 200,
  },
  {
    label: '违约天数',
    prop: 'penalDayNumber',
    showOverflowTooltip: true,
  },
  // {
  //   label: '违约金额',
  //   prop: 'productName',
  //   showOverflowTooltip: true,
  // },
  {
    label: '违约金额',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '调整金额',
    prop: 'deductionAmount',
    showOverflowTooltip: true,
  },
];
