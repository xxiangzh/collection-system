import ElmBadge from '@/components/Elm-badge/index.vue';
import { customerStatusList } from '@/enums/commonEnum';
import { VALID_STATUS } from './index';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    // {
    //   type: 'selection',
    //   minWidth: '50px',
    //   selectable: (row) => !row.closeMonth,
    // fixed: 'left',
    // },
    {
      label: '物业项目',
      prop: 'projectName',
      fixed: 'left',
      minWidth: '100px',
      showOverflowTooltip: true,
    },
    {
      label: '楼栋单元房间号',
      prop: 'roomFullName',
      fixed: 'left',
      minWidth: '120px',
      render: (h, { row }) => <span>{row.roomFullName ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '收费项',
      minWidth: '130px',
      render: (h, { row }) => <span>{row.productNames ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '车牌号',
      minWidth: '100px',
      render: (h, { row }) => <span>{row.chargeObjectName ?? '-'}</span>,
      showOverflowTooltip: true,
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
      label: '客户名称',
      prop: 'customerName',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.customerName) {
          return (
            <div>
              <span>{row.customerName}</span>&nbsp;
              <el-popover
                trigger="click"
                on-show={() => {
                  vm.$set(row, 'show', true);
                }}
              >
                {row.show ? (
                  <el-table data={[{ name: row.customerName, phone: row.customerMobile }]}>
                    <el-table-column width="130" show-overflow-tooltip property="name" label="客户名称"></el-table-column>
                    <el-table-column width="120" property="phone" label="手机号"></el-table-column>
                  </el-table>
                ) : null}

                <i class="el-icon-tickets pointer" slot="reference"></i>
              </el-popover>
            </div>
          );
        } else {
          return <div>-</div>;
        }
      },
    },
    {
      label: '客户身份',
      minWidth: '120px',
      render: (h, { row }) => <span>{row.customerType ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '车场名称',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.parkName ?? '-'}</span>,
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
      label: '退款金额',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.refundAmount ?? '-'}</span>,
    },
    {
      label: '缴费类型',
      minWidth: '100px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.businessTypeText || '-'}</span>,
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
      label: '交易流水号',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.externalTradeNo || '-'}</span>,
    },
    {
      label: '收款时间',
      minWidth: '170px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeTime ?? '-'}</span>,
    },
    {
      label: '作废状态',
      minWidth: '100px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        return <span>{VALID_STATUS[row.isValid]?.label ?? '-'}</span>;
      },
    },
    {
      label: '审核状态',
      minWidth: '100px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.checkStatus) {
          return <ElmBadge status={row.checkStatus === 'APPROVED' ? 'success' : ''} text={row.checkStatusText} />;
        }
        return <span>-</span>;
      },
    },
    {
      label: '备注',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.remark ?? '-'}</span>,
    },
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
          refund: (
            <el-button 
              type="text" 
              size="medium" 
              disabled={row.checkStatus !== 'APPROVED' || row.restAmount <= 0} 
              on-click={() => vm.$emit('action', 'refund', row)}
            >
              退款
            </el-button>
          ),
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
          update: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'update', row)}>
              修改备注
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
            <el-button
              type="text"
              size="medium"
              disabled={!row.isInvalidAvailable || row.isValid === false}
              on-click={() => vm.$emit('action', 'red', row)}
            >
              作废
            </el-button>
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
          collectionInvoicing: (
            <el-button
              type="text"
              size="medium"
              disabled={!row.isCanViewChargeReceipt}
              on-click={() => vm.$emit('action', 'collectionInvoicing', row)}
            >
              查看收款收据
            </el-button>
          ),
          refundInvoicing: (
            <el-button
              type="text"
              size="medium"
              disabled={!row.isCanViewRefundReceipt}
              on-click={() => vm.$emit('action', 'refundInvoicing', row)}
            >
              查看退款收据
            </el-button>
          ),
          receiptRemarkBtn: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'receiptRemark', row)}>
              收据摘要
            </el-button>
          ),
          log: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'log', row)}>
              日志
            </el-button>
          )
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
