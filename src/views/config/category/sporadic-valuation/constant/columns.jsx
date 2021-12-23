/*
 * @Author: your name
 * @Date: 2021-10-15 10:16:12
 * @LastEditTime: 2021-11-23 17:17:48
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\constant\columns.jsx
 */
export const COLUMNS = [
  {
    label: '编码',
    // prop: 'code',
    render: (h, params) => {
      return h('span', {}, params.row.code ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '名称',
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
  // {
  //   label: '收费标签',
  //   // prop: 'label',
  //   render: (h, params) => {
  //     return h('span', {}, params.row.label ?? '-');
  //   },
  //   showOverflowTooltip: true,
  // },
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
