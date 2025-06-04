// import { OR } from '@/enums/commonEnum';
import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    type: 'selection',
    width: '40px',
    // reserveSelection: true,
    // selectable: (row) => row.state === 0 || row.state === 3,
  },
  {
    label: '银行交易流水号',
    prop: 'bankTranNo',
    minWidth: 200,
    showOverflowTooltip: true,
  },
  {
    label: '收款方户名',
    minWidth: 150,
    prop: 'accountName',
    showOverflowTooltip: true,
  },
  {
    label: '收款银行',
    minWidth: 80,
    prop: 'bankName',
    showOverflowTooltip: true,
  },
  {
    label: '收款方账号',
    minWidth: 180,
    prop: 'accountNo',
    showOverflowTooltip: true,
  },
  {
    label: '付款方户名',
    minWidth: 150,
    prop: 'oppAccountName',
    showOverflowTooltip: true,
  },
  {
    label: '付款方账号',
    minWidth: 180,
    prop: 'oppAccountNo',
    showOverflowTooltip: true,
  },
  {
    label: '交易时间',
    minWidth: 150,
    prop: 'tranTime',
    showOverflowTooltip: true,
  },
  {
    label: '交易金额',
    minWidth: 100,
    prop: 'tranAmount',
    showOverflowTooltip: true,
  },
  {
    label: '已认领金额',
    minWidth: 100,
    prop: 'claimAmount',
    showOverflowTooltip: true,
  },
  {
    label: '未认领金额',
    minWidth: 100,
    prop: 'notClaimAmount',
    showOverflowTooltip: true,
  },
  {
    label: '摘要',
    minWidth: 80,
    prop: 'smy',
    showOverflowTooltip: true,
  },
  {
    label: '附言',
    minWidth: 80,
    prop: 'lvmsg',
    showOverflowTooltip: true,
  },
  {
    label: '认领方式',
    minWidth: 80,
    prop: 'claimWayText',
    showOverflowTooltip: true,
  },
  {
    label: '已认领项目',
    minWidth: 120,
    prop: 'claimProjectNames',
    showOverflowTooltip: true,
  },

  {
    label: '类型',
    minWidth: 80,
    prop: 'serialTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '币种',
    minWidth: 80,
    prop: 'currencyText',
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    minWidth: 100,
    showOverflowTooltip: true,
    render: (h, { row }) => (
      <ElmBadge status={{ NOT: 'warning', PART: 'primary', ALL: 'success' }[row.claimState]} text={row.claimStateText} />
    ),
  },
];

export const COLUMNS_PAYMENT_CLAIM = [
  {
    type: 'selection',
    width: '40px',
    // reserveSelection: true,
    // selectable: (row) => row.state === 0 || row.state === 3,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '支付单号',
    minWidth: 80,
    prop: 'accountName',
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    minWidth: 80,
    prop: 'bankName',
    showOverflowTooltip: true,
  },
  {
    label: '车牌号',
    minWidth: 80,
    prop: 'accountNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    minWidth: 80,
    prop: 'oppAccountName',
    showOverflowTooltip: true,
  },
  {
    label: '实收金额',
    minWidth: 80,
    prop: 'oppAccountNo',
    showOverflowTooltip: true,
  },
  {
    label: '手续费',
    minWidth: 80,
    prop: 'tranTime',
    showOverflowTooltip: true,
  },
  {
    label: '付款方式',
    minWidth: 80,
    prop: 'tranAmount',
    showOverflowTooltip: true,
  },
  {
    label: '支付机构',
    minWidth: 80,
    prop: 'claimAmount',
    showOverflowTooltip: true,
  },
  {
    label: '缴费入口',
    minWidth: 80,
    prop: 'notClaimAmount',
    showOverflowTooltip: true,
  },
  {
    label: '收款时间',
    minWidth: 150,
    prop: 'smy',
    showOverflowTooltip: true,
  },
  {
    label: '认领金额',
    minWidth: 80,
    prop: 'lvmsg',
    showOverflowTooltip: true,
  },
];
