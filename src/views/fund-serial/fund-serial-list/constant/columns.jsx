// import { OR } from '@/enums/commonEnum';
import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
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
    prop: 'tranAmount',
    showOverflowTooltip: true,
  },
  {
    label: '交易类型',
    minWidth: 100,
    prop: 'fundTranTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '账户余额',
    minWidth: 100,
    prop: 'balance',
    showOverflowTooltip: true,
  },
  {
    label: '已平账金额',
    minWidth: 100,
    prop: 'allocAmount',
    showOverflowTooltip: true,
  },
  {
    label: '未平账金额',
    minWidth: 100,
    prop: 'notAllocAmount',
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
    label: '平账方式',
    minWidth: 80,
    prop: 'allocWayText',
    showOverflowTooltip: true,
  },
  {
    label: '已平账组织',
    minWidth: 120,
    prop: 'allocProjectNames',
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
      <ElmBadge status={{ NOT: 'warning', PART: 'primary', ALL: 'success' }[row.allocState]} text={row.allocStateText} />
    ),
  },
  {
    label: '数据来源',
    minWidth: 100,
    prop: 'dataSourceText',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_BATCH_ALLOC = [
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
    prop: 'tranAmount',
    showOverflowTooltip: true,
  },
  {
    label: '交易类型',
    minWidth: 100,
    prop: 'fundTranTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '账户余额',
    minWidth: 100,
    prop: 'balance',
    showOverflowTooltip: true,
  },
  {
    label: '已平账金额',
    minWidth: 100,
    prop: 'allocAmount',
    showOverflowTooltip: true,
  },
  {
    label: '未平账金额',
    minWidth: 100,
    prop: 'notAllocAmount',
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
];

export const COLUMNS_DETAIL = [
  {
    label: '流水号',
    minWidth: 200,
    prop: 'allocNo',
    showOverflowTooltip: true,
  },
  {
    label: '组织机构',
    minWidth: 100,
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '平账金额',
    minWidth: 100,
    prop: 'tranAmount',
    showOverflowTooltip: true,
  },
  {
    label: '手续费/抹零',
    minWidth: 100,
    prop: 'orderFee',
    showOverflowTooltip: true,
  },
  {
    label: '订单金额',
    minWidth: 100,
    prop: 'orderAmount',
    showOverflowTooltip: true,
  },
  {
    label: '费用类别',
    minWidth: 120,
    prop: 'subjname',
    showOverflowTooltip: true,
  },
  {
    label: '平账人',
    minWidth: 100,
    prop: 'allocBy',
    showOverflowTooltip: true,
  },
  {
    label: '平账时间',
    minWidth: 150,
    prop: 'allocTime',
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    minWidth: 100,
    showOverflowTooltip: true,
    render: (h, { row }) => (
      <ElmBadge status={{ 0: 'success' }[row.isCancel] || 'warning'} text={{ 0: '已平账' }[row.isCancel] || '取消平账'} />
    ),
  },
  {
    label: '备注',
    minWidth: 100,
    prop: 'remark',
    showOverflowTooltip: true,
  },
  {
    label: '取消平账人',
    minWidth: 100,
    prop: 'cancelAllocBy',
    showOverflowTooltip: true,
  },
  {
    label: '取消平账时间',
    minWidth: 150,
    prop: 'cancelAllocTime',
    showOverflowTooltip: true,
  },
];
