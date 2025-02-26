export const COLUMNS = [
  // {
  //   type: 'selection',
  //   width: 50,
  //   reserveSelection: true,
  // },
  {
    label: '物业项目',
    prop: 'projectName',
    fixed: 'left'
  },
  {
    label: '仪表号',
    prop: 'meterNo',
    fixed: 'left'
  },
  {
    label: '仪表名称',
    prop: 'meterName',
    fixed: 'left',
  },
  {
    label: '仪表位置',
    prop: 'spaceName',
  },
  {
    label: '仪表分类',
    prop: 'meterTypeText',
  },
  {
    label: '业务分类',
    prop: 'meterBusinessTypeText',
  },
  {
    label: '上期读数',
    prop: 'priorPeriodReading',
  },
  {
    label: '本期读数',
    prop: 'currentPeriodReading',
  },
  {
    label: '本期用量',
    prop: 'currentPeriodUsage',
    render: (h, { row, column }) => <span class={row.costWarnThreshold > 0 && row.currentPeriodUsage > row.costWarnThreshold ? 'warning-color' : ''}>{row[column.property]}</span>,
  },
  {
    label: '倍率',
    prop: 'meterMagnification',
  },
  {
    label: '金额',
    prop: 'amount',
  },
  // {
  //   label: '应收金额',
  //   prop: 'receivableAmount',
  //   showOverflowTooltip: true,
  // },
  {
    label: '应收月份',
    prop: 'receivableMonth',
  },
  {
    label: '分摊方案名称',
    prop: 'shareRuleName',
    minWidth: 110,
  },
  {
    label: '抄表来源',
    prop: 'readingSourceText',
  },
  {
    label: '抄表时间',
    prop: 'readingTime',
  },
  {
    label: '抄表人',
    prop: 'readingBy',
  },
];
