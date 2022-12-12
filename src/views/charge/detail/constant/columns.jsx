import ElmBadge from '@/components/Elm-badge/index.vue';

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
      fixed: 'left',
      minWidth: '150px',
      showOverflowTooltip: true,
    },
    {
      label: '收款类型',
      prop: 'businessTypeText',
      minWidth: '120px',
      render: (h, { row }) => <span>{row.businessTypeText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '计费对象',
      prop: 'chargeObjectName',
      minWidth: '120px',
      render: (h, { row }) => <span>{row.chargeObjectName ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '客户名称',
      prop: 'customerName',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (['MULTI'].includes(`${row.chargeBusinessType}`)) {
          // 多经预收/多经账单 不展示弹窗
          return <span>{row.customerName}</span>;
        }
        return (
          <el-popover width="400" trigger="click" on-show={() => vm.getCustomerDetail(row)}>
            {row.show ? (
              <el-table data={row.table} class="table">
                <el-table-column show-overflow-tooltip property="name" label="客户名称"></el-table-column>
                <el-table-column property="mobile" label="手机号"></el-table-column>
              </el-table>
            ) : null}

            <el-button slot="reference" type="text" style={{ color: '#5D5F64' }} class="text-ellipsis">
              {row.customerName}
              {row.customerName ? <i name="text" class="el-icon-tickets el-icon--right"></i> : '-'}
            </el-button>
          </el-popover>
        );
      },
    },
    {
      label: '实收金额',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => (
        <span>{row.payChannel === 'DEDUCT_BALANCE' && `${row.amount}` !== '0' ? `-${row.amount ?? ''}` : row.amount ?? '-'}</span>
      ),
    },
    {
      label: '缴费入口',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeChannelText || '-'}</span>,
    },
    {
      label: '支付机构',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.payChannelText || '-'}</span>,
    },
    {
      label: '付款方式',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.payWayText || '-'}</span>,
    },
    {
      label: '支付单号',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.no || '-'}</span>,
    },
    {
      label: '原单号',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.sourceSerialNo || '-'}</span>,
    },
    {
      label: '收款人',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeEmployeeName ?? '-'}</span>,
    },
    {
      label: '审核状态',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.checkStatus) {
          return <ElmBadge status={row.checkStatus === 'APPROVED' ? 'success' : ''} text={row.checkStatusText} />;
        }
        return <span>-</span>;
      },
    },
    {
      label: '收款时间',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeTime ?? '-'}</span>,
    },
    {
      label: '月结月份',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.closeMonth ?? '-'}</span>,
    },
    {
      label: '开票状态',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.invoiceStatusText ?? '-'}</span>,
    },
    {
      label: '备注',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.remark ?? '-'}</span>,
    },
    {
      label: '操作',
      minWidth: 160,
      fixed: 'right',
      render: (h, { row }) => {
        return (
          <div>
            <el-button
              type="text"
              size="medium"
              {...vm.directives.audit}
              disabled={row.checkStatus !== 'NOAPPROVE'}
              on-click={() => vm.$emit('action', 'examine', row)}
            >
              审核
            </el-button>
            <el-button type="text" size="medium" {...vm.directives.detail} on-click={() => vm.$emit('action', 'detail', row)}>
              详情
            </el-button>
            <el-dropdown style="margin-left: 10px">
              <el-button type="text">
                更多<i class="el-icon-arrow-down el-icon--right"></i>
              </el-button>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item>
                  <el-button
                    type="text"
                    disabled={row.checkStatus !== 'APPROVED'}
                    size="medium"
                    {...vm.directives.eaudit}
                    on-click={() => vm.$emit('action', 'reExamine', row)}
                  >
                    反审
                  </el-button>
                </el-dropdown-item>
                <el-dropdown-item>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isRedHedgedAvailable}
                    // disabled={
                    //   row.checkStatus === 'APPROVED' ||
                    //   row.isRed || // 是否红冲
                    //   row.isBlue ||
                    //   row.isRedHedged || // 是否已进行红冲
                    //   row.payChannel === 'DEDUCT_BALANCE' ||
                    //   row.disabledRed || // 请求返回之前禁用按钮
                    //   row.orderType === 'ADVANCE' // 订单类型为预收
                    //   // `${row.businessCode}` === '100201' // 收款类型为多经账单
                    // }
                    {...vm.directives.red}
                    on-click={() => vm.$emit('action', 'red', row)}
                  >
                    红冲
                  </el-button>
                </el-dropdown-item>
                {row.chargeBusinessType !== 'ODD' && <el-dropdown-item>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isBlueHedgedAvailable}
                    {...vm.directives.cancelRed}
                    on-click={() => vm.$emit('action', 'cancelRed', row)}
                  >
                    取消红冲
                  </el-button>
                </el-dropdown-item>}
                {row.chargeBusinessType !== 'ODD' && <el-dropdown-item>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isInvalidAvailable}
                    {...vm.directives.cancel}
                    on-click={() => vm.$emit('action', 'cancel', row)}
                  >
                    作废
                  </el-button>
                </el-dropdown-item>}
                {/* <el-dropdown-item>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isBlueHedgedAvailable}
                    on-click={() => vm.$emit('action', 'blue', row)}
                  >
                    蓝冲
                  </el-button>
                </el-dropdown-item> */}
                <el-dropdown-item>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isReceiptAvailable}
                    {...vm.directives.invoicing}
                    on-click={() => vm.$emit('action', 'invoicing', row)}
                  >
                    开收据
                  </el-button>
                </el-dropdown-item>
                <el-dropdown-item>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isInvoiceAvailable}
                    {...vm.directives.voucher}
                    on-click={() => vm.$emit('action', 'voucher', row)}
                  >
                    开发票
                  </el-button>
                </el-dropdown-item>
                <el-dropdown-item>
                  <el-button type="text" size="medium" {...vm.directives.log} on-click={() => vm.$emit('action', 'log', row)}>
                    {/* <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'log', row)}> */}
                    日志
                  </el-button>
                </el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        );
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
    label: '业务类型',
    prop: 'businessType',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '收费月份',
    prop: 'receivableMonth',
    minWidth: 140,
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
    minWidth: 140,
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penal',
    minWidth: 130,
    showOverflowTooltip: true,
  },
  {
    label: '应收小计',
    prop: 'totalAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];

export const COLUMNS_RED = [
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '欠费金额',
    prop: 'productAmount',
    showOverflowTooltip: true,
  },
  {
    label: '违约金金额',
    prop: 'penalAmount',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_CANCEL = [
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '欠费金额',
    prop: 'orderLineBalanceAmount',
    showOverflowTooltip: true,
  },
  {
    label: '反核销金额',
    prop: 'orderLineAmount',
    showOverflowTooltip: true,
  },
];
