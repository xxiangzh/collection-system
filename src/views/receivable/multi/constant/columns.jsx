import { formatTime } from '@/utils/util';

export const COLUMNS_TABLE = [
  {
    label: '期号',
    prop: 'issueNo',
    showOverflowTooltip: true,
  },
  {
    label: '开始日期',
    prop: 'startDate',
    showOverflowTooltip: true,
    render: (h, { row }) => <div>{formatTime(row.startDate, '{y}-{m}-{d}')}</div>,
  },
  {
    label: '结束日期',
    prop: 'endDate',
    showOverflowTooltip: true,
    render: (h, { row }) => <div>{formatTime(row.endDate, '{y}-{m}-{d}')}</div>,
  },
  {
    label: '应缴金额',
    prop: 'receivableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '调整值',
    prop: 'adjustAmount',
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penaltyAmount',
    showOverflowTooltip: true,
  },
  {
    label: '实际应缴',
    prop: 'adjustedReceivableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '实际交款日',
    prop: 'realPayDate',
    showOverflowTooltip: true,
  },
  {
    label: '实缴金额',
    prop: 'realPaidAmount',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_TABLE_AMOUNT = [
  {
    label: '期号',
    prop: 'issueNo',
    showOverflowTooltip: true,
  },
  {
    label: '开始日期',
    prop: 'startDate',
    showOverflowTooltip: true,
    render: (h, { row }) => <div>{formatTime(row.startDate, '{y}-{m}-{d}')}</div>,
  },
  {
    label: '结束日期',
    prop: 'endDate',
    showOverflowTooltip: true,
    render: (h, { row }) => <div>{formatTime(row.endDate, '{y}-{m}-{d}')}</div>,
  },
  {
    label: '应缴金额',
    prop: 'receivableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '调整值',
    prop: 'adjustAmount',
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penaltyAmount',
    showOverflowTooltip: true,
  },
  {
    label: '实际应缴',
    prop: 'adjustedReceivableAmount',
    showOverflowTooltip: true,
  },
];
