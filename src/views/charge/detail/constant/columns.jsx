import ElmBadge from '@/components/Elm-badge/index.vue';
import { customerStatusList } from '@/enums/commonEnum';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      label: '物业项目',
      prop: 'projectName',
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
      sortable: 'custom',
      showOverflowTooltip: true,
    },
    {
      label: '楼栋单元/车场',
      prop: 'buildingName',
      minWidth: '140px',
      render: (h, { row }) => <span>{row.buildingName ?? '-'}</span>,
      sortable: 'custom',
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
          <el-popover placement="right" width="400" trigger="click" on-show={() => vm.getCustomerDetail(row)}>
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
    // {
    //   label: '客户状态',
    //   width: 120,
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => <span>{customerStatusList[row.customerStatus]?.label || '-'}</span>,
    // },
    {
      label: '业主名称',
      prop: 'ownerName',
      width: 120,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.ownerName || '-'}</span>,
    },
    {
      label: '业主状态',
      width: 120,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{customerStatusList[row.ownerStatus]?.label || '-'}</span>,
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
      label: '收据号',
      minWidth: '100px',
      render: (h, { row }) =>
        row.receiptNo ? (
          <span style="cursor: pointer" class="colorTheme" on-click={() => vm.$emit('action', 'receiptPreview', row)}>
            {row.receiptNo}
          </span>
        ) : (
          <span>-</span>
        ),
      showOverflowTooltip: true,
    },
    {
      label: '原单号',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => 
      row.sourceSerialNo
      ? <span style="cursor: pointer" class="colorTheme" on-click={() => vm.$emit('action', 'serialNo', row)}>
          {row.sourceSerialNo}
        </span>
      : <span>-</span>,
    },
    {
      label: '交易流水号',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.externalTradeNo || '-'}</span>,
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
      label: '作废状态',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.validStatusText ?? '-'}</span>,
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
    // {
    //   label: '是否年缴费',
    //   minWidth: '100px',
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => <span>{row.isAnnualPayment ? '是' : '否'}</span>,
    // },
    {
      label: '收据摘要',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.receiptRemark ?? '-'}</span>,
    },
    {
      label: '操作',
      minWidth: 220,
      fixed: 'right',
      render: (h, { row }) => {
        const BTN_ARR = {
          audit: (
            <el-button
              type="text"
              size="medium"
              disabled={row.checkStatus !== 'NOAPPROVE'}
              on-click={() => vm.$emit('action', 'examine', row)}
            >
              审核
            </el-button>
          ),
          detail: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
              详情
            </el-button>
          ),
          cancel: (
            <el-button
              type="text"
              size="medium"
              disabled={!row.isInvalidAvailable}
              on-click={() => vm.$emit('action', 'cancel', row)}
            >
              作废
            </el-button>
          ),
          eaudit: (
            <el-button
              type="text"
              disabled={row.checkStatus !== 'APPROVED'}
              size="medium"
              on-click={() => vm.$emit('action', 'reExamine', row)}
            >
              反审
            </el-button>
          ),
          red: (
            row.chargeBusinessType !== 'ODD'
            ? <el-button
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
                on-click={() => vm.$emit('action', 'red', row)}
              >
                红冲
              </el-button>
            : null
          ),
          cancelRed: (
            row.chargeBusinessType !== 'ODD'
            ? <el-button
                type="text"
                size="medium"
                disabled={!row.isBlueHedgedAvailable}
                on-click={() => vm.$emit('action', 'cancelRed', row)}
              >
                取消红冲
              </el-button>
            : null
          ),
          invoicing: (
            <el-button
              type="text"
              size="medium"
              disabled={!row.isReceiptAvailable}
              on-click={() => vm.$emit('action', 'invoicing', row)}
            >
              开收据
            </el-button>
          ),
          voucher: (
            <el-button
              type="text"
              size="medium"
              disabled={!row.isInvoiceAvailable}
              on-click={() => vm.$emit('action', 'voucher', row)}
            >
              开发票
            </el-button>
          ),
          log: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'log', row)}>
              日志
            </el-button>
          ),
          remark: (
            <el-button type="text" size="medium" disabled={row.checkStatus !== 'NOAPPROVE'} on-click={() => vm.$emit('action', 'remark', row)}>
              备注
            </el-button>
          ),
          preview: (
            vm?.showType === 'dialog'
            ? <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'preview', row)}>
                查看收据
              </el-button>
            : null
          ),
          invalidReceipt:
            vm?.showType === 'dialog' ? (
              <el-button
                type="text"
                size="medium"
                disabled={!row.receiptStatus}
                on-click={() => vm.$emit('action', 'invalidReceipt', row)}
              >
                作废收据
              </el-button>
            ) : null,
          createReceipt:
            vm?.showType === 'dialog' ? (
              <el-button
                type="text"
                size="medium"
                disabled={row.receiptStatus}
                on-click={() => vm.$emit('action', 'createReceipt', row)}
              >
                开立收据
              </el-button>
            ) : null,
          receiptRemarkBtn: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'receiptRemark', row)}>
              收据摘要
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

// export const COLUMNS_RED = [
//   {
//     label: '应收月份',
//     prop: 'receivableMonth',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '收费项',
//     prop: 'productName',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '欠费金额',
//     prop: 'productAmount',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '违约金金额',
//     prop: 'penalAmount',
//     showOverflowTooltip: true,
//   },
// ];

// export const COLUMNS_CANCEL = [
//   {
//     label: '应收月份',
//     prop: 'receivableMonth',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '收费项',
//     prop: 'productName',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '欠费金额',
//     prop: 'orderLineBalanceAmount',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '核销金额',
//     prop: 'orderLineAmount',
//     showOverflowTooltip: true,
//   },
// ];
