import ElmBadge from '@/components/Elm-badge/index.vue';
import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    minWidth: 100,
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
    label: '计费对象',
    prop: 'chargeObjectName',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productNames',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '托收机构',
    prop: 'collectionOrgText',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '签约协议号',
    prop: 'signCode',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '银行卡号',
    prop: 'bankAccount',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '开户银行',
    prop: 'bankName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '签约日期',
    prop: 'signTime',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '解约日期',
    prop: 'cancelTime',
    minWidth: 180,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.cancelTime || '-'}</span>,
  },
  {
    label: '签约状态',
    prop: 'contractStatusText',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <ElmBadge status={row.contractStatus === 'SIGNED' ? 'success' : ''} text={row.contractStatusText} />,
  },
];

export const COLUMNS_LOG = [
  {
    type: 'index',
    label: '序号',
    width: 80,
  },
  {
    label: '操作摘要',
    prop: 'operation',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '具体内容',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'operator',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
