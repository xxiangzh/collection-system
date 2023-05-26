import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '明细编码',
    prop: 'adjustCode',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元',
    prop: 'buildingName',
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  // {
  //   label: '客户状态',
  //   width: 120,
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
  {
    label: '应收月份',
    prop: 'adjustMonth',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '违约金额',
    prop: 'penalAmount',
    showOverflowTooltip: true,
  },
  {
    label: '调整金额',
    prop: 'adjustAmount',
    showOverflowTooltip: true,
  },
  {
    label: '调整原因',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.adjustReason || '-'}</span>,
  },
  {
    label: '调整时间',
    prop: 'adjustTime',
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'createBy',
    showOverflowTooltip: true,
  },
];
