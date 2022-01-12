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
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return (
        <span>{row.isEnabled ? '已月结' : '已反月结'}</span>
      )
    }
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
    label: '操作摘要',
    prop: 'operation',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '具体内容',
    prop: 'description',
    minWidth: 150,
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
