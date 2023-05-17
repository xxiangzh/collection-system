import { OR } from '@/enums/commonEnum';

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
      title: '减免本月违约金',
      field: 'deductionFlag',
      render: (h, { row }) => (
        <span>{OR[row.deductionFlag == null && row.changeFlag != null ? false : row.deductionFlag]?.label ?? '-'}</span>
      ),
    },
    {
      title: '分配',
      field: 'projects',
    },
    {
      title: '操作',
      fixed: 'right',
      width: 170,
      render: (h, { row }) => {
        const BTN_ARR = {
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
