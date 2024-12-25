import Big from 'big.js';

export const COLUMNS = [
  {
    label: '分账流水号',
    prop: 'sharingSerialNo',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '收费类型',
    prop: 'chargeBusinessTypeText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '商户编号',
    prop: 'sharingNo',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '商户名称',
    prop: 'sharingName',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '分账规则编号',
    minWidth: '110px',
    prop: 'sharingRuleNo',
    showOverflowTooltip: true,
  },
  {
    label: '分账方式',
    minWidth: '100px',
    prop: 'sharingWayText',
    showOverflowTooltip: true,
  },
  {
    label: '分账金额',
    minWidth: '100px',
    prop: 'sharingAmount',
    showOverflowTooltip: true,
  },
  {
    label: '分账比例',
    minWidth: '100px',
    prop: 'sharingRatio',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return (
        <span>
          {Big(row.sharingRatio || 0)
            .times(100)
            .toNumber()}
          %
        </span>
      );
    },
  },
  {
    label: '分账总额',
    minWidth: '100px',
    prop: 'totalSharingAmount',
    showOverflowTooltip: true,
  },
  {
    label: '支付金额',
    minWidth: '100px',
    prop: 'payAmount',
    showOverflowTooltip: true,
  },
  {
    label: '是否结算',
    minWidth: '80px',
    prop: 'isSettleText',
    showOverflowTooltip: true,
  },
  {
    label: '交易流水号',
    minWidth: '100px',
    prop: 'externalTradeNo',
    showOverflowTooltip: true,
  },
  {
    label: '支付订单号',
    minWidth: '100px',
    prop: 'serialNo',
    showOverflowTooltip: true,
  },
  {
    label: '支付机构',
    minWidth: '100px',
    prop: 'payChannelText',
    showOverflowTooltip: true,
  },
  {
    label: '退款金额',
    minWidth: '100px',
    prop: 'refundAmount',
    showOverflowTooltip: true,
  },
  {
    label: '支付时间',
    minWidth: '100px',
    prop: 'payTime',
    showOverflowTooltip: true,
  },
  {
    label: '分账时间',
    minWidth: '100px',
    prop: 'sharingTime',
    showOverflowTooltip: true,
  },
];
