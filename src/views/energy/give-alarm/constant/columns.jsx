// import { OR } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '仪表分类',
    prop: 'meterType',
    minWidth: 90,
    showOverflowTooltip: true,
    render: (h, { row }) => (
      <span>
        {{
          户表: '收费（户表）',
          缴费表: '非收费（支付表）',
          公区表: '非收费（公区）',
          公摊表: '收费（分摊）',
        }[row.meterType] || row.meterType}
      </span>
    ),
  },
  {
    label: '仪表位置',
    prop: 'location',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元',
    minWidth: 130,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.buildingFloorName || '-'}</span>,
  },
  {
    label: '客户',
    minWidth: 80,
    render: (h, { row }) => <span>{row.customerName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '仪表倍率',
    minWidth: 80,
    prop: 'magnification',
    showOverflowTooltip: true,
  },
  {
    label: '是否分表',
    minWidth: 80,
    render: (h, { row }) => <span>{row.subMeterFlagText}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '上次读数',
    minWidth: 80,
    prop: 'lastTimeReading',
    showOverflowTooltip: true,
  },
  {
    label: '本次读数',
    minWidth: 80,
    prop: 'currentMonthReading',
    showOverflowTooltip: true,
  },
  {
    label: '用量',
    minWidth: 80,
    prop: 'usage',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.receivableMonth || '-'}</span>,
  },
  {
    label: '抄表次数',
    minWidth: 80,
    prop: 'readCount',
    showOverflowTooltip: true,
  },
  {
    label: '抄表时间',
    minWidth: 80,
    prop: 'readingTime',
    showOverflowTooltip: true,
  },
  {
    label: '抄表人',
    minWidth: 80,
    prop: 'readBy',
    showOverflowTooltip: true,
  },
];
