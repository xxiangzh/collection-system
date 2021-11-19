/*
 * @Author: your name
 * @Date: 2021-10-15 10:16:12
 * @LastEditTime: 2021-11-12 09:16:00
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\constant\columns.jsx
 */
export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '自动生成应收日期',
    prop: 'receivableDate',
    showOverflowTooltip: true,
  },
  {
    label: '分摊方案',
    prop: 'shareRuleName',
    showOverflowTooltip: true,
  },
  {
    label: '分摊方式',
    prop: 'typeText',
    showOverflowTooltip: true,
  },
];
