import { useProject } from '@/hooks/event/useProject';
import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    fixed: 'left',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.projectName ?? useProject().projectName}</span>,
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
  {
    label: '发票号',
    prop: 'invoiceNo',
    showOverflowTooltip: true,
  },
  {
    label: '开票类型',
    prop: 'invoiceTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '开票金额',
    prop: 'invoiceAmount',
    showOverflowTooltip: true,
  },
  {
    label: '开票日期',
    prop: 'issueDate',
    showOverflowTooltip: true,
  },
  {
    label: '开票人',
    prop: 'issueUser',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_DETAIL = [
  {
    label: '收费月份',
    prop: 'receivableMonth',
    minWidth: 140,
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '基本费',
    prop: 'amount',
    minWidth: 140,
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penal',
    minWidth: 130,
    showOverflowTooltip: true,
  },
  {
    label: '应收小计',
    prop: 'totalAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
