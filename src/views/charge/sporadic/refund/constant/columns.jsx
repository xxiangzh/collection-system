import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '单据类型',
    prop: 'projectName',
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元房间号',
    prop: 'buildFloorRoom',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    prop: 'receivableId',
    showOverflowTooltip: true,
  },
  {
    label: '月结月份',
    prop: 'receivableDate',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '退款单号',
    prop: 'receivableId',
    showOverflowTooltip: true,
  },
  {
    label: '退款金额',
    prop: 'ownerName',
    showOverflowTooltip: true,
  },
  {
    label: '退款时间',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '收据号',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '退款人',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '收款单号',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '退款状态',
    prop: 'penalDayNumber',
    showOverflowTooltip: true,
  },
  {
    label: '退款备注',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
];
