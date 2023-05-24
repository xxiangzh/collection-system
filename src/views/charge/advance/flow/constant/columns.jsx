import ElmBadge from '@/components/Elm-badge/index.vue';
import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  // {
  //   type: 'selection',
  //   width: 60,
  //   selectable: (row) => (row.checkStatus === 'NOAPPROVE' ? true : false),
  // },
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
    fixed: 'left',
    minWidth: '120px',
  },
  {
    label: '预收类型',
    prop: 'advanceTypeText',
    showOverflowTooltip: true,
    minWidth: '120px',
  },
  {
    label: '计费对象',
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
    minWidth: '120px',
  },
  {
    label: '楼栋单元',
    prop: 'buildingName',
    showOverflowTooltip: true,
    minWidth: '120px',
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
    minWidth: '120px',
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
  {
    label: '预收金额',
    prop: 'amount',
    showOverflowTooltip: true,
    minWidth: '120px',
  },
  {
    label: '缴费入口',
    minWidth: '120px',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.chargeChannelText || '-'}</span>,
  },
  {
    label: '支付机构',
    minWidth: '120px',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.payChannelText || '-'}</span>,
  },
  {
    label: '付款方式',
    minWidth: '120px',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.payWayText || '-'}</span>,
  },
  {
    label: '预收流水号',
    minWidth: '120px',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.no || '-'}</span>,
  },
  {
    label: '预收对方单号',
    minWidth: '120px',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.sourceSerialNo || '-'}</span>,
  },
  {
    label: '收款时间',
    prop: 'chargeTime',
    width: 160,
    showOverflowTooltip: true,
  },
  {
    label: '审核状态',
    prop: 'checkStatusText',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      switch (row.checkStatus) {
        case 'NOAPPROVE':
          row.collectionStatusText = '';
          break;
        case 'APPROVED':
          row.collectionStatusText = 'success';
          break;
        case 'REJECTED':
          row.collectionStatusText = 'error';
          break;
        default:
          break;
      }
      return <ElmBadge status={row.collectionStatusText} text={row.checkStatusText} />;
    },
  },
  {
    label: '月结月份',
    prop: 'closeMonth',
    showOverflowTooltip: true,
  },
  {
    label: '备注',
    prop: 'description',
    minWidth: 100,
    showOverflowTooltip: true,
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

export const COLUMNS_PRODUCT = [
  {
    prop: 'accountName',
    label: '收费项',
    minWidth: 150,
  },
  {
    label: '单价',
    prop: 'price',
    minWidth: 150,
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div>{ row.isGeneral || row.isEnergy  ? '-' : row[column.property] }</div>
  },
  {
    label: '预收月数',
    prop: 'month',
    minWidth: 150,
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div>{ row.isGeneral || row.isEnergy ? '-' : row[column.property] }</div>
  },
  {
    label: '预收小计',
    prop: 'amount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
