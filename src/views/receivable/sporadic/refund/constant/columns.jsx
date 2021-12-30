import { formatTime } from '@/utils/util.js';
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
      prop: 'projectName',
      width: 130,
      fixed: 'left',
      showOverflowTooltip: true,
    },
    {
      label: '业务单据号',
      width: 130,
      render: (h, { row }) => <span>{row.no || '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '收费详情',
      prop: 'businessTypeText',
      width: 130,
      render: (h, { row }) => {
        return (
          <div>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
              查看详情
            </el-button>
          </div>
        );
      },
    },
    {
      label: '收费对象',
      fixed: 'left',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeObjectName || '-'}</span>,
    },
    {
      label: '客户名称',
      fixed: 'left',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerName || '-'}</span>,
    },
    {
      label: '手机号',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerMobile || '-'}</span>,
    },
    {
      label: '实收金额',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.collectAmount || '-'}</span>,
    },
    {
      label: '退款金额',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.amount || '-'}</span>,
    },
    {
      label: '付款方式',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.payChannelText || '-'}</span>,
    },
    {
      label: '收款人员',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.penalMoney || '-'}</span>,
    },
    {
      label: '审核状态',
      width: '120px',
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
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.refundTime || '-'}</span>,
    },
    {
      label: '月结月份',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{formatTime(row.closeMonth, '{y}-{m}')}</span>,
    },
    {
      label: '备注',
      width: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.remark || '-'}</span>,
    },
    {
      label: '操作',
      width: 100,
      fixed: 'right',
      render: (h, { row }) => {
        return (
          <div>
            <el-button
              type="text"
              size="medium"
              disabled={row.checkStatus !== 'NOAPPROVE'}
              on-click={() => vm.$emit('action', 'withdraw', row)}
            >
              撤回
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
export const COLUMNS_DETAIL = [
  {
    label: '序号',
    prop: 'operation',
    showOverflowTooltip: true,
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
