import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '物业收费项目',
    prop: 'projectName',
    // fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元房间号',
    prop: 'receivableObjectNameNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableDate',
    render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '子收费类别',
    prop: 'productName',
    render: (h, { row }) => <span>{row.productName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '违约基数',
    prop: 'amount',
    render: (h, { row }) => <span>{row.amount ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '违约天数',
    prop: 'penalDayNumber',
    render: (h, { row }) => <span>{row.penalDayNumber ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '违约时段',
    prop: 'startPenalDate',
    render: (h, { row }) => (
      <span>
        {row.startPenalDate ?? '-'}至{row.endPenalDate ?? '-'}
      </span>
    ),
    showOverflowTooltip: true,
  },
  {
    label: '违约金额',
    prop: 'penalMoney',
    showOverflowTooltip: true,
  },
];
