/*
 * @Author: your name
 * @Date: 2021-10-15 10:16:12
 * @LastEditTime: 2022-03-16 10:07:08
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\constant\columns.jsx
 */
export const COLUMNS = [
  // {
  //   label: '编码',
  //   render: (h, params) => {
  //     return h('span', {}, params.row.code ?? '-');
  //   },
  //   showOverflowTooltip: true,
  // },
  {
    label: '名称',
    render: (h, params) => {
      return h('span', {}, params.row.name ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    render: (h, params) => {
      return h('span', {}, params.row.categoryName ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    render: (h, params) => {
      return h('span', {}, params.row.productName ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '计价方式',
    render: (h, params) => {
      return h('span', {}, params.row.valuationTypeText ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '计量单位',
    render: (h, params) => {
      return h('span', {}, params.row.unitText ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '单价',
    render: (h, { row }) => {
      if (row.valuationType === 'LADDER') {
        return h(
          'span',
          {},
          JSON.parse(row.ladderPrice || '[]')
            .map((item) => item.price)
            .join(',') ?? '-'
        );
      }
      if (row.valuationType === 'MULTI_UNIT') {
        return <span>{row?.unitPriceList?.length ? row?.unitPriceList.map((item) => item.price).join(',') : 0}</span>;
      }
      return h('span', {}, row.price ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '最低价格',
    render: (h, params) => {
      return h('span', {}, params.row.minAmount ?? '-');
    },
    showOverflowTooltip: true,
  },
  {
    label: '是否启用',
    render: (h, params) => {
      return h('span', {}, params.row.isEnabled ? '是' : '否');
    },
    showOverflowTooltip: true,
  },
  {
    label: '备注',
    render: (h, params) => {
      return h('span', {}, params.row.description);
    },
    showOverflowTooltip: true,
  },
];
