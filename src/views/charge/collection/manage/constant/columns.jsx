import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '收费对象',
    prop: 'objectName',
    showOverflowTooltip: true,
  },
  {
    label: '托收月份',
    prop: 'collectionMonth',
    showOverflowTooltip: true,
  },
  {
    label: '托收状态',
    prop: 'collectionStatusText',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      switch (row.collectionStatus) {
        case 'NO_COLLECT':
          row.collectionStatusText = '';
          break;
        case 'COLLECTING':
          row.collectionStatusText = 'warning';
          break;
        case 'SUCCESS':
          row.collectionStatusText = 'success';
          break;
        case 'FAILED':
          row.collectionStatusText = 'error';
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
  },
  {
    label: '银行卡号',
    prop: 'bankAccount',
    showOverflowTooltip: true,
  },
  {
    label: '开户银行',
    prop: 'bankName',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productNames',
    showOverflowTooltip: true,
  },
  {
    label: '托收金额',
    prop: 'collectionAmount',
    showOverflowTooltip: true,
  },
  {
    label: '报盘时间',
    prop: 'offerTime',
    showOverflowTooltip: true,
  },
  {
    label: '回盘时间',
    prop: 'counterofferTime',
    showOverflowTooltip: true,
  },
  {
    label: '失败原因',
    prop: 'counterofferStatusText',
    showOverflowTooltip: true,
  },
];
