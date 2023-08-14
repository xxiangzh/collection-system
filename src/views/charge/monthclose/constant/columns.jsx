export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '月结月份',
    prop: 'closeMonth',
    showOverflowTooltip: true,
  },
  {
    label: '开始日期',
    prop: 'periodStartTime',
    showOverflowTooltip: true,
  },
  {
    label: '结束日期',
    prop: 'periodEndTime',
    showOverflowTooltip: true,
  },
  {
    label: '月结状态',
    prop: 'isEnabledText',
    showOverflowTooltip: true,
  },
  {
    label: '月结类型',
    prop: 'isManualText',
    showOverflowTooltip: true,
  },
  {
    label: '是否启用',
    prop: 'projectIsEnabledText',
    showOverflowTooltip: true,
  },
  {
    label: '月结时间',
    prop: 'closeTime',
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'updateBy',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_LOG = [
  {
    type: 'index',
    label: '序号',
    width: 80,
  },
  {
    label: '操作项',
    prop: 'operation',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '具体内容',
    prop: 'description',
    minWidth: 200,
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'operator',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    minWidth: 150,
    showOverflowTooltip: true,
  },
]
