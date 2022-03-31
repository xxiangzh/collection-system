// 按面积分摊
export const COLUMNS_AREA = Object.freeze([
  {
    type: 'selection',
  },
  {
    label: '楼栋单元',
    prop: 'buildUnitName',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '楼层',
    prop: 'floorNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '建筑面积',
    prop: 'buildArea',
    // width: 220,
    showOverflowTooltip: true,
  },
  // {
  //   label: '分摊比例',
  //   prop: 'weight',
  //   // width: 220,
  //   showOverflowTooltip: true,
  // },
  // {
  //   label: '空置房',
  //   prop: 'typeText',
  //   // width: 220,
  //   showOverflowTooltip: true,
  // },
]);
// 按户数和按系数分摊
export const COLUMNS_HOME = Object.freeze([
  {
    type: 'selection',
  },
  {
    label: '楼栋单元',
    prop: 'buildUnitName',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '楼层',
    prop: 'floorNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '建筑面积',
    prop: 'buildArea',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '分摊系数',
    prop: 'shareRatioBase',
    // width: 220,
    showOverflowTooltip: true,
  },
  // {
  //   label: '空置房',
  //   prop: 'typeText',
  //   // width: 220,
  //   showOverflowTooltip: true,
  // },
]);
// 指定项目用量
export const COLUMNS_LIST_USAGE = Object.freeze([
  {
    type: 'selection',
  },
  {
    label: '楼栋单元',
    prop: 'buildUnitName',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productChargeName',
    // width: 220,
    showOverflowTooltip: true,
  },
  // {
  //   label: '空置房',
  //   prop: 'typeText',
  //   // width: 220,
  //   showOverflowTooltip: true,
  // },
]);

// 指定项目用量 添加
export const COLUMNS_USAGE_ADD = Object.freeze([
  // {
  //   type: 'selection',
  // },
  {
    label: '楼栋单元',
    prop: 'buildUnitName',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '楼层',
    prop: 'floorNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    // width: 220,
    showOverflowTooltip: true,
  },
]);

// 除指定项目用量外 添加
export const COLUMNS_OTHER_ADD = Object.freeze([
  // {
  //   type: 'selection',
  // },
  {
    label: '楼栋单元',
    prop: 'buildUnitName',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '楼层',
    prop: 'floorNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '建筑面积',
    prop: 'buildArea',
    // width: 220,
    showOverflowTooltip: true,
  },
  // {
  //   label: '空置房',
  //   prop: 'typeText',
  //   // width: 220,
  //   showOverflowTooltip: true,
  // },
]);

// 仪表列表
export const COLUMNS_METER_LIST = Object.freeze([
  {
    type: 'selection',
  },
  {
    label: '空间名称',
    prop: 'spaceName',
    // width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '空间类型',
    prop: 'spaceTypeText',
    // width: 300,
    showOverflowTooltip: true,
  },
  {
    label: '仪表号',
    prop: 'meterNo',
    // width: 50,
    showOverflowTooltip: true,
  },
  {
    label: '仪表标识',
    prop: 'meterTag',
    // width: 80,
    showOverflowTooltip: true,
  },
  {
    label: '仪表分类',
    prop: 'meterTypeText',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '业务分类',
    prop: 'businessTypeText',
    // width: 170,
    showOverflowTooltip: true,
  },
]);
// 仪表新增列表
export const COLUMNS_METER_ADD_LIST = Object.freeze([
  {
    type: 'selection',
    selectable: (row) => !row.relationResult,
  },
  {
    label: '空间名称',
    prop: 'spaceName',
    // width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '空间类型',
    prop: 'spaceTypeText',
    // width: 300,
    showOverflowTooltip: true,
  },
  {
    label: '仪表号',
    prop: 'meterNo',
    // width: 50,
    showOverflowTooltip: true,
  },
  {
    label: '仪表标识',
    prop: 'meterTag',
    // width: 80,
    showOverflowTooltip: true,
  },
  {
    label: '仪表分类',
    prop: 'meterTypeText',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '业务分类',
    prop: 'businessTypeText',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊方案',
    prop: 'shareRuleText',
    // width: 170,
    showOverflowTooltip: true,
  },
]);
