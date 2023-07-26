let vm = null;
export const sendThis = (_this) => {
  vm = _this;
};

export const COLUMNS = [
  {
    label: '分润方案编码',
    prop: 'clearCode',
    showOverflowTooltip: true,
  },
  {
    label: '方案级别',
    prop: 'billType',
    showOverflowTooltip: true,
    minWidth: 50,
    render: (h, { row }) => <span>{row.billType === '1' ? '租户级' : row.billType === '2' ? '项目级' : ''}</span>,
  },
  {
    label: '分润方案名称',
    prop: 'clearName',
    showOverflowTooltip: true,
  },
  {
    label: '奖励类别',
    prop: 'clearType',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.clearType === '1' ? '本金' : row.clearType === '2' ? '违约金' : ''}</span>,
  },
  {
    label: '启用时间',
    prop: 'enabledTime',
    showOverflowTooltip: true,
  },
  {
    label: '结束时间',
    prop: 'disabledTime',
    showOverflowTooltip: true,
  },
  {
    label: '条件关系',
    minWidth: 'billMonth',
    showOverflowTooltip: true,
  },
  {
    label: '条件值',
    prop: 'billMonthRange',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{
      row.clearType === '-1' ? '早于'
      : row.clearType === '0' ? '等于'
      : row.clearType === '1' ? '晚于'
      : row.clearType === '2' ? '范围于'
      : ''
    }</span>,

  },
  {
    label: '欠款回收比例',
    prop: 'clearRate',
    showOverflowTooltip: true,
  },
  {
    label: '计提点',
    prop: 'rewardRate',
    showOverflowTooltip: true,
  },
  {
    label: '分配组织',
    prop: 'projectName',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.projectDTOList.length || 0}</span>,
  },
  {
    label: '操作',
    minWidth: 120,
    fixed: 'right',
    render: (h, { row }) => {
      const BTN_ARR = {
        update: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'update', row)} disabled={row.isEnabled}>
            修改
          </el-button>
        ),
        allocation: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'allocation', row)} disabled={row.billType === '2'}>
            分配
          </el-button>
        ),
        enable: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'enable', row)}>
            { row.isEnabled ? '禁用' : '启用' }
          </el-button>
        ),
        rewardObject: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'rewardObject', row)}>
            奖励对象
          </el-button>
        ),
        detail: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
            分配详情
          </el-button>
        ),
        log: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'log', row)}>
            日志
          </el-button>
        ),
        delete: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'delete', row)} disabled={row.isEnabled}>
            删除
          </el-button>
        )
      }
      const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter(i => BTN_ARR[i]));
      return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
    },
  },
];
