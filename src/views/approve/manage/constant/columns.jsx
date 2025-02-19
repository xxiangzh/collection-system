import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    type: 'selection',
    width: 60,
  },
  // {
  //   label: '序号',
  //   type: 'index',
  //   width: '60px',
  //   showOverflowTooltip: true,
  // },
  {
    label: '序号',
    prop: 'id',
    minWidth: '80px',
    showOverflowTooltip: true,
  },
  {
    label: '系统',
    prop: 'appName',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '业务模块',
    prop: 'businessModuleText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '操作类型',
    prop: 'operatorTypeText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '对象',
    prop: 'operatorObjText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '审核状态',
    prop: 'approvalResultStatusText',
    minWidth: '120px',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return (
        <ElmBadge
          status={['warning', 'success', 'error', 'warning'][row.approvalResultStatus]}
          text={row.approvalResultStatusText}
        />
      );
    },
  },
  {
    label: '审核状态说明',
    prop: 'approvalResultMessage',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '发起人',
    prop: 'initiateBy',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '发起时间',
    minWidth: '160px',
    prop: 'initiateTime',
    showOverflowTooltip: true,
  },
  {
    label: '审批人',
    minWidth: '100px',
    prop: 'approvalBy',
    showOverflowTooltip: true,
  },
  {
    label: '审批时间',
    minWidth: '160px',
    prop: 'approvalTime',
    showOverflowTooltip: true,
  },
];
