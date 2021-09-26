// import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '分摊方案名称',
    prop: 'projectName',
    width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊方案编码',
    prop: 'receivableDate',
    showOverflowTooltip: true,
    width: 170,
    // render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '分摊方式',
    prop: 'receivableNo',
    width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '分摊基数类型',
    prop: 'no',
    width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊值计入',
    prop: 'receivableObjectNameNo',
    showOverflowTooltip: true,
    width: 170,
  },
  {
    label: '是否生效',
    prop: 'ownerName',
    showOverflowTooltip: true,
    width: 170,
  },
  {
    label: '最近修改时间',
    prop: 'productName',
    showOverflowTooltip: true,
    width: 170,
  },
  {
    label: '最近修改用户',
    prop: 'receivableAmount',
    showOverflowTooltip: true,
    // width: 140,
  },
];
