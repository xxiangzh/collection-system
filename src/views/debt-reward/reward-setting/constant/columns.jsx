let vm = null;
export const sendThis = (_this) => {
  vm = _this;
};

export const COLUMNS = [
  {
    label: '分润业务',
    prop: 'bizTypeText',
    showOverflowTooltip: true,
    fixed: 'left',
    width: 100,
  },
  {
    label: '分润方案编码',
    prop: 'clearCode',
    showOverflowTooltip: true,
    fixed: 'left',
    width: 150,
    render: (h, { row }) => (
      <el-button type="text" onClick={() => vm.$emit('action', 'view', row)}>
        {row.clearCode}
      </el-button>
    ),
  },
  {
    label: '方案级别',
    prop: 'billType',
    showOverflowTooltip: true,
    fixed: 'left',
    width: 80,
    render: (h, { row }) => <span>{row.billType === '1' ? '租户级' : row.billType === '2' ? '项目级' : ''}</span>,
  },
  {
    label: '分润方案名称',
    prop: 'clearName',
    showOverflowTooltip: true,
    fixed: 'left',
    minWidth: 150,
  },
  {
    label: '实时提现比例',
    prop: 'withdrawRate',
    showOverflowTooltip: true,
    fixed: 'left',
    width: 110,
    render: (h, { row }) => <span>{row.bizType === 'CLEAR' && row.withdrawRate != null ? `${row.withdrawRate}%` : '-'}</span>,
  },
  {
    label: '启用时间',
    prop: 'enabledTime',
    showOverflowTooltip: true,
    width: 100,
  },
  {
    label: '结束时间',
    prop: 'disabledTime',
    showOverflowTooltip: true,
    width: 100,
  },
  {
    label: '奖励类别',
    prop: 'clearType',
    showOverflowTooltip: true,
    width: 80,
    render: (h, { row }) => <span>{{ 1: '本金', 2: '违约金', 3: '订单金额', 12: '本金+违约金' }[row.clearType]}</span>,
  },
  {
    label: '条件字段',
    prop: 'conditionType',
    showOverflowTooltip: true,
    width: 80,
    render: (h, { row }) => (
      <span>{{ month: '计费月份', fee: '收费类别', orderDate: '订单日期', orderAmount: '订单金额' }[row.conditionType]}</span>
    ),
  },
  {
    label: '条件关系',
    prop: 'billMonthRange',
    showOverflowTooltip: true,
    width: 80,
    render: (h, { row }) => (
      <span>
        {row.conditionType === 'month' || row.conditionType === 'orderDate'
          ? row.billMonthRange === -1
            ? '早于'
            : row.billMonthRange === 0
            ? '等于'
            : row.billMonthRange === 1
            ? '晚于'
            : row.billMonthRange === 2
            ? '范围于'
            : ''
          : row.conditionType === 'orderAmount'
          ? row.orderAmountRange === -1
            ? '小于'
            : row.orderAmountRange === 0
            ? '等于'
            : row.orderAmountRange === 1
            ? '大于'
            : row.orderAmountRange === 2
            ? '范围于'
            : ''
          : row.conditionType === 'fee'
          ? '等于'
          : ''}
      </span>
    ),
  },
  {
    label: '条件值',
    width: 'billMonth',
    showOverflowTooltip: true,
    minWidth: 200,
    render: (h, { row }) => (
      <span>
        {row.clearType === '1' || row.clearType === '12'
          ? row.conditionType === 'month'
            ? row.billMonth
            : row.conditionType === 'fee'
            ? row.billTypeList.map((i) => i.billName).join(',')
            : ''
          : row.clearType === '3'
          ? row.conditionType === 'orderDate'
            ? row.orderDate
            : row.orderAmount
          : '违约金'}
      </span>
    ),
  },
  {
    label: '欠款回收比例',
    prop: 'clearRate',
    showOverflowTooltip: true,
    width: 110,
  },
  {
    label: '计提点',
    prop: 'rewardRate',
    showOverflowTooltip: true,
    width: 80,
  },
  {
    label: '分配组织',
    prop: 'projectName',
    showOverflowTooltip: true,
    width: 80,
    render: (h, { row }) => <span>{row.projectDTOList.length || 0}</span>,
  },
  {
    label: '操作',
    prop: 'operation',
    width: 200,
    fixed: 'right',
    render: (h, { row }) => {
      const BTN_ARR = {
        update: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'update', row)} disabled={row.isEnabled}>
            修改
          </el-button>
        ),
        allocation: (
          <el-button
            type="text"
            size="medium"
            on-click={() => vm.$emit('action', 'allocation', row)}
            disabled={row.billType === '2'}
          >
            分配
          </el-button>
        ),
        enable: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'enable', row)}>
            {row.isEnabled ? '禁用' : '启用'}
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
        // delete: (
        //   <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'delete', row)} disabled={row.isEnabled}>
        //     删除
        //   </el-button>
        // ),
      };
      const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
      return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
    },
  },
];
