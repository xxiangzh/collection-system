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
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '业务单据号',
      prop: 'buildFloorRoom',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '收费类别',
      prop: 'buildFloorRoom',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '收费项',
      prop: 'customerName',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '计价方案',
      prop: 'receivableId',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '收费对象',
      prop: 'receivableDate',
      fixed: 'left',
      width: '120',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
    },
    {
      label: '客户名称',
      fixed: 'left',
      width: '120',
      prop: 'receivableId',
      showOverflowTooltip: true,
    },
    {
      label: '手机号',
      prop: 'ownerName',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '实收金额',
      prop: 'customerName',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '付款方式',
      prop: 'productName',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '审核状态',
      prop: 'amount',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '收款时间',
      prop: 'penalDayNumber',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '月结月份',
      prop: 'penalMoney',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '备注',
      prop: 'penalMoney',
      width: '120',
      showOverflowTooltip: true,
    },
    {
      label: '操作',
      width: 100,
      prop: 'name',
      fixed: 'right',
      render: (h, { row }) => {
        return (
          <div>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'refund', row)}>
              退款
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
