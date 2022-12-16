export const COLUMNS = [
  {
    label: '序号',
    type: 'index',
    fixed: 'left',
    width: 60,
    showOverflowTooltip: true,
  },
  {
    label: '合同名称',
    prop: 'contractName',
    fixed: 'left',
    width: 200,
    showOverflowTooltip: true,
  },
  {
    label: '甲方',
    prop: 'partaCompanyName',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    width: 200,
    showOverflowTooltip: true,
  },
  {
    label: '物业信息',
    prop: 'chargeObjectNames',
    width: 200,
    showOverflowTooltip: true,
  },
  {
    label: '乙方',
    prop: 'renterName',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '所属行业',
    prop: 'renterIndustryText',
    width: 140,
    showOverflowTooltip: true,
  },
  // {
  //   label: '自动续约',
  //   prop: 'isAutoRenew',
  //   width: 140,
  //   render: (h, { row }) => <div>{ row.isAutoRenew ? '是' : '否' }</div>,
  //   showOverflowTooltip: true,
  // },
  {
    label: '合同状态',
    prop: 'contractStatusText',
    width: 140,
    showOverflowTooltip: true,
  },
  // {
  //   label: '审核状态',
  //   prop: 'checkStatusText',
  //   width: 140,
  //   showOverflowTooltip: true,
  //   render: (h, { row }) => <div>{ row.checkStatusText }</div>,
  // },
  {
    label: '起止日期',
    width: 200,
    render: (h, { row }) => <div>{ `${row.startDate?.split(' ')[0]} ~ ${row.endDate.split(' ')[0]}` }</div>,
    showOverflowTooltip: true,
  },
  {
    label: '签订日期',
    prop: 'agreeDate',
    width: 140,
    render: (h, { row }) => <div>{ row.agreeDate?.split(' ')[0] }</div>,
    showOverflowTooltip: true,
  },
  {
    label: '创建人',
    prop: 'createBy',
    showOverflowTooltip: true,
  },
];

export const LOGS_COLUMNS = [
  {
    label: '序号',
    type: 'index',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '操作摘要',
    prop: 'operation',
    showOverflowTooltip: true,
  },
  {
    label: '具体内容',
    prop: 'description',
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
    showOverflowTooltip: true,
  },
]

export const REVISIONS_COLUMNS = [
  {
    label: '序号',
    type: 'index',
    width: 140,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'confirmTime',
    showOverflowTooltip: true,
  },
]
