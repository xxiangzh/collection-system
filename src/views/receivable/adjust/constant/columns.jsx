import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  // {
  //   label: '应收明细单号',
  //   prop: 'receivableNo',
  //   minWidth: 140,
  //   showOverflowTooltip: true,
  // },
  // {
  //   label: '应收调整单号',
  //   prop: 'no',
  //   minWidth: 200,
  //   showOverflowTooltip: true,
  // },
  {
    label: '物业收费项目',
    prop: 'projectName',
    fixed: 'left',
    minWidth: 160,
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    fixed: 'left',
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '计费对象类型',
    prop: 'chargeObjectTypeText',
    showOverflowTooltip: true,
    minWidth: 170,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
    minWidth: 160,
  },
  {
    label: '应收月份',
    showOverflowTooltip: true,
    minWidth: 140,
    render: (h, { row }) => <span>{formatTime(row.receivableMonth, '{y}-{m}')}</span>,
  },
  {
    label: '调整前应收金额',
    prop: 'receivableAmountBefore',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '调整金额',
    prop: 'adjustAmount',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '调整后应收金额',
    prop: 'receivableAmountAfter',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '调整原因',
    prop: 'description',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '调整时间',
    prop: 'adjustDate',
    showOverflowTooltip: true,
    minWidth: 120,
    render: (h, { row }) => <span>{formatTime(row.adjustDate, '{y}-{m}-{d}')}</span>,
  },
  {
    label: '调整人',
    prop: 'adjuster',
    showOverflowTooltip: true,
    minWidth: 140,
  },
];
