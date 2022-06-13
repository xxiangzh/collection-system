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
  // {
  //   label: '方案编码',
  //   render: (h, { row }) => <span>{row.shareRuleCode ?? '-'}</span>,
  //   showOverflowTooltip: true,
  // },
  {
    label: '分摊方式',
    render: (h, { row }) => <span>{row.shareRuleTypeText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '分摊基数类型',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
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
    render: (h, { row }) => <span>{row.isEnable ? '启用' : '禁用'}</span>,
  },
  {
    label: '是否走表',
    render: (h, { row }) => <span>{row.isUseMeterText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
];
