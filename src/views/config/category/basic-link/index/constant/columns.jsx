import { customerStatusList, OR, customerTypeList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '计费对象类型',
    prop: 'chargeObjectText',
  },
  {
    label: '计费对象',
    prop: 'chargeObjectNo',
    showOverflowTooltip: true,
  },
  {
    label: '门牌号',
    prop: 'streetNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '客户状态',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{customerStatusList[row.customerStatus]?.label || '-'}</span>,
  },
  {
    label: '客户类型',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{customerTypeList[row.customerType]?.label || '-'}</span>,
  },
  {
    label: '是否计费客户',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{OR[row.isCustomer]?.label || '-'}</span>,
  },
  {
    label: '关联类型',
    prop: 'relationTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '最近修改时间',
    prop: 'updateTime',
    showOverflowTooltip: true,
  },
  {
    label: '最近修改人',
    prop: 'updateBy',
    showOverflowTooltip: true,
  },
];
