import { ISENABLEDLIST } from '@/enums/commonEnum';
import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.projectName || '-'}</span>,
  },
  {
    label: '收费渠道',
    prop: 'chargeChannelText',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '支付机构',
    prop: 'payChannelText',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '收款账户',
    prop: 'accountNames',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '资金管理方式',
    prop: 'shareMoneyMethodText',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '创建人',
    prop: 'createBy',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '创建时间',
    prop: 'createTime',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '最后修改人',
    prop: 'updateBy',
    minWidth: 120,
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
