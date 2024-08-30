import ElmBadge from '@/components/Elm-badge/index.vue';
import dayjs from 'dayjs';
import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: '200px',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  // {
  //   label: '客户状态',
  //   minWidth: '100px',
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
    label: '计费对象',
    prop: 'chargeObjectName',
    minWidth: '200px',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元/车场',
    prop: 'buildingName',
    minWidth: '140px',
    showOverflowTooltip: true,
  },
  {
    label: '门牌号',
    prop: 'streetNo',
    showOverflowTooltip: true,
  },
  {
    label: '托收月份',
    prop: 'collectionMonth',
    minWidth: '150px',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{dayjs(row.collectionMonth).format('YYYY-MM') || '-'}</span>;
    },
  },
  {
    label: '托收状态',
    prop: 'collectionStatusText',
    showOverflowTooltip: true,
    minWidth: '150px',
    render: (h, { row }) => {
      switch (row.collectionStatus) {
        case 'NO_COLLECT':
          row.collectionStatusBadge = '';
          break;
        case 'COLLECTING':
          row.collectionStatusBadge = 'warning';
          break;
        case 'SUCCESS':
          row.collectionStatusBadge = 'success';
          break;
        case 'FAILED':
          row.collectionStatusBadge = 'error';
          break;
        default:
          break;
      }
      return <ElmBadge status={row.collectionStatusBadge} text={row.collectionStatusText} />;
    },
  },
  {
    label: '托收机构',
    prop: 'collectionOrgText',
    showOverflowTooltip: true,
    minWidth: '150px',
  },
  {
    label: '银行卡号',
    prop: 'bankAccount',
    minWidth: '180px',
    showOverflowTooltip: true,
  },
  {
    label: '开户银行',
    prop: 'bankName',
    showOverflowTooltip: true,
    minWidth: '150px',
  },
  {
    label: '收费项',
    prop: 'productNames',
    minWidth: '180px',
    showOverflowTooltip: true,
  },
  {
    label: '托收金额',
    prop: 'collectionAmount',
    showOverflowTooltip: true,
    minWidth: '100px',
  },
  {
    label: '报盘时间',
    prop: 'offerTime',
    showOverflowTooltip: true,
    minWidth: '180px',
    render: (h, { row }) => {
      return <span>{row.offerTime || '-'}</span>;
    },
  },
  {
    label: '回盘时间',
    prop: 'counterofferTime',
    showOverflowTooltip: true,
    minWidth: '180px',
    render: (h, { row }) => {
      return <span>{row.counterofferTime || '-'}</span>;
    },
  },
  {
    label: '失败原因',
    prop: 'failReason',
    showOverflowTooltip: true,
    minWidth: '180px',
    render: (h, { row }) => {
      return <span>{row.failReason || '-'}</span>;
    },
  },
];
