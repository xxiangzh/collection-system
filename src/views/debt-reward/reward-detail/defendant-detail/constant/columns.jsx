import { MAINTAIN_TYPE, ACTIVE_STATUS } from './index';

export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
  },
  {
    label: '序号',
    type: 'index',
    width: 60,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: '180px',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元',
    prop: 'buildingName',
    minWidth: '180px',
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    minWidth: '180px',
    prop: 'roomNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    minWidth: '180px',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '维护方式',
    minWidth: '120px',
    render: (h, { row }) => <span>{MAINTAIN_TYPE[row.type]?.label ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    minWidth: '110px',
    render: (h, { row }) => <span>{ACTIVE_STATUS[row.status]?.label ?? '-'}</span>,
    showOverflowTooltip: true,
  },
];

export const COLUMNS_LOG = [
  {
    label: '操作摘要',
    prop: 'operationType',
    minWidth: 200,
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'createBy',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    minWidth: 160,
    showOverflowTooltip: true,
  },
];
