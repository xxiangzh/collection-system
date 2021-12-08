import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '物业收费项目',
    prop: 'projectName',
    width: 120,
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元房间号',
    width: 120,
    prop: 'buildFloorRoom',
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
  {
    label: '本期应缴',
    prop: 'curPeriodPayableAmount',
    width: 100,
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penal',
    width: 100,
    showOverflowTooltip: true,
  },
  {
    label: '推送/打印次数',
    prop: 'count',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '生成时间',
    prop: 'generationTime',
    width: 160,
    showOverflowTooltip: true,
  },
  {
    label: '缴费状态',
    prop: 'payStatusText',
    width: 160,
    showOverflowTooltip: true,
    // render: (h, { row }) => (
    //   <span>{row.payStatus ? (row.payStatus === 0 ? '未缴清' : row.payStatus === 1 ? '已缴清' : '部分缴清') : '-'}</span>
    // ),
  },
  {
    label: '应缴合计',
    prop: 'totalPayable',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '生成方式',
    prop: 'generationTypeText',
    width: 120,
    showOverflowTooltip: true,
  },
];
