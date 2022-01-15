import { formatTime } from '@/utils/util.js';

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
      width: 120,
      fixed: 'left',
      showOverflowTooltip: true,
    },
    {
      label: '收费对象',
      width: 120,
      fixed: 'left',
      prop: 'chargeObjectName',
      showOverflowTooltip: true,
    },
    {
      label: '客户名称',
      prop: 'userName',
      width: 120,
      showOverflowTooltip: true,
    },
    {
      label: '缴费通知单号',
      prop: 'paymentNoticeNo',
      width: 270,
      render: (h, { row }) => {
        return (
          <el-button type="text" size="medium" onClick={() => vm.$emit('action', 'detail', row)}>
            {row.paymentNoticeNo || ''}
          </el-button>
        );
      },
      showOverflowTooltip: true,
    },
    {
      label: '账期',
      prop: 'periodTypeText',
      width: 80,
      showOverflowTooltip: true,
    },
    {
      label: '账单日',
      prop: 'orderDate',
      width: 120,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{formatTime(row.orderDate, '{y}-{m}-{d}')}</span>,
    },
    {
      label: '应收月份',
      prop: 'receivableMonths',
      width: 100,
      showOverflowTooltip: true,
    },
    {
      label: '往期欠款',
      prop: 'priorPeriodArrears',
      width: 100,
      showOverflowTooltip: true,
    },
    {
      label: '往期预收',
      prop: 'priorPeriodReceipts',
      width: 100,
      showOverflowTooltip: true,
    },
    {
      label: '本期金额',
      prop: 'curPeriodAmount',
      width: 100,
      showOverflowTooltip: true,
    },
    // {
    //   label: '本期应缴',
    //   prop: 'curPeriodPayableAmount',
    //   width: 100,
    //   showOverflowTooltip: true,
    // },
    {
      label: '违约金',
      prop: 'penal',
      width: 100,
      showOverflowTooltip: true,
    },
    // {
    //   label: '推送/打印次数',
    //   prop: 'count',
    //   width: 120,
    //   showOverflowTooltip: true,
    // },
    {
      label: '生成时间',
      prop: 'generationTime',
      width: 160,
      showOverflowTooltip: true,
    },
    // {
    //   label: '缴费状态',
    //   prop: 'payStatusText',
    //   width: 160,
    //   showOverflowTooltip: true,
    // },
    {
      label: '本期应缴',
      prop: 'totalPayable',
      width: 120,
      showOverflowTooltip: true,
    },
    // {
    //   label: '生成方式',
    //   prop: 'generationTypeText',
    //   width: 120,
    //   showOverflowTooltip: true,
    // },
    // {
    //   label: '操作',
    //   width: 150,
    //   fixed: 'right',
    //   render: (h, { row }) => {
    //     return (
    //       // <el-button type="text" size="medium" on-click={() => this.$emit('action', 'preview', row)}>
    //       //   预览
    //       // </el-button>
    //       <div>
    //         <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'print', row)}>
    //           打印
    //         </el-button>
    //       </div>
    //     );
    //   },
    // },
  ],
};

export const COLUMNS_DETAIL = [
  {
    type: 'index',
    label: '序号',
    width: 80,
  },
  {
    label: '收费项',
    prop: 'productName',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    minWidth: 150,
    render: (h, { row }) => <span>{row.receivableMonth || '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '单价',
    prop: 'price',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '计量',
    prop: 'quantity',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '违约金额',
    prop: 'penalAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '应收金额(元）',
    prop: 'amount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '支付金额（元）',
    prop: 'payAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '未支付金额（元）',
    prop: 'balanceAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
