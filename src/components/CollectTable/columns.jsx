export const columns = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '基本费',
    prop: 'totalProductPayableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'totalPenalPayableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '应收小计',
    prop: 'totalPayableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '已收金额',
    prop: 'totalPaidAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span class={row.totalPaidAmount ? 'success-color' : ''}>{row.totalPaidAmount}</span>;
    },
  },
  {
    label: '支付中',
    prop: 'totalPayingAmount',
    showOverflowTooltip: true,
  },
  {
    label: '未缴费',
    prop: 'totalPendingAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span class={row.totalPendingAmount ? 'waring-color' : ''}>{row.totalPendingAmount}</span>;
    },
  },
];
