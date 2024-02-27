import { formatTime } from '@/utils/util';

export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
  },
  {
    type: 'index',
    label: '序号',
    width: 80,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.projectName || '-'}</span>;
    },
  },
  {
    label: '楼栋单元房间号',
    prop: 'code',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{`${row.buildingName || ''}${row.roomNo || ''}` || '-'}</span>;
    },
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.customerName || '-'}</span>;
    },
  },
  {
    label: '业主名称',
    prop: 'ownerName',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.ownerName || '-'}</span>;
    },
  },
  {
    label: '手机号',
    prop: 'mobile',
    showOverflowTooltip: true,
  },
  {
    label: '指定客户',
    render: (h, { row }) => {
      return <span>{row.targetFlag ? '是' : '否'}</span>;
    },
  },
  {
    label: '到期日',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.expirationDate ? formatTime(row.expirationDate, '{y}-{m}-{d}') : '-'}</span>;
    },
  },
  {
    label: '备注',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.comment || '-'}</span>;
    },
  },
  {
    label: '创建人',
    prop: 'createBy',
    showOverflowTooltip: true,
  },
  {
    label: '创建时间',
    width: 180,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.createTime || '-'}</span>;
    },
  },
];

export const CUSTOMER_SELECT_COLUMNS = [
  {
    type: 'radio',
    width: 50,
  },
  {
    title: '序号',
    type: 'seq',
    width: 50,
  },
  {
    title: '物业项目',
    field: 'projectName',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    title: '楼栋单元房间号',
    field: 'fullName',
    showOverflowTooltip: true,
  },
  {
    title: '客户名称',
    field: 'customerName',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    title: '业主名称',
    field: 'ownerName',
    width: 120,
    showOverflowTooltip: true,
  },
];
