
let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      title: '收单机构',
      field: 'chargeOrgName',
    },
    {
      title: '系统收款方式',
      field: 'payWayText',
    },
    {
      title: '收款方式编码',
      field: 'code',
    },
    {
      title: '收款方式名称',
      field: 'name',
    },
    {
      title: '适用范围',
      field: 'applyProjectNames',
    },
    {
      title: '操作',
      fixed: 'right',
      width: 170,
      render: (h, { row }) => {
        const BTN_ARR = {
          update: (
            <el-button
              // disabled={row.isUsed}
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
              disabled={row.isUsed}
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
