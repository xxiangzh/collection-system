import { formatTime } from '@/utils/util.js';

export const COLUMNS = Object.freeze([
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    render: (h, { row }) => <span>{row.receivableMonth ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '生成应收时间',
    render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}-{d}')}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '分摊方案',
    render: (h, { row }) => <span>{row.shareRuleName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '分摊类型',
    render: (h, { row }) => <span>{row.shareBaseText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '分摊值计入',
    render: (h, { row }) => <span>{row.productName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '分摊方式',
    render: (h, { row }) => <span>{row.shareRuleTypeText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
]);

// 分摊对象中除了按指定项目用量的columns
export const COLUMNS_DIALOG = Object.freeze([
  {
    label: '楼栋单元',
    prop: 'buildingUnitName',
    // width: 50,
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    // width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '建筑面积',
    prop: 'buildArea',
    // width: 80,
    showOverflowTooltip: true,
  },
  {
    label: '分摊系数',
    prop: 'shareRatioBase',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊比例',
    prop: 'shareRatio',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊金额',
    prop: 'shareAmount',
    // width: 170,
    showOverflowTooltip: true,
  },
]);
// 分摊对象中按指定项目用量的columns
export const COLUMNS_PROJECT = Object.freeze([
  {
    label: '楼栋单元',
    prop: 'buildingUnitName',
    showOverflowTooltip: true,
    width: 120,
  },
  {
    label: '楼层',
    prop: 'floorNo',
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    showOverflowTooltip: true,
  },
  {
    label: '上期读数',
    prop: 'priorPeriod',
    showOverflowTooltip: true,
  },
  {
    label: '本期读数',
    prop: 'currentPeriod',
    showOverflowTooltip: true,
  },
  {
    label: '本期用量',
    prop: 'shareUsage',
    showOverflowTooltip: true,
  },
  {
    label: '倍率',
    prop: 'magnification',
    showOverflowTooltip: true,
  },
  {
    label: '分摊系数',
    prop: 'shareRatioBase',
    showOverflowTooltip: true,
  },
  {
    label: '分摊比例',
    prop: 'shareRatio',
    showOverflowTooltip: true,
  },
  {
    label: '分摊金额',
    prop: 'shareAmount',
    showOverflowTooltip: true,
  },
]);

// 分摊明细和分摊来源弹窗
export const COLUMNS_METER = Object.freeze([
  {
    label: '仪表号',
    prop: 'meterNo',
    // width: 50,
    showOverflowTooltip: true,
  },
  {
    label: '空间名称/物业名称',
    prop: 'spaceName',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '仪表分类',
    prop: 'meterTypeText',
    // width: 300,
    showOverflowTooltip: true,
  },
  {
    label: '业务分类',
    prop: 'businessTypeText',
    // width: 80,
    showOverflowTooltip: true,
  },
  {
    label: '上期读数',
    prop: 'priorPeriod',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '本期读数',
    prop: 'currentPeriod',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '本期用量',
    prop: 'periodQuantity',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '倍率',
    prop: 'magnification',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '单价',
    prop: 'price',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '应收金额',
    prop: 'receivableAmount',
    // width: 170,
    showOverflowTooltip: true,
  },
  // {
  //   label: '状态',
  //   prop: 'isLock',
  //   // width: 170,
  //   showOverflowTooltip: true,
  // },
]);
