// import ElmBadge from '@/components/Elm-badge/index.vue';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      type: 'selection',
      width: '50px',
      selectable: (row) => row.checkStatus === 'NOCONFIRM',
    },
    {
      label: '物业项目',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.projectName || '-'}</span>,
    },
    {
      label: '业务单据号',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.no || '-'}</span>,
    },
    {
      label: '收款类型',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.businessTypeText || '-'}</span>,
    },
    // {
    //   label: '收费项',
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => {
    //     return (
    //       <div>
    //         <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
    //           详情
    //         </el-button>
    //       </div>
    //     );
    //   },
    // },
    {
      label: '计费对象',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeObjectName || '-'}</span>,
    },
    {
      label: '客户名称',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerName || '-'}</span>,
    },
    {
      label: '手机号',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerMobile || '-'}</span>,
    },
    {
      label: '实收金额',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.amount || '-'}</span>,
    },
    {
      label: '收款人员',
      prop: 'chargeEmployeeName',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeEmployeeName || '-'}</span>,
    },
    // {
    //   label: '审核状态',
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => (
    //     <ElmBadge
    //       status={row.checkStatus === 'APPROVED' ? 'success' : row.checkStatus === 'REJECTED' ? 'error' : ''}
    //       text={row.checkStatusText}
    //     />
    //   ),
    // },
    {
      label: '收款时间',
      prop: 'chargeTime',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeTime || '-'}</span>,
    },
    {
      label: '备注',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.remark || '-'}</span>,
    },
    {
      label: '操作',
      width: 120,
      fixed: 'right',
      render: (h, { row }) => {
        if (row.checkStatus !== 'NOCONFIRM') {
          return (
            <div>
              <el-button type="text" size="medium" {...vm.directives.detail} on-click={() => vm.$emit('action', 'detail', row)}>
                详情
              </el-button>
              <el-button type="text" size="medium" {...vm.directives.log} on-click={() => vm.$emit('action', 'log', row)}>
                日志
              </el-button>
            </div>
          );
        } else {
          return (
            <div>
              {/* <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'examine', row)}>
                确认
              </el-button> */}
              {/* 511要求暂时隐藏 */}
              <el-button type="text" size="medium" {...vm.directives.detail} on-click={() => vm.$emit('action', 'detail', row)}>
                详情
              </el-button>
              <el-button type="text" size="medium" {...vm.directives.log} on-click={() => vm.$emit('action', 'log', row)}>
                日志
              </el-button>
            </div>
          );
        }
      },
    },
  ],
};

export const COLUMNS_LOG = [
  {
    type: 'index',
    label: '序号',
    width: 80,
  },
  {
    label: '操作摘要',
    prop: 'operation',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '具体内容',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'operator',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];

export const COLUMNS_DETAIL = [
  {
    label: '收费月份',
    prop: 'receivableMonth',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '基本费',
    prop: 'amount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penal',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '应收小计',
    prop: 'totalAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
