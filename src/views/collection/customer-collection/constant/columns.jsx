import ElmBadge from '@/components/Elm-badge/index.vue';
const year = new Date().getFullYear();
export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    width: 140,
    showOverflowTooltip: true,
    fixed: 'left'
  },
  {
    label: '计费对象',
    prop: 'chargeObjectName',
    width: 140,
    showOverflowTooltip: true,
    fixed: 'left'
  },
  {
    label: '客户名称',
    prop: 'customerName',
    width: 120,
    showOverflowTooltip: true,
    fixed: 'left'
  },
  {
    label: '手机号',
    prop: 'customerMobile',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '基本费欠费金额',
    prop: 'receivableTotalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '违约金金额',
    prop: 'penalTotalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '总欠费金额',
    prop: 'debtTotalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  // {
  //   label: '减免金额',
  //   prop: 'reduceTotalAmount',
  //   showOverflowTooltip: true,
  // },
  {
    label: '收费金额',
    prop: 'chargeTotalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '诉讼状态',
    render: (h, { row }) => {
      return <ElmBadge status={row.isLawing === '已诉讼' ? 'success' : ''} text={row.isLawing} />;
    },
  },
  {
    label: '欠费原因',
    prop: 'overdueReasonText',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '欠费说明',
    prop: 'overdueDesc',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: `${year-1}年欠费`,
    prop: 'n1',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: `${year-2}年欠费`,
    prop: 'n2',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: `${year-3}年欠费`,
    prop: 'n3',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: `${year-4}年欠费`,
    prop: 'n4',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: `${year-5}年欠费`,
    prop: 'n5',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: `${year-5}年以前欠费`,
    prop: 'nother',
    minWidth: 130,
    showOverflowTooltip: true,
  },
  // {
  //   label: `催收策略名称`,
  //   prop: 'collectionRuleName',
  //   minWidth: 120,
  //   showOverflowTooltip: true,
  // },
];

export const COLUMNS_DETAILS = [
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '费用金额',
    prop: 'balance',
    showOverflowTooltip: true,
  },
  {
    label: '违约金金额',
    prop: 'penalBalance',
    showOverflowTooltip: true,
  }
];

export const COLUMNS_LOGS = [ 
  // {
  //   label: '催收策略',
  //   prop: 'cltRuleName',
  //   showOverflowTooltip: true,
  // },
  {
    label: '行为(派发)时间',
    prop: 'dispatchTime',
    width: 180,
  }, 
  {
    label: '催收行为',
    prop: 'collectionActionName',
    showOverflowTooltip: true,
  },
  {
    label: '行为详情',
    render: (h, { row }) => {
      return <span>{row.remark || '-'}</span>;
    },
    showOverflowTooltip: true,
  },
  {
    label: '行为结果',
    render: (h, { row }) => {
      return <span>{row.resultText || '-'}</span>;
    },
    showOverflowTooltip: true,
  },
  {
    label: '完成时间',
    width: 180,
    render: (h, { row }) => {
      return <span>{row.executeTime || '-'}</span>;
    },
  },
  {
    label: '执行人',
    render: (h, { row }) => {
      return <span>{row.realExecuteEmployeeName || '-'}</span>;
    },
    showOverflowTooltip: true,
  },
];
