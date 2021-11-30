export const COLUMNS = [
  {
    type: 'selection',
    width: 60
  },
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '收费对象',
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '发生账户',
    prop: 'accountName',
    showOverflowTooltip: true,
  },
  {
    label: '发生金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '付款方式',
    prop: 'advanceTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '收款时间',
    prop: 'businessTime',
    showOverflowTooltip: true,
  },
  {
    label: '业务单据号',
    prop: 'businessNo',
    showOverflowTooltip: true,
  },
  {
    label: '审核状态',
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
    label: '月结月份',
    prop: '',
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
]
