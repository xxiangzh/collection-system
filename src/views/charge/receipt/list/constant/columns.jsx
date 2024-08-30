import ElmBadge from '@/components/Elm-badge/index.vue';
import { useProject } from '@/hooks/event/useProject';
import { customerStatusList } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    type: 'selection',
    width: '40px',
    reserveSelection: true,
    selectable: (row) => row.isEnabled,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    fixed: 'left',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.projectName ?? useProject().projectName}</span>,
  },
  {
    label: '收据号',
    prop: 'no',
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '收据状态',
    prop: 'isEnabled',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <ElmBadge status={row.isEnabled ? 'success' : 'error'} text={row.isEnabled ? '已生效' : '已作废'} />;
    },
  },
  {
    label: '业务类型',
    prop: 'businessText',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productNames',
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    prop: 'chargeObjectName',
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
  // {
  //   label: '客户状态',
  //   showOverflowTooltip: true,
  //   render: (h, { row }) => <span>{customerStatusList[row.customerStatus]?.label || '-'}</span>,
  // },
  {
    label: '业主名称',
    prop: 'ownerName',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.ownerName || '-'}</span>,
  },
  {
    label: '业主状态',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{customerStatusList[row.ownerStatus]?.label || '-'}</span>,
  },
  {
    label: '手机号',
    prop: 'customerMobile',
    showOverflowTooltip: true,
  },
  {
    label: '实收金额',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.amount}</span>;
      // return <span>{row.payChannel === 'DEDUCT_BALANCE' && row.amount !== 0 ? -row.amount : row.amount}</span>;
    },
  },
  {
    label: '付款方式',
    prop: 'payChannelText',
    showOverflowTooltip: true,
  },
  {
    label: '收款人',
    prop: 'chargeEmployeeName',
    showOverflowTooltip: true,
  },
  {
    label: '生成时间',
    prop: 'createTime',
    showOverflowTooltip: true,
  },
  {
    label: '打印次数',
    prop: 'printCount',
    showOverflowTooltip: true,
  },
  // {
  //   label: '备注',
  //   prop: 'remark',
  //   showOverflowTooltip: true,
  // },
];

export const COLUMNS_PRODUCT = [
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '收据金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  // {
  //   label: '基本费',
  //   prop: 'amount',
  //   showOverflowTooltip: true,
  // },
  // {
  //   label: '违约金',
  //   prop: 'penal',
  //   showOverflowTooltip: true,
  // },
  // {
  //   label: '应收小计',
  //   prop: 'totalAmount',
  //   showOverflowTooltip: true,
  // },
];
