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
