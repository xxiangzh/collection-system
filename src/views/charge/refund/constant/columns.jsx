let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      type: 'selection',
      minWidth: '50px',
      selectable: (row) => !row.closeMonth,
    },
    {
      label: '物业项目',
      prop: 'projectName',
      minWidth: 130,
      showOverflowTooltip: true,
    },
    {
      label: '楼栋单元',
      prop: 'buildingName',
      minWidth: 130,
      showOverflowTooltip: true,
    },
    {
      label: '原单号',
      prop: 'chargeSerialNo',
      minWidth: 130,
      showOverflowTooltip: true,
    },
    {
      label: '退款单据号',
      prop: 'no',
      minWidth: 130,
      showOverflowTooltip: true,
    },
    {
      label: '退款类型',
      minWidth: 130,
      render: (h, { row }) => <span>{row.refundTypeText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '业务类型',
      minWidth: 130,
      render: (h, { row }) => <span>{row.businessTypeText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    // {
    //   label: '收费项',
    //   width: 130,
    //   render: (h, { row }) => {
    //     return (
    //       <div>
    //         <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
    //           查看详情
    //         </el-button>
    //       </div>
    //     );
    //   },
    // },
    {
      label: '计费对象',
      minWidth: 130,
      render: (h, { row }) => <span>{row.chargeObjectName ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '客户名称',
      minWidth: 130,
      render: (h, { row }) => <span>{row.customerName ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '手机号',
      minWidth: 130,
      render: (h, { row }) => <span>{row.customerMobile ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '实收金额',
      minWidth: 130,
      render: (h, { row }) => <span>{row.collectAmount ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '退款金额',
      minWidth: 130,
      render: (h, { row }) => <span>{row.amount ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '退款方式',
      minWidth: 120,
      render: (h, { row }) => <span>{row.refundWayText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '操作人',
      minWidth: 120,
      render: (h, { row }) => <span>{row.payeeUser ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '退款状态',
      minWidth: 120,
      render: (h, { row }) => <span>{row.confirmStatusText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '退款时间',
      minWidth: 160,
      render: (h, { row }) => <span>{row.createTime ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '月结月份',
      minWidth: 120,
      render: (h, { row }) => <span>{row.closeMonth ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '审核状态',
      minWidth: 120,
      render: (h, { row }) => <span>{row.checkStatusText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '备注',
      minWidth: 130,
      render: (h, { row }) => <span>{row.remark ?? '-'}</span>,
      showOverflowTooltip: true,
    },
  ],
};

export const COLUMNS_DETAIL = [
  {
    label: '收费项',
    prop: 'productName',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '退款金额',
    prop: 'amount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '说明',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  // {
  //   label: '基本费',
  //   prop: 'amount',
  //   minWidth: 150,
  //   showOverflowTooltip: true,
  // },
  // {
  //   label: '违约金',
  //   prop: 'penal',
  //   minWidth: 150,
  //   showOverflowTooltip: true,
  // },
  // {
  //   label: '应收小计',
  //   prop: 'totalAmount',
  //   minWidth: 150,
  //   showOverflowTooltip: true,
  // },
];
