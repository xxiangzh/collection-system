// import { formatTime } from '@/utils/util.js';
import { customerStatusList } from '@/enums/commonEnum';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      type: 'selection',
      width: '40px',
      reserveSelection: true,
    },
    {
      label: '物业项目',
      prop: 'projectName',
      minWidth: 120,
      fixed: 'left',
      showOverflowTooltip: true,
    },
    {
      label: '计费对象',
      minWidth: 120,
      fixed: 'left',
      prop: 'chargeObjectName',
      showOverflowTooltip: true,
    },
    {
      label: '客户名称',
      prop: 'customerName',
      minWidth: 130,
      showOverflowTooltip: true,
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
      label: '缴费通知单号',
      prop: 'paymentNoticeNo',
      minWidth: 200,
      // render: (h, { row }) => {
      //   return (
      //     <el-button type="text" size="medium" onClick={() => vm.$emit('action', 'detail', row)}>
      //       {row.paymentNoticeNo || ''}
      //     </el-button>
      //   );
      // },
      showOverflowTooltip: true,
    },
    {
      label: '账期',
      prop: 'periodTypeText',
      minWidth: 80,
      showOverflowTooltip: true,
    },
    // {
    //   label: '账单日',
    //   minWidth: 120,
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => <span>{formatTime(row.orderDate, '{y}-{m}-{d}')}</span>,
    // },
    {
      label: '应收月份',
      prop: 'receivableMonth',
      minWidth: 100,
      showOverflowTooltip: true,
    },
    {
      label: '往期欠款',
      prop: 'priorPeriodArrears',
      minWidth: 100,
      showOverflowTooltip: true,
    },
    {
      label: '往期预收',
      prop: 'priorPeriodReceipts',
      minWidth: 100,
      showOverflowTooltip: true,
    },
    {
      label: '本期金额',
      prop: 'curPeriodAmount',
      minWidth: 100,
      showOverflowTooltip: true,
    },
    // {
    //   label: '本期应缴',
    //   prop: 'curPeriodPayableAmount',
    //   minWidth: 100,
    //   showOverflowTooltip: true,
    // },
    {
      label: '违约金',
      prop: 'penal',
      minWidth: 100,
      showOverflowTooltip: true,
    },
    // {
    //   label: '推送/打印次数',
    //   prop: 'count',
    //   minWidth: 120,
    //   showOverflowTooltip: true,
    // },
    {
      label: '生成时间',
      prop: 'generationTime',
      minWidth: 160,
      showOverflowTooltip: true,
    },
    // {
    //   label: '缴费状态',
    //   prop: 'payStatusText',
    //   minWidth: 160,
    //   showOverflowTooltip: true,
    // },
    {
      label: '本期应缴',
      prop: 'curPeriodPayableAmount',
      minWidth: 120,
      showOverflowTooltip: true,
    },
    // {
    //   label: '生成方式',
    //   prop: 'generationTypeText',
    //   minWidth: 120,
    //   showOverflowTooltip: true,
    // },
    {
      label: '操作',
      minWidth: 150,
      fixed: 'right',
      render: (h, { row }) => {
        const BTN_ARR = {
          preview: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'preview', row)}>
              预览
            </el-button>
          ),
          print: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'print', row)}>
              打印
            </el-button>
          ),
          pushNotice: (
            <el-button type="text" disabled={!row.pushFlag} size="medium" on-click={() => vm.paymentNoticePushFn(row)}>
              推送
            </el-button>
          )
        }
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter(i => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
      },
    },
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
