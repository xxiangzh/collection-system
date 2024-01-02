export const COLUMNS = [
  // {
  //   type: 'selection',
  //   width: 50,
  //   reserveSelection: true,
  // },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 140,
    showOverflowTooltip: true,
    fixed: 'left'
  },
  {
    label: '仪表号',
    prop: 'meterNo',
    showOverflowTooltip: true,
    minWidth: 180,
    fixed: 'left'
  },
  {
    label: '仪表名称',
    prop: 'meterName',
    showOverflowTooltip: true,
    minWidth: 180,
    fixed: 'left',
  },
  {
    label: '仪表位置',
    prop: 'spaceName',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '仪表分类',
    prop: 'meterTypeText',
    minWidth: 140,
    showOverflowTooltip: true,
  },
  {
    label: '业务分类',
    prop: 'meterBusinessTypeText',
    minWidth: 140,
    showOverflowTooltip: true,
  },
  {
    label: '上期读数',
    prop: 'priorPeriodReading',
    showOverflowTooltip: true,
  },
  {
    label: '本期读数',
    prop: 'currentPeriodReading',
    showOverflowTooltip: true,
  },
  {
    label: '本期用量',
    prop: 'currentPeriodUsage',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <span class={row.costWarnThreshold > 0 && row.currentPeriodUsage > row.costWarnThreshold ? 'warning-color' : ''}>{row[column.property]}</span>,
  },
  {
    label: '倍率',
    prop: 'meterMagnification',
    showOverflowTooltip: true,
  },
  {
    label: '金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  // {
  //   label: '应收金额',
  //   prop: 'receivableAmount',
  //   showOverflowTooltip: true,
  // },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '抄表来源',
    prop: 'readingSourceText',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '抄表时间',
    prop: 'readingTime',
    showOverflowTooltip: true,
    minWidth: 180,
  },
  {
    label: '抄表人',
    prop: 'readingBy',
    showOverflowTooltip: true,
    minWidth: 100,
  },
];
