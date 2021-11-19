/*
 * @Author: your name
 * @Date: 2021-10-15 10:16:12
 * @LastEditTime: 2021-11-18 17:58:55
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\constant\columns.jsx
 */
export const COLUMNS = [
  {
    label: '方案编码',
    // prop: 'code',
    render: (h, params) => {
      return h('span', {}, params.row.code ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '计价方案名称',
    // prop: 'name',
    render: (h, params) => {
      return h('span', {}, params.row.name ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    // prop: 'categoryName',
    render: (h, params) => {
      return h('span', {}, params.row.categoryName ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    // prop: 'productName',
    render: (h, params) => {
      return h('span', {}, params.row.productName ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '计价方式',
    // prop: 'valuationType',
    render: (h, params) => {
      return h('span', {}, params.row.valuationTypeText ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '收费标签',
    // prop: 'label',
    render: (h, params) => {
      return h('span', {}, params.row.label ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '计量单位',
    // prop: 'unit',
    render: (h, params) => {
      return h('span', {}, params.row.unitText ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '单价',
    // prop: 'price',
    render: (h, params) => {
      return h('span', {}, params.row.price ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '最低价格',
    // prop: 'minAmount',
    render: (h, params) => {
      return h('span', {}, params.row.minAmount ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '是否启用',
    // prop: 'isEnabled',
    render: (h, params) => {
      return h('span', {}, params.row.isEnabled ? '是' : '否');
    },
    showOverflowTooltip: true,
  },
  {
    label: '备注',
    // prop: 'description',
    render: (h, params) => {
      return h('span', {}, params.row.description);
    },
    showOverflowTooltip: true,
  },
];
export const COLUMNS_ALLOT = [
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
    label: '是否开票',
    prop: 'receivableDate',
    showOverflowTooltip: true,
  },
  {
    label: '税率',
    prop: 'shareRuleName',
    showOverflowTooltip: true,
  },
  {
    label: '税收分类编码',
    prop: 'shareNo',
    showOverflowTooltip: true,
  },
  {
    label: '是否浮动',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '浮动方式',
    prop: 'shareUsage',
    showOverflowTooltip: true,
  },
  {
    label: '浮动下限数值',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '浮动上限数值',
    prop: 'shareRatio',
    showOverflowTooltip: true,
  },
  {
    label: '分配状态',
    prop: 'shareAmount',
    showOverflowTooltip: true,
  },
];
