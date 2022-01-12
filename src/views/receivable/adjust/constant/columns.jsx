import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '应收明细单号',
    prop: 'receivableNo',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '应收调整单号',
    prop: 'no',
    width: 200,
    showOverflowTooltip: true,
  },
  {
    label: '物业收费项目',
    prop: 'projectName',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableDate',
    showOverflowTooltip: true,
    width: 140,
    render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '楼栋单元房间号',
    prop: 'buildFloorRoom',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '业主名称',
    prop: 'ownerName',
    showOverflowTooltip: true,
    width: 170,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '应收金额',
    prop: 'receivableAmount',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '调整金额',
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
  {
    label: '调整说明',
    prop: 'description',
    showOverflowTooltip: true,
    width: 140,
  },
];
