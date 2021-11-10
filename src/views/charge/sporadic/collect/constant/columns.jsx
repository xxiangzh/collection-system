import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '单据类型',
    prop: 'projectName',
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元房间号',
    prop: 'buildFloorRoom',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    prop: 'receivableId',
    showOverflowTooltip: true,
  },
  {
    label: '月结月份',
    prop: 'receivableDate',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '收款单号',
    prop: 'receivableId',
    showOverflowTooltip: true,
  },
  {
    label: '收款金额',
    prop: 'ownerName',
    showOverflowTooltip: true,
  },
  {
    label: '收款时间',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '收据号',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '开票状态',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '发票号码',
    prop: 'penalDayNumber',
    showOverflowTooltip: true,
  },
  {
    label: '发票代码',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '收款人',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '收款渠道',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '资金管理方式',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '支付机构',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '收款账户',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '可退金额',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '可调金额',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
  {
    label: '收款备注',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
];
