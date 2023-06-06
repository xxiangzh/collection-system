import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  // {
  //   label: '客户状态',
  //   showOverflowTooltip: true,
  //   render: (h, { row }) => <span>{customerStatusList[row.customerStatus]?.label || '-'}</span>,
  // },
  {
    label: '业主名称',
    prop: 'ownerName',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.ownerName || '-'}</span>,
  },
  {
    label: '业主状态',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{customerStatusList[row.ownerStatus]?.label || '-'}</span>,
  },
  // {
  //   label: '账户类型',
  //   prop: 'accountNames',
  //   showOverflowTooltip: true,
  // },
  {
    label: '抵扣金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '抵扣流水号',
    minWidth: '120px',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.no || '-'}</span>,
  },
  {
    label: '收费项',
    prop: 'productNames',
    showOverflowTooltip: true,
  },
  {
    label: '抵扣时间',
    prop: 'chargeTime',
    showOverflowTooltip: true,
  },
  {
    label: '月结月份',
    prop: 'closeMonth',
    showOverflowTooltip: true,
  },
  // {
  //   label: '应收月份',
  //   prop: 'receivableMonth',
  //   showOverflowTooltip: true,
  // },
];
