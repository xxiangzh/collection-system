import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '短信组合名称',
    prop: 'name',
    showOverflowTooltip: true,
  },
  {
    label: '短信组合编码',
    prop: 'code',
    showOverflowTooltip: true,
  },
  // {
  //   label: '发送周期',
  //   prop: 'sendCycle',
  //   showOverflowTooltip: true,
  // },
  {
    label: '模版数',
    prop: 'templateNum',
    showOverflowTooltip: true,
  },
  {
    label: '短链接有效期',
    prop: 'shortLinkValidity',
    showOverflowTooltip: true,
  },
  {
    label: '启用状态',
    render: (h, { row }) => {
      return <ElmBadge status={row.isEnabled ? 'success' : row.disableTime ? 'error' : ''} text={row.isEnabled ? '已启用' : row.disableTime ? '已禁用' : '未启用'} />;
    },
  },
  {
    label: '启用时间',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.enableTime || '-'}</span>;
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

export const UPDATE_LOGS_COLUMNS = [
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



