import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '批次号',
    prop: 'id',
  },
  {
    label: '对账名称',
    prop: 'reconName',
  },
  {
    label: '对账渠道',
    prop: 'reconChannelText',
  },
  {
    label: '对账类型',
    prop: 'reconTypeText',
  },
  {
    label: '交易日期',
    prop: 'tranDateText',
  },
  {
    label: '执行时间',
    prop: 'updateTime',
    minWidth: 150,
  },
  {
    label: '异常信息',
    prop: 'msg',
  },
  {
    label: '批次状态',
    prop: 'batchState',
    render: (h, { row }) => (
      <ElmBadge
        status={{ RETRY: 'warning', SUCCESS: 'success', ING: 'primary', FAIL: 'error' }[row.batchState]}
        text={row.batchStateText}
      />
    ),
    minWidth: 100,
  },
];

export const COLUMNS_DETAIL = [
  {
    label: '渠道流水号1',
    prop: 'no1',
    showOverflow: false,
    minWidth: 160,
  },
  {
    label: '渠道流水号2',
    prop: 'no2',
    showOverflow: false,
    minWidth: 160,
  },
  {
    label: '渠道流水号3',
    prop: 'no3',
    showOverflow: false,
    minWidth: 160,
  },
  {
    label: '商户名称',
    prop: 'merchantName',
    showOverflow: false,
    minWidth: 120,
  },
  {
    label: '商户号',
    prop: 'merchantNo',
    showOverflow: false,
    minWidth: 120,
  },
  {
    label: '终端号',
    prop: 'terminalId',
    showOverflow: false,
  },
  {
    label: '交易金额(元)',
    prop: 'tranAmount',
    showOverflow: false,
    minWidth: 110,
  },
  {
    label: '手续费(元)',
    prop: 'fee',
    showOverflow: false,
  },
  {
    label: '备注',
    prop: 'remark',
    showOverflow: false,
    minWidth: 140,
  },
  {
    label: '交易日期',
    prop: 'tranTime',
    showOverflow: false,
    width: 100,
  },
  {
    label: '交易类型',
    prop: 'reconTranTypeText',
    showOverflow: false,
  },
  {
    label: '对账日期',
    prop: 'reconTime',
    showOverflow: false,
    width: 100,
  },
];
