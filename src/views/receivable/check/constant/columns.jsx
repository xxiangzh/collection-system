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
      minWidth: '150px',
      fixed: 'left',
      prop: 'projectName',
      showOverflowTooltip: true,
    },
    {
      label: '应收月份',
      minWidth: '120px',
      fixed: 'left',
      prop: 'receivableDate',
      showOverflowTooltip: true,
    },
    // {
    //   label: '应收明细单号',
    //   minWidth: '190px',
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => <span>{row.receivableNo ?? '-'}</span>,
    // },
    {
      label: '校验明细单号',
      minWidth: '190px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.errorRecordNo ?? '-'}</span>,
    },
    {
      label: '计费对象',
      minWidth: '180px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeObjectNo ?? '-'}</span>,
    },
    {
      label: '客户名称',
      minWidth: '180px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerName ?? '-'}</span>,
    },
    {
      label: '收费项',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.productName ?? '-'}</span>,
    },
    {
      label: '异常原因',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.errorReasonName ?? '-'}</span>,
    },
    {
      label: '处理状态',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.status || `${row.status}` === '0') {
          return (
            <ElmBadge
              status={`${row.status}` === '1' ? 'success' : 'error'}
              text={`${row.status}` === '1' ? '已处理' : '未处理'}
            />
          );
        }
        return <span>-</span>;
      },
    },
    {
      label: '校验时间',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.createTime ?? '-'}</span>,
    },
    {
      label: '操作人',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.updateBy ?? '-'}</span>,
    },
    {
      label: '操作时间',
      minWidth: '150px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.updateTime ?? '-'}</span>,
    },

    {
      label: '操作',
      minWidth: '150px',
      fixed: 'right',
      render: (h, { row }) => {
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
          {/* <el-button
            type="text"
            size="medium"
            disabled={`${row.status}` === '1'}
            {...vm.directives.handleUnusual}
            on-click={() => vm.$emit('action', 'handle', row)}
          >
            处理异常
          </el-button> */}
          {/* <el-button type="text" size="medium" {...vm.directives.log} on-click={() => vm.$emit('action', 'log', row)}>
            日志
          </el-button> */}
        const errorArr = ['product_rel_date_is_end', 'fee_product_is_energy_false', 'advance_account_no_deduct']
        const BTN_ARR = {
          handleUnusual: (
            <el-button
              type="text"
              size="medium"
              disabled={!errorArr.includes(row.errorReasonCode )}
              on-click={() => vm.$emit('action', 'handleUnusual', row)}
            >
              处理异常
            </el-button>
          ),
          detail: (
            <el-button
              type="text"
              size="medium"
              disabled={`${row.status}` === '0'}
              on-click={() => vm.$emit('action', 'detail', row)}
            >
              查看详情
            </el-button>
          ),
        }
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter(i => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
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
    prop: 'createTime',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    prop: 'content',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '处理人',
    prop: 'createBy',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
