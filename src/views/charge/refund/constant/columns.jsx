/*
 * @Author: your name
 * @Date: 2021-12-01 10:56:49
 * @LastEditTime: 2021-12-02 10:37:48
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\charge\refund\constant\columns.jsx
 */
// import { OR_NUM } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    type: 'selection',
    width: 60,
    reserveSelection: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '业务单据号',
    prop: 'shareRuleName',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '业务类型',
    render: (h, { row }) => <span>{row.shareRuleCode ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    render: (h, { row }) => <span>{row.shareRuleTypeText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '收费对象',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '手机号',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '实收金额',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '退款金额',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '付款方式',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '收款人员',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '退款状态',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '收款时间',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '月结月份',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '备份',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
];
