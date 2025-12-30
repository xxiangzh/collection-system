let vm = null;
export const sendThis = (_this) => {
  vm = _this;
};

export const COLUMNS_PAYMENT_CLAIM_PAY = [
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
    label: '已认领金额',
    minWidth: 80,
    prop: 'claimedAmount',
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
    label: '可认领金额',
    minWidth: 80,
    prop: 'unclaimedAmount',
    showOverflowTooltip: true,
  },
  {
    label: '认领金额',
    minWidth: 120,
    prop: 'claimAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => (
      <el-input
        value={row.claimAmount}
        v-inputLimit={{ limit: 2, type: '+', min: 0, max: row.unclaimedAmount }}
        onInput={(val) => {
          vm.$set(row, 'claimAmount', val);
        }}
        onChange={() => vm.handleSelectionChange()}
      ></el-input>
    ),
  },
];

export const COLUMNS_PAYMENT_CLAIM_REFUND = [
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

export const COLUMNS_PAYMENT_CLAIM__BXFK = [
  {
    label: '核算主体',
    prop: 'accounting_dept_name',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '报销单号',
    minWidth: 120,
    prop: 'u_expense_sn',
    showOverflowTooltip: true,
  },
  {
    label: '付款单号',
    minWidth: 120,
    prop: 'sn',
    showOverflowTooltip: true,
  },
  {
    label: '收款方户名',
    prop: 'payee_name',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '收款账号',
    prop: 'payee_account',
    minWidth: 160,
    showOverflowTooltip: true,
  },
  {
    label: '付款金额',
    prop: 'payment_amount',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '单据类型',
    minWidth: 80,
    prop: 'expense_type_desc',
    showOverflowTooltip: true,
  },
  {
    label: '付款状态',
    minWidth: 80,
    prop: 'payment_status',
    showOverflowTooltip: true,
  },
  {
    label: '付款时间',
    minWidth: 80,
    prop: 'payment_time',
    showOverflowTooltip: true,
  },
  {
    label: '认领金额',
    minWidth: 80,
    prop: 'claimFee',
    showOverflowTooltip: true,
  },
];
