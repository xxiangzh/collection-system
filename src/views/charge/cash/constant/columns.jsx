import ElmBadge from '@/components/Elm-badge/index.vue';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      type: 'selection',
      width: '50px',
    },
    {
      label: '物业项目',
      prop: 'projectName',
      showOverflowTooltip: true,
    },
    {
      label: '业务单据号',
      prop: 'closeMonthPeriod',
      showOverflowTooltip: true,
    },
    {
      label: '收款类型',
      prop: 'periodStartTime',
      showOverflowTooltip: true,
    },
    {
      label: '收费项',
      // prop: 'periodEndTime',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        return (
          <div>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
              详情
            </el-button>
          </div>
        );
      },
    },
    {
      label: '收费对象',
      prop: 'status',
      showOverflowTooltip: true,
    },
    {
      label: '客户名称',
      prop: 'closeTime',
      showOverflowTooltip: true,
    },
    {
      label: '手机号',
      prop: 'updateBy',
      showOverflowTooltip: true,
    },
    {
      label: '实收金额',
      prop: 'updateBy',
      showOverflowTooltip: true,
    },
    {
      label: '收款人员',
      prop: 'updateBy',
      showOverflowTooltip: true,
    },
    {
      label: '审核状态',
      prop: 'updateBy',
      showOverflowTooltip: true,
      render: (h, { row }) => (
        <ElmBadge status={row.contractStatus === 'SIGNED' ? 'success' : ''} text={row.contractStatusText} />
      ),
    },
    {
      label: '收款时间',
      prop: 'updateBy',
      showOverflowTooltip: true,
    },
    {
      label: '备注',
      prop: 'updateBy',
      showOverflowTooltip: true,
    },
    {
      label: '操作',
      width: 120,
      fixed: 'right',
      render: (h, { row }) => {
        return (
          <div>
            <el-button type="text" size="medium" disabled={false} on-click={() => vm.$emit('action', 'examine', row)}>
              审核
            </el-button>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'logs', row)}>
              日志
            </el-button>
          </div>
        );
      },
    },
  ],
};

export const COLUMNS_LOG = [
  {
    type: 'index',
    label: '序号',
    width: 80,
  },
  {
    label: '操作摘要',
    prop: 'operation',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '具体内容',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'operator',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
