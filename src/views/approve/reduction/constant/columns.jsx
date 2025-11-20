import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '支付单号',
    minWidth: 180,
    prop: 'reduceSerialNo',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    minWidth: 120,
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    minWidth: 120,
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '业主名称',
    prop: 'ownerName',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '欠费合计金额',
    prop: 'feeTotalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '待预收金额',
    prop: 'advanceAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '基本费欠费金额',
    prop: 'feeBaseAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '违约金欠费金额',
    prop: 'feePenalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '减免合计金额',
    prop: 'reduceTotalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span class={Number(row.reduceTotalAmount) !== 0 ? 'waringColor' : ''}>{row.reduceTotalAmount}</span>,
  },
  {
    label: '本金减免金额',
    prop: 'reduceBaseAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '本金减免比例',
    prop: 'reduceBaseRatio',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{`${(row.reduceBaseRatio * 100).toFixed(2)}%`}</span>,
  },
  {
    label: '违约金减免金额',
    prop: 'reducePenalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '违约金减免比例',
    prop: 'reducePenalRatio',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{`${(row.reducePenalRatio * 100).toFixed(2)}%`}</span>,
  },
  {
    label: '申请说明',
    prop: 'applyRemark',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.applyRemark || '-'}</span>,
  },
  {
    label: '申请时间',
    minWidth: 160,
    prop: 'createTime',
    showOverflowTooltip: true,
  },
  {
    label: '申请人',
    prop: 'createBy',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: '是否欠费',
    prop: 'arrearsFlag',
    minWidth: 80,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.arrearsFlag ? '是' : '否'}</span>,
  },
  {
    label: '更新时间',
    minWidth: 160,
    prop: 'updateTime',
    showOverflowTooltip: true,
  },
  {
    label: '审批状态',
    prop: 'approvalStatusText',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      switch (row.approvalStatus) {
        case 'CANCELED':
          row.statusText = '';
          break;
        case 'PASS':
          row.statusText = 'success';
          break;
        case 'REJECTED':
          row.statusText = 'error';
          break;
        default:
          row.statusText = 'warning';
          break;
      }
      return <ElmBadge status={row.statusText} text={row.approvalStatusText} />;
    },
  },
];
