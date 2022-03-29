export const COLUMNS = [
  {
    label: '物业收费项目',
    prop: 'projectName',
    width: 180,
    showOverflowTooltip: true,
  },
  {
    label: '应收明细单号',
    prop: 'no',
    width: 180,
    showOverflowTooltip: true,
  },
  {
    label: '楼栋房间号',
    width: 180,
    prop: 'buildFloorRoom',
    showOverflowTooltip: true,
  },
  {
    label: '业主名称',
    prop: 'ownerName',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '收费客户',
    prop: 'customerName',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '计费面积/用量',
    prop: 'quantity',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '计费单价',
    prop: 'price',
    width: 150,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      if (row.price.indexOf(',') > -1) {
        return h(
          'span',
          {},
          JSON.parse(row.price)
            .map((el) => el.price)
            .join(',')
        );
      } else {
        return h('span', {}, row.price);
      }
    },
  },
  {
    label: '客户身份',
    prop: 'customerIdentityText',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableDate',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '原始应收',
    prop: 'amount',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '当前应收',
    prop: 'curAmount',
    width: 110,
    showOverflowTooltip: true,
  },
  // {
  //   label: '应收来源',
  //   prop: 'sourceText',
  //   width: 120,
  //   showOverflowTooltip: true,
  // },
];
