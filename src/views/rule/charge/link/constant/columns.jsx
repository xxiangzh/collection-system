export const COLUMNS = [
  {
    label: '物业项目名称',
    prop: 'projectName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '车场名称',
    prop: 'spaceParkName',
    showOverflowTooltip: true,
  },
  {
    label: '车位号',
    prop: 'no',
  },
  {
    label: '产权类型',
    prop: 'businessTypeName',
    showOverflowTooltip: true,
  },
  {
    label: '车位类型',
    prop: 'typeName',
    showOverflowTooltip: true,
  },
  {
    label: '产权人名称',
    prop: 'ownerName',
    width: 100,
    showOverflowTooltip: true,
  },
  {
    label: '管理费单价',
    width: 100,
    prop: 'price',
    render: (h, { row }) => {
      return <span>{row.price}元/月</span>;
    },
  },
  {
    label: '车牌号',
    prop: 'carNo',
    showOverflowTooltip: true,
  },
  {
    label: '最近修改时间',
    prop: 'updateTime',
    width: 160,
  },
  {
    label: '最近修改人',
    prop: 'updateBy',
    width: 100,
  },
];
