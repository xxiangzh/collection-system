<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-position="left"
      label-width="auto"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { fetch } from '../service/interactors';

  export default {
    name: 'DialogPrint',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        listTypeInfo: {
          contractIdListAll: {},
        },
        // 表单数据
        formData: {
          ref: null,
          data: {
            contractIdList: [],
          },
          rules: {},
          fieldList: [
            {
              label: '合同名称',
              value: 'contractIdList',
              type: 'select',
              list: 'contractIdListAll',
              required: true,
              defaultProps: {
                label: 'labelName',
                value: 'contractId',
              },
              el: {
                multiple: true,
                clearable: true,
                filterable: true,
                'collapse-tags': true,
                placeholder: '请选择需套打的合同（多选）',
                class: 'wid_310',
              },
            },
          ],
        },
      };
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              const params = this.formData.data;
              const urls = this.$router.resolve({
                name: 'template',
                query: {
                  params: JSON.stringify(params),
                  type: 'PAYMENT_NOTICE',
                  title: '收费通知单',
                  autoPrint: true,
                  batchPrint: true,
                  api: 'contractNoticeBatchPrint',
                },
              });
              if (this.formData.data.contractIdList.length > 1) {
                const printNum = this.formData.data.contractIdList.length;
                const text = `批量打印${printNum || 'x'}份${printNum >= 100 ? '，可能等待时间较长' : ''}`;
                this.$confirm(text, '确认', {
                  customClass: 'danger-msg',
                  center: true,
                })
                  .then(async () => {
                    this.handleClick('cancel');
                    window.open(urls.href, '_blank');
                  })
                  .catch(() => {});
              } else {
                this.handleClick('cancel');
                window.open(urls.href, '_blank');
              }
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        const [multiList, rentList] = await Promise.all([fetch({}, 'multiList'), fetch({}, 'rentList')]);
        this.listTypeInfo.contractIdListAll = [...multiList, ...rentList].map((item) => {
          const { contractName, contractNo } = item;
          return {
            ...item,
            labelName: `${contractName} (${contractNo})`,
          };
        });
      });
    },
  };
</script>
<style scoped>
  ::v-deep .elm-form .el-form-item__content .el-select.wid_310 {
    width: 310px;
  }
</style>
