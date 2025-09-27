import { OR } from '@/enums/commonEnum';
import { WITHDRAW_STATUS, REVOKE_STATUS, VOID_TYPE } from './index';

export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
  },
  {
    label: '分润业务',
    prop: 'bizTypeText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '分润单据编码',
    prop: 'clearCode',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '分润方案名称',
    prop: 'clearName',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元',
    minWidth: '80px',
    render: (h, { row }) => <span>{row.buildingName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '房屋',
    minWidth: '80px',
    render: (h, { row }) => <span>{row.roomNo ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '门牌号',
    minWidth: '80px',
    prop: 'streetNo',
    showOverflowTooltip: true,
  },
  {
    label: '分润对象',
    minWidth: '80px',
    prop: 'rewardTypeName',
    showOverflowTooltip: true,
  },
  {
    label: '员工',
    minWidth: '110px',
    prop: 'staffName',
    showOverflowTooltip: true,
  },
  {
    label: '收款单号',
    minWidth: '110px',
    prop: 'receiptNo',
    showOverflowTooltip: true,
  },
  {
    label: '收款金额',
    minWidth: '80px',
    prop: 'receiveAmount',
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    minWidth: '100px',
    prop: 'billName',
    showOverflowTooltip: true,
  },
  {
    label: '奖励类别',
    minWidth: '100px',
    prop: 'rewardName',
    showOverflowTooltip: true,
  },
  {
    label: '回款累计金额',
    minWidth: '120px',
    prop: 'accumulatedAmount',
    showOverflowTooltip: true,
  },
  {
    label: '分润基数',
    minWidth: '80px',
    prop: 'rewardBaseAmount',
    showOverflowTooltip: true,
  },
  {
    label: '计提点',
    minWidth: '90px',
    prop: 'rewardRate',
    showOverflowTooltip: true,
  },
  {
    label: '分润比例',
    minWidth: '80px',
    prop: 'shareRate',
    showOverflowTooltip: true,
  },
  {
    label: '分润金额',
    minWidth: '80px',
    prop: 'clearDebtsAmount',
    showOverflowTooltip: true,
  },
  {
    label: '是否时任负责人',
    minWidth: '120px',
    render: (h, { row }) => <span>{OR[row.isTimeLeader]?.label ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '计费月份',
    minWidth: '80px',
    prop: 'feeMonth',
    showOverflowTooltip: true,
  },
  {
    label: '划拨/操作时间',
    minWidth: '130px',
    prop: 'transferTime',
    showOverflowTooltip: true,
  },
  {
    label: '划拨方式',
    minWidth: '80px',
    prop: 'transferTypeName',
    showOverflowTooltip: true,
  },
  {
    label: '作废状态',
    minWidth: '80px',
    render: (h, { row }) => <span>{REVOKE_STATUS[row.isRevoke]?.label ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '提现状态',
    minWidth: '80px',
    render: (h, { row }) => <span>{WITHDRAW_STATUS[row.withdrawStatus]?.label ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '付款时间',
    minWidth: '130px',
    prop: 'paidTime',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.clearSceneType === 'CostDeduct' ? '' : row.paidTime}</span>,
  },
  {
    label: '收款时间',
    minWidth: '130px',
    prop: 'orderCreateTime',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.clearSceneType === 'CostDeduct' ? '' : row.orderCreateTime}</span>,
  },
  {
    label: '提现时间',
    minWidth: '130px',
    prop: 'applyForWithdrawTime',
    showOverflowTooltip: true,
  },
  {
    label: '欠款回收比例',
    minWidth: '120px',
    prop: 'debtRecoveryRate',
    showOverflowTooltip: true,
  },
  {
    label: '欠款总额',
    minWidth: '160px',
    prop: 'payableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '最低收款',
    minWidth: '100px',
    prop: 'minAmount',
    showOverflowTooltip: true,
  },
  {
    label: '场景类型',
    minWidth: '100px',
    prop: 'clearSceneTypeText',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_LOG = [
  {
    label: '操作摘要',
    prop: 'voidType',
    minWidth: 150,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{VOID_TYPE[row.voidType]?.label ?? '-'}</span>,
  },
  {
    label: '操作人',
    prop: 'createBy',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
