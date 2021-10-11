import { OR_NUM } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '分摊方案名称',
    prop: 'name',
    width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊方案编码',
    prop: 'code',
    showOverflowTooltip: true,
    width: 170,
    // render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '分摊方式',
    // prop: 'typeText',
    render: (h, { row }) => <span>{row.typeText ?? '-'}</span>,
    width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '分摊基数类型',
    // prop: 'wayText',
    render: (h, { row }) => <span>{row.wayText ?? '-'}</span>,
    width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊值计入',
    prop: 'productName',
    showOverflowTooltip: true,
    width: 170,
  },
  {
    label: '是否生效',
    render: (h, { row }) => <span>{OR_NUM[row.isEnable]?.label ?? '-'}</span>,
  },
  {
    label: '最近修改时间',
    prop: 'updateTime',
    showOverflowTooltip: true,
    width: 170,
  },
  {
    label: '最近修改用户',
    prop: 'updateBy',
    showOverflowTooltip: true,
    // width: 140,
  },
];
