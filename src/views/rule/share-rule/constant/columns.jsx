// import { OR_NUM } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '方案名称',
    prop: 'shareRuleName',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '方案编码',
    prop: 'shareRuleCode',
    showOverflowTooltip: true,
    // width: 170,
    // render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '分摊方式',
    // prop: 'typeText',
    render: (h, { row }) => <span>{row.shareTypeText ?? '-'}</span>,
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '分摊基数类型',
    // prop: 'wayText',
    render: (h, { row }) => <span>{row.shareWayText ?? '-'}</span>,
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊值计入',
    prop: 'productName',
    showOverflowTooltip: true,
    // width: 170,
  },
  {
    label: '状态',
    // render: (h, { row }) => <span>{OR_NUM[row.isEnable]?.label ?? '-'}</span>,
    render: (h, { row }) => <span>{row.isEnableText ?? '-'}</span>,
  },
];
