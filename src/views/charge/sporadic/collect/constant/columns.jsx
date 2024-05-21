import { formatTime } from '@/utils/util.js';
import ElmBadge from '@/components/Elm-badge/index.vue';
import { customerStatusList } from '@/enums/commonEnum';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};
export default {
  sendThis,
  columns: [
    {
      label: '物业项目',
      prop: 'projectName',
      fixed: 'left',
      minWidth: 120,
      showOverflowTooltip: true,
    },
    // {
    //   label: '收费详情',
    //   prop: 'businessTypeText',
    //   minWidth: 130,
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
      fixed: 'left',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeObjectName || '-'}</span>,
    },
    {
      label: '公区',
      fixed: 'left',
      minWidth: 90,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.publicAreaName || '-'}</span>,
    },
    {
      label: '楼栋单元',
      fixed: 'left',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.buildingName || '-'}</span>,
    },
    {
      label: '客户名称',
      fixed: 'left',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerName || '-'}</span>,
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
      label: '手机号',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerMobile || '-'}</span>,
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
      label: '实收金额',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.amount || '-'}</span>,
    },
    {
      label: '退款金额',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.refundAmount || '-'}</span>,
    },
    {
      label: '未退金额',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.restAmount || '-'}</span>,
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
      label: '审核状态',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        switch (row.checkStatus) {
          case 'NOAPPROVE':
            row.collectionStatusText = '';
            break;
          case 'APPROVED':
            row.collectionStatusText = 'success';
            break;
          case 'REJECTED':
            row.collectionStatusText = 'error';
            break;
          default:
            break;
        }
        return <ElmBadge status={row.collectionStatusText} text={row.checkStatusText} />;
      },
    },
    {
      label: '收款时间',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeTime || '-'}</span>,
    },
    {
      label: '作废状态',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.validStatusText ?? '-'}</span>,
    },
    // {
    //   label: '月结月份',
    //   minWidth: 130,
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => <span>{formatTime(row.closeMonth, '{y}-{m}')}</span>,
    // },
    {
      label: '业务月份',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.businessMonth || '-'}</span>,
    },
    {
      label: '备注',
      minWidth: 120,
      render: (h, { row }) => <span>{row.remark || '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '收据摘要',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.receiptRemark || '-'}</span>,
    },
    {
      label: '操作',
      minWidth: 220,
      fixed: 'right',
      render: (h, { row }) => {
        const store = vm.$store.state.menu?.buttonData || [];
        const btnCode = store[vm.$router.currentRoute.path]?.button || [];
        const BTN_ARR = {         
          detail: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
              详情
            </el-button>
          ),
          refund: (
            <el-button
              type="text"
              size="medium"
              disabled={
                (row.refundAmount || 0) * 1 >= row.amount * 1 ||
                (row.tempProductCount <= 0 && !btnCode.includes('REFUND_DEPOSIT')) || // 非押金退款只有非押金类的人才能退款
                row.isValid === false
              }
              on-click={() => vm.$emit('action', 'refund', row)}
            >
              退款
            </el-button>
          ),
          invoicing: (
            <el-button
              type="text"
              size="medium"
              on-click={() => vm.$emit('action', 'invoicing', row)}
            >
              查看收据
            </el-button>
          ),
          transferOtherRoom: (
            <el-button
              type="text"
              size="medium"
              disabled={
                (row.refundAmount || 0) * 1 >= row.amount * 1 ||
                (row.tempProductCount <= 0 && !btnCode.includes('TRANFER_OTHER_ROOM_DEPOSIT')) || // 非押金退款只有非押金类的人才能退款
                row.isValid === false
              }
              on-click={() => vm.$emit('action', 'transferOtherRoom', row)}
            >
              转其他房间
            </el-button>
          ),
          update: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'update', row)}>
              修改备注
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
        }
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter(i => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
      },
    },
  ],
  sporadicColumns: [
    {
      label: '序号',
      type: 'index',
      width: 50,
    },
    {
      label: '计价方案',
      render: (h, { row }) => {
        return <span>{row.productRuleName || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '收费类别',
      render: (h, { row }) => {
        return <span>{row.categoryName || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '收费项',
      render: (h, { row }) => {
        return <span>{row.productName || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '计价方式',
      render: (h, { row }) => {
        return <span>{row.valuationTypeText || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '单价',
      render: (h, { row }) => {
        return <span>{row.price || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '最低收费',
      render: (h, { row }) => {
        return <span>{row.minAmount || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '数量',
      render: (h, { row }) => {
        return <span>{row.minAmount || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '参考金额',
      render: (h, { row }) => {
        return <span>{row.minAmount || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '实收金额',
      render: (h, { row }) => {
        return <span>{row.minAmount || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '备注',
      render: (h, { row }) => {
        return <span>{row.minAmount || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
    {
      label: '操作',
      render: (h, { row }) => {
        return <span>{row.minAmount || '-'}</span>;
      },
      showOverflowTooltip: true,
    },
  ],
};

export const COLUMNS_SPORADIC_LIST = [
  {
    type: 'selection',
    width: 50,
  },
  {
    label: '计价方案',
    showOverflowTooltip: true,
    render: (h, params) => {
      return h('span', {}, params.row.name ?? '-');
    },
  },
  {
    label: '收费类别',
    showOverflowTooltip: true,
    render: (h, params) => {
      return h('span', {}, params.row.categoryName ?? '-');
    },
  },
  {
    label: '收费项',
    showOverflowTooltip: true,
    render: (h, params) => {
      return h('span', {}, params.row.productName ?? '-');
    },
  },
  {
    label: '计价方式',
    showOverflowTooltip: true,
    render: (h, params) => {
      return h('span', {}, params.row.valuationTypeText ?? '-');
    },
  },
  {
    label: '单价',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return h('span', {}, row.price ?? '-');
    },
  },
  {
    label: '最低收费',
    showOverflowTooltip: true,
    render: (h, params) => {
      return h('span', {}, params.row.minAmount ?? '-');
    },
  },
  {
    label: '是否浮动',
    showOverflowTooltip: true,
    render: (h, params) => {
      return h('span', {}, params.row.isFloat ? '是' : '否');
    },
  },
  {
    label: '浮动方式',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.floatTypeText || '-'}</span>;
    },
  },
  {
    label: '浮动下限',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.floatLowLimit || '-'}</span>;
    },
  },
  {
    label: '浮动上限',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.floatUpLimit || '-'}</span>;
    },
  },
  {
    label: '是否开票',
    showOverflowTooltip: true,
    render: (h, params) => {
      return h('span', {}, params.row.isOpenInvoice ? '是' : '否');
    },
  },
  {
    label: '税率',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.taxRate || '-'}</span>;
    },
  },
  {
    label: '备注',
    showOverflowTooltip: true,
    render: (h, params) => {
      return h('span', {}, params.row.description);
    },
  },
];

export const COLUMNS_DETAIL = [
  {
    label: '序号',
    width: 50,
    type: 'index',
  },
  {
    label: '计价方案',
    prop: 'ruleName',
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    prop: 'categoryName',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '计价方式',
    prop: 'valuationTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '单价',
    prop: 'price',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return row.valuationType === 'LADDER' ? (
        <span>
          {JSON.parse(row.ladderPrice || '[]')
            .map((item) => item.price)
            .join(',')}
        </span>
      ) : (
        <span>{row.price}</span>
      );
    },
  },
  {
    label: '最低收费',
    prop: 'minAmount',
    showOverflowTooltip: true,
  },
  {
    label: '数量',
    prop: 'quantity',
    showOverflowTooltip: true,
  },
  {
    label: '参考金额',
    prop: 'calAmount',
    showOverflowTooltip: true,
  },
  {
    label: '实收金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '备注',
    prop: 'description',
    showOverflowTooltip: true,
  },
];
