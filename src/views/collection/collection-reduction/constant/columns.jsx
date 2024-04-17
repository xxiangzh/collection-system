import ElmBadge from '@/components/Elm-badge/index.vue';
import { strategyLevelList } from './enums';

export const COLUMNS = [
  {
    label: '减免策略名称',
    prop: 'name',
    showOverflowTooltip: true,
  },
  {
    label: '减免策略编码',
    prop: 'code',
    showOverflowTooltip: true,
  },
  {
    label: '适用范围',
    prop: 'strategyLevel',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{strategyLevelList[row.strategyLevel]?.label || '-'}</span>;
    },
  },
  {
    label: '启用时间',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.enabledTime || '-'}</span>;
    },
  },
  {
    label: '禁用时间',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.disableTime || '-'}</span>;
    },
  },
  {
    label: '启用状态',
    render: (h, { row }) => {
      return <ElmBadge status={row.isEnabled ? 'success' : row.enabledText === '已禁用' ? 'error' : ''} text={row.enabledText} />;
    },
  },
  {
    label: '分配状态',
    render: (h, { row }) => {
      return <ElmBadge status={row.isAssigned ? 'success' : ''} text={row.assignedText} />;
    },
  },
  // {
  //   label: '创建时间',
  //   prop: 'createTime',
  //   showOverflowTooltip: true,
  // },
  {
    label: '创建人',
    prop: 'createBy',
    showOverflowTooltip: true,
  },
];

export const UPDATE_LOGS_COLUMNS = [
  // {
  //   label: '修改字段',
  //   prop: 'fieldDesc',
  //   showOverflowTooltip: true,
  // },
  {
    label: '修改前值',
    prop: 'beforeOperation',
    showOverflowTooltip: true,
  },
  {
    label: '修改后值',
    prop: 'afterOperation',
    showOverflowTooltip: true,
  },
  {
    label: '修改人',
    prop: 'operator',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '修改时间',
    prop: 'createTime',
    width: 180,
  }
];

export const ASSIGN_LOGS_COLUMNS = [
  {
    label: '分配前项目',
    prop: 'beforeOperation',
    showOverflowTooltip: true,
  },
  {
    label: '分配后项目',
    prop: 'afterOperation',
    showOverflowTooltip: true,
  },
  {
    label: '分配人',
    prop: 'operator',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '分配时间',
    prop: 'createTime',
    width: 180,
  }
];

export const SWITCH_LOGS_COLUMNS = [
  {
    label: '策略名称',
    prop: 'name',
    showOverflowTooltip: true,
  },
  {
    label: '操作',
    prop: 'operation',
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'operator',
  },
  {
    label: '操作时间',
    prop: 'createTime',
    width: 180,
  }
];

