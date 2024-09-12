import { formatTime } from '@/utils/util.js';
import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '应收调整编码',
    prop: 'receivableAdjustNo',
    minWidth: 150,
    fixed: 'left',
  },
  {
    label: '物业项目',
    prop: 'projectName',
    fixed: 'left',
  },
  {
    label: '计费对象',
    fixed: 'left',
    prop: 'chargeObjectName',
  },
  {
    label: '门牌号',
    prop: 'streetNo',
  },
  {
    label: '客户名称',
    prop: 'customerName',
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
    render: (h, { row }) => <span>{row.ownerName || ''}</span>,
  },
  {
    label: '业主状态',
    render: (h, { row }) => <span>{customerStatusList[row.ownerStatus]?.label || ''}</span>,
  },
  {
    label: '收费项',
    prop: 'productName',
  },
  {
    label: '原计费月份',
    render: (h, { row }) => <span>{formatTime(row.originalFeeMonth, '{y}-{m}')}</span>,
  },
  {
    label: '现计费月份',
    render: (h, { row }) => <span>{formatTime(row.feeMonth, '{y}-{m}')}</span>,
  },
  {
    label: '应收月份',
    render: (h, { row }) => <span>{formatTime(row.receivableMonth, '{y}-{m}')}</span>,
  },
  {
    label: '调整前金额',
    prop: 'receivableAmountBefore',
  },
  {
    label: '调整金额',
    prop: 'adjustAmount',
  },
  {
    label: '调整后金额',
    prop: 'receivableAmountAfter',
  },
  {
    label: '调整原因',
    prop: 'description',
  },
  {
    label: '调整时间',
    prop: 'adjustDate',
    render: (h, { row }) => <span>{formatTime(row.adjustDate, '{y}-{m}-{d}')}</span>,
  },
  {
    label: '操作人',
    prop: 'adjuster',
  },
];
