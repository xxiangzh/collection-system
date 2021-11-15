import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '单据类型',
    prop: 'receivableNo',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'no',
    width: 200,
    showOverflowTooltip: true,
  },
  {
    label: '收据号',
    prop: 'projectName',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '开票状态',
    prop: 'receivableDate',
    showOverflowTooltip: true,
    width: 140,
    render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '发票号码',
    prop: 'buildFloorRoom',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '发票代码',
    prop: 'ownerName',
    showOverflowTooltip: true,
    width: 170,
  },
  {
    label: '收款人',
    prop: 'productName',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '收款渠道',
    prop: 'receivableAmount',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '资金管理方式',
    prop: 'amount',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '调整月份',
    prop: 'adjustDate',
    showOverflowTooltip: true,
    width: 140,
    render: (h, { row }) => <span>{formatTime(row.adjustDate, '{y}-{m}')}</span>,
  },
  {
    label: '调整类型',
    prop: 'adjustTypeText',
    showOverflowTooltip: true,
    width: 140,
  },
];
