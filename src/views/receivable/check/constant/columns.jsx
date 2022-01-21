import ElmBadge from '@/components/Elm-badge/index.vue';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      label: '物业项目',
      width: '150px',
      fixed: 'left',
      prop: 'projectName',
      showOverflowTooltip: true,
    },
    {
      label: '应收月份',
      width: '120px',
      fixed: 'left',
      prop: 'receivableDate',
      showOverflowTooltip: true,
    },
    {
      label: '应收明细单号',
      width: '190px',
      prop: 'no',
      showOverflowTooltip: true,
    },
    {
      label: '校验明细单号',
      width: '190px',
      prop: 'no',
      showOverflowTooltip: true,
    },
    {
      label: '收费对象',
      width: '180px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.receivableObjectNo ?? '-'}</span>,
    },
    {
      label: '收费项',
      width: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.receivableObjectText ?? '-'}</span>,
    },
    {
      label: '异常原因',
      width: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.description ?? '-'}</span>,
    },
    {
      label: '处理状态',
      width: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.checkStatus) {
          return <ElmBadge status={row.checkStatus === 'APPROVED' ? 'success' : 'error'} text={row.checkStatusText} />;
        }
        return <span>-</span>;
      },
    },
    {
      label: '处理人',
      width: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeTime ?? '-'}</span>,
    },
    {
      label: '处理时间',
      width: '150px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeTime ?? '-'}</span>,
    },

    {
      label: '操作',
      width: '200px',
      fixed: 'right',
      render: (h, { row }) => {
        return (
          <div>
            {/* <el-button
              type="text"
              size="medium"
              disabled={
                row.checkStatus !== 'APPROVED' ||
                row.isRed !== false ||
                row.isRedHedged !== false ||
                row.payChannel === 'DEDUCT_BALANCE'
              }
              on-click={() => vm.$emit('action', 'red', row)}
            >
              红冲
            </el-button> */}
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'handle', row)}>
              处理异常
            </el-button>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
              查看详情
            </el-button>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'log', row)}>
              日志
            </el-button>
          </div>
        );
      },
    },
  ],
};

export const COLUMNS_LOG = [
  // {
  //   type: 'index',
  //   label: '序号',
  //   width: 80,
  // },
  {
    label: '操作时间',
    prop: 'operation',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '处理人',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
