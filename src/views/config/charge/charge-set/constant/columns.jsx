import { ISENABLEDLIST } from '@/enums/commonEnum';
import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '支付机构',
    prop: 'payChannelText',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '账户名称',
    prop: 'accountName',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '收费类型',
    prop: 'chargeBusinessTypesText',
    minWidth: 200,
    showOverflowTooltip: true,
  },
  {
    label: '资金管理方式',
    prop: 'shareMoneyMethodText',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '账户号',
    prop: 'accountNo',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: 'APPID',
    prop: 'userName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '密钥',
    prop: 'password',
    minWidth: 120,
    showOverflowTooltip: true,
    // eslint-disable-next-line no-unused-vars
    render: (h, { row }) => <span>{['PAY_PING_PLUS_PLUS', 'PAY_COMM_UNION'].includes(row.payChannel) ? '******' : ''}</span>,
  },
  {
    label: '商户编号',
    prop: 'merchantNo',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '创建人',
    prop: 'createBy',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '创建时间',
    prop: 'createTime',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '最后修改人',
    prop: 'updateBy',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '最后修改时间',
    prop: 'updateTime',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    prop: 'isEnabled',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <ElmBadge status={row.isEnabled ? 'success' : 'error'} text={ISENABLEDLIST[row.isEnabled]?.label} />,
  },
];
