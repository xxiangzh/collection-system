import { ISENABLEDLIST } from '@/enums/commonEnum';
import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '支付机构',
    prop: 'payChannelText',
  },
  {
    label: '账户名称',
    prop: 'accountName',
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
  },
  {
    label: '账户号',
    prop: 'accountNo',
  },
  {
    label: 'APPID',
    prop: 'userName',
  },
  {
    label: '密钥',
    prop: 'password',
    // eslint-disable-next-line no-unused-vars
    render: (h, { row }) => <span>{['PAY_PING_PLUS_PLUS', 'PAY_COMM_UNION'].includes(row.payChannel) ? '******' : ''}</span>,
  },
  {
    label: '商户编号',
    prop: 'merchantNo',
  },
  {
    label: '创建人',
    prop: 'createBy',
  },
  {
    label: '创建时间',
    prop: 'createTime',
    minWidth: 140,
  },
  {
    label: '最后修改人',
    prop: 'updateBy',
  },
  {
    label: '最后修改时间',
    prop: 'updateTime',
  },
  {
    label: '状态',
    prop: 'isEnabled',
    render: (h, { row }) => <ElmBadge status={row.isEnabled ? 'success' : 'error'} text={ISENABLEDLIST[row.isEnabled]?.label} />,
  },
];
