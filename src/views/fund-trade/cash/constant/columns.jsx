import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '批次号',
    prop: 'id',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    minWidth: 140,
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '存现金额',
    minWidth: 100,
    prop: 'depAmount',
    showOverflowTooltip: true,
  },
  {
    label: '待存现金额',
    minWidth: 100,
    prop: 'notDepAmount',
    showOverflowTooltip: true,
  },
  {
    label: '抹零金额',
    minWidth: 100,
    prop: 'eraseAmount',
    showOverflowTooltip: true,
  },
  {
    label: '存现日期',
    prop: 'depDate',
    minWidth: 150,
  },
  {
    label: '存现账户名称',
    minWidth: 150,
    prop: 'accountName',
    showOverflowTooltip: true,
  },
  {
    label: '存现账户开户行',
    minWidth: 150,
    prop: 'bankName',
    showOverflowTooltip: true,
  },
  {
    label: '存现账号',
    minWidth: 180,
    prop: 'accountNo',
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    prop: 'isDep',
    render: (h, { row }) => <ElmBadge status={{ false: 'warning', true: 'success' }[row.isDep]} text={row.isDepText} />,
    minWidth: 90,
  },
  {
    label: '认领状态',
    prop: 'isClaim',
    render: (h, { row }) => <ElmBadge status={{ false: 'warning', true: 'success' }[row.isClaim]} text={row.isClaimText} />,
    minWidth: 90,
  },
  {
    label: '银行交易流水号',
    prop: 'bankTranNo',
    minWidth: 200,
    showOverflowTooltip: true,
  },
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
];

export const COLUMNS_DIALOG = [
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '业务类型',
    minWidth: 100,
    prop: 'chargeBusinessTypeText',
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
    minWidth: 100,
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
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
    minWidth: 100,
    prop: 'userName',
    showOverflowTooltip: true,
  },
  {
    label: '实收金额',
    minWidth: 100,
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '收款时间',
    minWidth: 150,
    prop: 'payTime',
    showOverflowTooltip: true,
  },
  {
    label: '本次存现金额',
    minWidth: 100,
    prop: 'depAmount',
    showOverflowTooltip: true,
  },
];

export const MORE_COLUMNS_DIALOG = [
  {
    label: '确认时间',
    minWidth: 150,
    prop: 'confirmTime',
    showOverflowTooltip: true,
  },
  {
    label: '存现人',
    minWidth: 100,
    prop: 'confirmUser',
    showOverflowTooltip: true,
  },
  {
    label: '取消时间',
    minWidth: 150,
    prop: 'cancelTime',
    showOverflowTooltip: true,
  },
  {
    label: '取消人',
    minWidth: 100,
    prop: 'cancelUser',
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    minWidth: 100,
    prop: 'stateText',
    showOverflowTooltip: true,
  },
];
