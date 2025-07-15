// import { OR } from '@/enums/commonEnum';
import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  // {
  //   type: 'selection',
  //   width: '40px',
  //   // reserveSelection: true,
  //   selectable: (row) => row.claimState === 'NOT',
  // },
  {
    label: '银行交易流水号',
    prop: 'bankTranNo',
    minWidth: 200,
    showOverflowTooltip: true,
  },
  {
    label: '本方账户名称',
    minWidth: 150,
    prop: 'accountName',
    showOverflowTooltip: true,
  },
  {
    label: '本方开户行',
    minWidth: 100,
    prop: 'bankName',
    showOverflowTooltip: true,
  },
  {
    label: '本方账号',
    minWidth: 180,
    prop: 'accountNo',
    showOverflowTooltip: true,
  },
  {
    label: '对方账户名称',
    minWidth: 150,
    prop: 'oppAccountName',
    showOverflowTooltip: true,
  },
  {
    label: '对方账号',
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
    prop: 'allocAmount',
    showOverflowTooltip: true,
  },
  {
    label: '手续费',
    minWidth: 100,
    prop: 'orderFee',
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
    label: '交易类型',
    minWidth: 100,
    prop: 'fundTranTypeText',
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
  // {
  //   label: '已认领项目',
  //   minWidth: 120,
  //   prop: 'claimProjectNames',
  //   showOverflowTooltip: true,
  // },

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

export const COLUMNS_PAYMENT_CLAIM_PAY = [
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
    minWidth: 120,
    prop: 'serialNo',
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    minWidth: 80,
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.chargeObjectType !== 'PARK' ? row.chargeObjectName : ''}</span>,
  },
  {
    label: '车牌号',
    minWidth: 80,
    prop: 'chargeObjectName1',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.chargeObjectType === 'PARK' ? row.chargeObjectName : ''}</span>,
  },
  {
    label: '客户名称',
    minWidth: 80,
    prop: 'userName',
    showOverflowTooltip: true,
  },
  {
    label: '实收金额',
    minWidth: 80,
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '手续费',
    minWidth: 80,
    prop: 'fee',
    showOverflowTooltip: true,
  },
  {
    label: '付款方式',
    minWidth: 80,
    prop: 'payWayText',
    showOverflowTooltip: true,
  },
  {
    label: '支付机构',
    minWidth: 80,
    prop: 'payChannelText',
    showOverflowTooltip: true,
  },
  {
    label: '缴费入口',
    minWidth: 80,
    prop: 'chargeChannelText',
    showOverflowTooltip: true,
  },
  {
    label: '收款时间',
    minWidth: 150,
    prop: 'payTime',
    showOverflowTooltip: true,
  },
  {
    label: '认领金额',
    minWidth: 80,
    prop: 'claimFee',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_PAYMENT_CLAIM_REFUND = [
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
    minWidth: 120,
    prop: 'serialNo',
    showOverflowTooltip: true,
  },
  {
    label: '退款单据号',
    minWidth: 120,
    prop: 'refundSerialNo',
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    minWidth: 80,
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.chargeObjectType !== 'PARK' ? row.chargeObjectName : ''}</span>,
  },
  {
    label: '车牌号',
    minWidth: 80,
    prop: 'chargeObjectName1',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.chargeObjectType === 'PARK' ? row.chargeObjectName : ''}</span>,
  },
  {
    label: '客户名称',
    minWidth: 80,
    prop: 'userName',
    showOverflowTooltip: true,
  },
  {
    label: '实收金额',
    minWidth: 80,
    prop: 'payAmount',
    showOverflowTooltip: true,
  },
  {
    label: '退款金额',
    minWidth: 80,
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '手续费',
    minWidth: 80,
    prop: 'fee',
    showOverflowTooltip: true,
  },
  {
    label: '退款方式',
    minWidth: 80,
    prop: 'refundWayText',
    showOverflowTooltip: true,
  },
  {
    label: '退款时间',
    minWidth: 150,
    prop: 'refundTime',
    showOverflowTooltip: true,
  },
  {
    label: '认领金额',
    minWidth: 80,
    prop: 'claimFee',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_DETAIL = [
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '交易类型',
    prop: 'reconTranTypeText',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '支付单号',
    minWidth: 120,
    prop: 'serialNo',
    showOverflowTooltip: true,
  },
  {
    label: '退款单据号',
    prop: 'refundSerialNo',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    minWidth: 80,
    prop: 'userName',
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    minWidth: 80,
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.chargeObjectType !== 'PARK' ? row.chargeObjectName : ''}</span>,
  },
  {
    label: '车牌号',
    minWidth: 80,
    prop: 'chargeObjectName1',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.chargeObjectType === 'PARK' ? row.chargeObjectName : ''}</span>,
  },
  {
    label: '付款/退款方式',
    minWidth: 80,
    prop: 'payWayText',
    showOverflowTooltip: true,
  },
  {
    label: '缴费入口',
    minWidth: 80,
    prop: 'chargeChannelText',
    showOverflowTooltip: true,
  },
  {
    label: '认领类型',
    minWidth: 80,
    prop: 'type',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{{ 1: '缴费', 2: '欠费', 3: '预收' }[row.type]}</span>,
  },
  {
    label: '收退款金额',
    minWidth: 100,
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '手续费',
    minWidth: 80,
    prop: 'fee',
    showOverflowTooltip: true,
  },
  {
    label: '认领金额',
    minWidth: 80,
    prop: 'claimFee',
    showOverflowTooltip: true,
  },
  {
    label: '认领人',
    minWidth: 80,
    prop: 'claimBy',
    showOverflowTooltip: true,
  },
  {
    label: '认领时间',
    minWidth: 150,
    prop: 'claimTime',
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    minWidth: 100,
    showOverflowTooltip: true,
    render: (h, { row }) => (
      <ElmBadge
        status={{ 0: 'success' }[row.serialClaimState] || 'warning'}
        text={{ 0: '已认领' }[row.serialClaimState] || '取消认领'}
      />
    ),
  },
  {
    label: '备注',
    minWidth: 120,
    prop: 'remark',
    showOverflowTooltip: true,
  },
  {
    label: '取消认领时间',
    minWidth: 150,
    prop: 'cancelClaimTime',
    showOverflowTooltip: true,
  },
  {
    label: '取消认领人',
    minWidth: 100,
    prop: 'cancelClaimBy',
    showOverflowTooltip: true,
  },
];
