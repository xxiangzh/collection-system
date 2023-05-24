
import { customerStatusList } from '@/enums/commonEnum';
import dayjs from 'dayjs';
import { formatTime, multipliedByHundred } from '@/utils/util.js';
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
      minWidth: 50,
    },
    {
      label: '违约金明细编码',
      prop: 'penalCode',
      minWidth: '150',
      fixed: 'left',
      showOverflowTooltip: true,
    },
    {
      label: '物业项目',
      prop: 'projectName',
      fixed: 'left',
      minWidth: '130',
      showOverflowTooltip: true,
    },
    {
      label: '计费对象',
      fixed: 'left',
      minWidth: '130',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeObjectName || '-'}</span>,
    },
    {
      label: '楼栋单元',
      prop: 'buildingName',
      minWidth: '100',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.buildingName || '-'}</span>,
    },
    {
      label: '客户名称',
      minWidth: '130',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerName || '-'}</span>,
    },
    // {
    //   label: '客户状态',
    //   minWidth: '120',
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
      label: '应收月份',
      minWidth: '100',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.receivableMonth}</span>,
      // render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
    },
    {
      label: '收费项',
      minWidth: '130',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.productName || '-'}</span>,
    },
    {
      label: '基本费',
      minWidth: '100',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.amount || '-'}</span>,
    },
    {
      label: '开始时间',
      minWidth: '90',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.startDate ? `${formatTime(row.startDate, '{y}-{m}-{d}')}` : '-'}</span>,
    },
    {
      label: '终止时间',
      // prop: 'penalDayNumber',
      minWidth: '90',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.endDate ? `${formatTime(row.endDate, '{y}-{m}-{d}')}` : '至今'}</span>,
    },
    {
      label: '违约天数',
      minWidth: '90',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.penalDayNumber || '-'}</span>,
    },
    {
      label: '违约金额',
      minWidth: '100',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (!row.penalAmount) {
          return <span>-</span>;
        }
        return (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
            {row.penalAmount}
          </el-button>
        );
      },
    },
    {
      label: '调整金额',
      minWidth: '100',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.deductionAmount || '-'}</span>,
    },
    {
      label: '实际应缴',
      minWidth: '100',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.actualPenalAmount || '-'}</span>,
    },
    // {
    //   label: '状态',
    //   minWidth: '90',
    //   render: (h, { row }) => {
    //     return (
    //       <ElmBadge
    //         status={`${row.penalStatus}` === '1' ? 'success' : 'error'}
    //         text={`${row.penalStatus}` === '1' ? '已缴' : '未缴'}
    //       />
    //     );
    //   },
    // },
    {
      label: '操作',
      minWidth: '100',
      prop: 'name',
      fixed: 'right',
      render: (h, { row }) => {
        const BTN_ARR = {
          falsifyReduce: (
            <el-button
              type="text"
              size="medium"
              disabled={`${row.canReduce}` === '1' || `${row.penalStatus}` === '1'}
              on-click={() => vm.$emit('action', 'reduction', row)}
            >
              调整
            </el-button>
          ),
          log: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'log', row)}>
              日志
            </el-button>
          )
        };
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
    label: '基本费',
    prop: 'amount',
    minWidth: 130,
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    minWidth: 130,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.receivableMonth ? dayjs(row.receivableMonth).format('YYYY-MM') : '-'}</span>;
    },
  },
  {
    label: '违约金比例',
    prop: 'penalRatio',
    minWidth: 130,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.penalRatio !== undefined ? `${multipliedByHundred(row.penalRatio)}%` : '-'}</span>,
  },
  {
    label: '开始时间',
    prop: 'startDate',
    minWidth: 130,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.startDate ? dayjs(row.startDate).format('YYYY-MM-DD') : '-'}</span>;
    },
  },
  {
    label: '终止时间',
    prop: 'endDate',
    minWidth: 130,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.endDate ? dayjs(row.endDate).format('YYYY-MM-DD') : '-'}</span>;
    },
  },
  {
    label: '违约天数',
    prop: 'penalDayNumber',
    minWidth: 130,
    showOverflowTooltip: true,
  },
  {
    label: '违约金额',
    prop: 'penalAmount',
    minWidth: 130,
    showOverflowTooltip: true,
  },
];
export const COLUMNS_LOG = [
  {
    label: '序号',
    prop: 'seqNo',
    width: 80,
    showOverflowTooltip: true,
  },
  {
    label: '操作摘要',
    prop: 'summary',
    minWidth: 190,
    showOverflowTooltip: true,
  },
  {
    label: '具体内容',
    prop: 'content',
    width: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'operator',
    width: 100,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'operationTime',
    width: 150,
    showOverflowTooltip: true,
  },
];
