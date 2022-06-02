import Big from 'big.js';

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
    render: (h, { row }) => <span>{row.no || '-'}</span>,
  },
  {
    label: '计费对象',
    width: 180,
    // prop: 'buildFloorRoom',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.buildFloorRoom || '-'}</span>,
  },
  {
    label: '业主名称',
    // prop: 'ownerName',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.ownerName || '-'}</span>,
  },
  {
    label: '收费客户',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.customerName || '-'}</span>,
  },
  {
    label: '计费面积/用量',
    prop: 'quantity',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.quantity ?? '-'}</span>,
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
        return h('span', {}, row.price || '-');
      }
    },
  },
  {
    label: '客户身份',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.customerIdentityText || '-'}</span>,
  },
  {
    label: '应收月份',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.receivableDate || '-'}</span>,
  },
  {
    label: '收费项',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.productName || '-'}</span>,
  },
  {
    label: '调整前应收金额',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.amount ?? '-'}</span>,
  },
  {
    label: '调整金额',
    minWidth: 110,
    showOverflowTooltip: true,
    // render: (h, { row }) => <span>{row.curAmount * 1 - row.amount * 1 ?? '-'}</span>,
    render: (h, { row }) => <span>{Big(row.curAmount).minus(row.amount).toNumber().toFixed(2) ?? '-'}</span>,
  },
  {
    label: '调整后应收金额',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.curAmount || '-'}</span>,
  },
  // {
  //   label: '应收来源',
  //   prop: 'sourceText',
  //   width: 120,
  //   showOverflowTooltip: true,
  // },
];
