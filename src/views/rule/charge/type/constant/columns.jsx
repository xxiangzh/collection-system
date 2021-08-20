export const COLUMNS = [
  {
    label: '收费类别名称',
    prop: 'projectName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '收费类别编码',
    prop: 'spaceParkName',
    showOverflowTooltip: true,
  },
  {
    label: '是否能耗',
    prop: 'no',
  },
  {
    label: '计费计算方式',
    prop: 'businessTypeName',
    showOverflowTooltip: true,
  },
  {
    label: '违约金计算方案',
    prop: 'typeName',
    showOverflowTooltip: true,
  },
  {
    label: '计费单价',
    prop: 'ownerName',
    width: 100,
    showOverflowTooltip: true,
  },
  {
    label: '是否允许托收',
    width: 100,
    prop: 'price',
    render: (h, { row }) => {
      return <span>{row.price}元/月</span>;
    },
  },
  {
    label: '是否开具发票',
    prop: 'carNo',
    showOverflowTooltip: true,
  },
];
