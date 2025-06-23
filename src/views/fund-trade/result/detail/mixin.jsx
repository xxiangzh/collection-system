import Form from './component/Form.vue';
import Cancel from './component/Cancel.vue';

export default {
  data() {
    return {
      operationColumn: [
        {
          label: '操作',
          width: 190,
          fixed: 'right',
          render: (h, { row }) => {
            const BTN_ARR = {
              handle: (
                <el-button
                  type="text"
                  size="medium"
                  on-click={() => this.handleAction('handle', row)}
                  disabled={row.reconState !== 'TODO' || row.reconResult === 'AUTO' || row.reconResult === 'HAND'}
                >
                  人工处理
                </el-button>
              ),
              cancel: (
                <el-button
                  type="text"
                  size="medium"
                  on-click={() => this.handleAction('cancel', row)}
                  disabled={row.reconState !== 'SUCCESS' || row.reconResult === 'AUTO'}
                >
                  撤销
                </el-button>
              ),
              detail: (
                <el-button
                  type="text"
                  size="medium"
                  on-click={() => this.handleAction('detail', row)}
                  disabled={row.reconResult === 'AUTO'}
                >
                  处理详情
                </el-button>
              ),
            };
            const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
            return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
          },
        },
      ],
    };
  },
  methods: {
    handleAction(action, row) {
      let dialogVm;
      const on = {
        input() {
          dialogVm.handleClose();
        },
        refreshTable: () => {
          this.getTableData?.();
        },
      };
      switch (action) {
        case 'handle':
        case 'detail':
          const isEdit = action === 'handle';
          dialogVm = this.$showDialog(
            {
              render: (h) =>
                h(Form, {
                  props: { updateRow: row, isEdit },
                  ref: 'form',
                  on,
                }),
            },
            {
              dialogType: 'dialog',
              title: isEdit ? '人工处理' : '处理详情',
              width: '80%',
              minHeight: 300,
              onConfirmLoading: () => {
                return dialogVm?.$refs.contentComponent?.$refs.form?.handleClick('save');
              },
              confirmBtnText: '提交',
              cancelBtnText: '取消',
              showConfirmBtn: isEdit,
              showCancelBtn: isEdit,
            }
          );
          break;
        case 'cancel':
          dialogVm = this.$showDialog(
            {
              render: (h) =>
                h(Cancel, {
                  props: { updateRow: row },
                  ref: 'form',
                  on,
                }),
            },
            {
              dialogType: 'dialog',
              title: '撤销确认',
              width: '400px',
              minHeight: 90,
              onConfirmLoading: () => {
                return dialogVm?.$refs.contentComponent?.$refs.form?.handleClick('save');
              },
              confirmBtnText: '撤销',
              cancelBtnText: '再想想',
              showConfirmBtn: true,
              showCancelBtn: true,
            }
          );
          break;
        default:
          break;
      }
    },
  },
};
