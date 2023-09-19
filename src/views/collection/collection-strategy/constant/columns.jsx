import ElmBadge from '@/components/Elm-badge/index.vue';
import { collectionStrategyTypes } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '催收策略名称',
    prop: 'name',
    width: 140,
    showOverflowTooltip: true,
    fixed: 'left'
  },
  {
    label: '催收策略编码',
    prop: 'code',
    showOverflowTooltip: true,
  },
  {
    label: '催收策略类型',
    prop: 'type',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{collectionStrategyTypes[row.type]?.label}</span>;
    },
  },
  {
    label: '启用时间',
    width: 180,
    render: (h, { row }) => {
      return <span>{row.enableTime || '-'}</span>;
    },
  },
  {
    label: '禁用时间',
    width: 180,
    render: (h, { row }) => {
      return <span>{row.disableTime || '-'}</span>;
    },
  },
  // {
  //   label: '催收行为',
  //   prop: 'collectBehaviorText',
  //   showOverflowTooltip: true,
  // },
  {
    label: '启用状态',
    render: (h, { row }) => {
      return <ElmBadge status={row.isEnabled ? 'success' : row.enabledText === '已禁用' ? 'error' : ''} text={row.enabledText} />;
    },
  },
  {
    label: '分配状态',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <ElmBadge status={row.isAssigned ? 'success' : ''} text={row.assignedText} />;
    },
  },
  // {
  //   label: '创建时间',
  //   prop: 'createTime',
  //   width: 180,
  //   showOverflowTooltip: true,
  // },
  {
    label: '创建人',
    prop: 'createBy',
    width: 140,
    showOverflowTooltip: true,
  }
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
    label: '操作',
    prop: 'operation',
    showOverflowTooltip: true,
  },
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
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    width: 180,
  }
];

export const CANCEL_DISTRIBUTE_COLUMNS = [
  {
    type: 'selection',
    width: '55px',
  },
  {
    label: '物业项目',
    prop: 'projectName',
  },
  {
    label: '房间号',
    prop: 'fullName',
  },
]