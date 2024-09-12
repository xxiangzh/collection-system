
let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      title: '方案名称',
      field: 'name',
    },
    {
      title: '适用范围',
      field: 'scoreText',
    },
    {
      title: '月份规则',
      field: 'monthRuleText',
    },
    {
      title: '收费项规则',
      field: 'productRuleText',
    },
    {
      title: '违约金规则',
      field: 'penalRuleText',
    },
    {
      title: '分配',
      field: 'projects',
    },
    {
      title: '操作',
      fixed: 'right',
      width: 200,
      render: (h, { row }) => {
        const BTN_ARR = {
          detail: (
            <el-button type="text" size="medium" on-click={() => vm.handleTable('detail', row)}>
              查看
            </el-button>
          ),
          update: (
            <el-button
              disabled={row.isEnabled}
              type="text"
              size="medium"
              onClick={() => vm.handleTable('edit', row)}
            >
              修改
            </el-button>
          ),
          enable: (
            <el-button type="text" size="medium" onClick={() => vm.handleTable('seal', row)}>
              { row.isEnabled ? '封存' : '解除封存' }
            </el-button>
          ),
          delete: (
            <el-button
              disabled={row.isEnabled}
              type="text"
              size="medium"
              onClick={() => vm.handleTable('delete', row)}
            >
              删除
            </el-button>
          )
        }
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
      },
    },
  ],
};
