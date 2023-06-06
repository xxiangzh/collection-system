import { formatTime } from '@/utils/util.js';
import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '应收调整编码',
    prop: 'receivableAdjustNo',
    width: 150,
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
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
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  // {
  //   label: '客户状态',
  //   minWidth: '120',
  //   showOverflowTooltip: true,
  //   render: (h, { row }) => <span>{customerStatusList[row.customerStatus]?.label || '-'}</span>,
  // },
  {
    label: '业主名称',
    prop: 'ownerName',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.ownerName || ''}</span>,
  },
  {
    label: '业主状态',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{customerStatusList[row.ownerStatus]?.label || ''}</span>,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
    minWidth: 160,
  },
  {
    label: '原计费月份',
    showOverflowTooltip: true,
    minWidth: 120,
    render: (h, { row }) => <span>{formatTime(row.originalFeeMonth, '{y}-{m}')}</span>,
  },
  {
    label: '现计费月份',
    showOverflowTooltip: true,
    minWidth: 120,
    render: (h, { row }) => <span>{formatTime(row.feeMonth, '{y}-{m}')}</span>,
  },
  {
    label: '月结月份',
    showOverflowTooltip: true,
    minWidth: 120,
    render: (h, { row }) => <span>{formatTime(row.closeMonth, '{y}-{m}')}</span>,
  },
  {
    label: '应收月份',
    showOverflowTooltip: true,
    minWidth: 120,
    render: (h, { row }) => <span>{formatTime(row.receivableMonth, '{y}-{m}')}</span>,
  },
  {
    label: '调整前金额',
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
    label: '调整后金额',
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
    label: '操作人',
    prop: 'adjuster',
    showOverflowTooltip: true,
    minWidth: 140,
  },
];
