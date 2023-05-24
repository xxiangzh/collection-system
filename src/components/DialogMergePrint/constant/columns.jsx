const COLUMNS = [
  {
    type: 'checkbox',
    width: 50,
  },
  {
    title: '楼栋房间号',
    field: 'spaceName',
    width: 120,
    showOverflowTooltip: true,
  },
];

export const COLUMNS_OWBER = [
  ...COLUMNS,
  {
    title: '业主名称',
    field: 'customerInfo',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_CUSTOMER = [
  ...COLUMNS,
  {
    title: '客户名称',
    field: 'customerInfo',
    showOverflowTooltip: true,
  },
];
