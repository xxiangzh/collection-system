import { ISENABLEDLIST } from '@/enums/commonEnum';
import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '账户名称',
    prop: 'accountName',
    showOverflowTooltip: true,
    minWidth: '150',
  },
  {
    label: '开户行',
    prop: 'bankName',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.bankName || '-'}</span>,
    minWidth: '150',
  },
  {
    label: '账户号',
    prop: 'accountNo',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.accountNo || '-'}</span>,
    minWidth: '150',
  },
  {
    label: 'APPID',
    prop: 'userName',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.userName || '-'}</span>,
    minWidth: '150',
  },
  // {
  //   label: '密钥',
  //   prop: 'password',
  //   showOverflowTooltip: true,
  //   // eslint-disable-next-line no-unused-vars
  //   render: (h) => <span>*********</span>,
  //   minWidth: '150',
  // },
  {
    label: '创建人',
    prop: 'createBy',
    showOverflowTooltip: true,
    minWidth: '150',
  },
  {
    label: '创建时间',
    prop: 'createTime',
    showOverflowTooltip: true,
    minWidth: '180',
  },
  {
    label: '最后修改人',
    prop: 'updateBy',
    showOverflowTooltip: true,
    minWidth: '150',
  },
  {
    label: '最后修改时间',
    prop: 'updateTime',
    showOverflowTooltip: true,
    minWidth: '180',
  },
  {
    label: '状态',
    prop: 'isEnabled',
    showOverflowTooltip: true,
    render: (h, { row }) => <ElmBadge status={row.isEnabled ? 'success' : 'error'} text={ISENABLEDLIST[row.isEnabled]?.label} />,
  },
];
