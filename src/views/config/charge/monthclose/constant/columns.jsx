import { formatTime } from '@/utils/util';

export const COLUMNS = [
  {
    label: '1月',
    title: '一月',
    month: 1,
    prop: 'janCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '2月',
    title: '二月',
    month: 2,
    prop: 'febCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '3月',
    title: '三月',
    month: 3,
    prop: 'marCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '4月',
    title: '四月',
    month: 4,
    prop: 'aprCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '5月',
    title: '五月',
    month: 5,
    prop: 'mayCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '6月',
    title: '六月',
    month: 6,
    prop: 'junCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '7月',
    title: '七月',
    month: 7,
    prop: 'julCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '8月',
    title: '八月',
    month: 8,
    prop: 'augCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '9月',
    title: '九月',
    month: 9,
    prop: 'sepCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '10月',
    title: '十月',
    month: 10,
    prop: 'octCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '11月',
    title: '十一月',
    month: 11,
    prop: 'novCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  {
    label: '12月',
    title: '十二月',
    month: 12,
    prop: 'decCloseTime',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <div><span>{formatTime(row[column.property], `{d}日 `)}</span>{formatTime(row[column.property], `{h}:{i}:{s}`)}</div>
  },
  
]