<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="收据摘要"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      label-width="80px"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="saveLoading">确认</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from './service/api';

  export default {
    name: 'DialogReceiptRemark',
    props: ['updateRow'],
    data() {
      return {
        dialogVisible: false,
        saveLoading: false,
        formData: {
          ref: null,
          data: {},
          rules: [],
          fieldList: [
            {
              label: '收据摘要',
              value: 'receiptRemark',
              type: 'input',
              el: {
                placeholder: this.$receiptDes.remark,
                type: 'textarea',
                rows: 4,
              },
            },
          ],
        },
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  this.saveLoading = true;
                  const params = {
                    receiptRemark: this.formData.data.receiptRemark,
                    serialNo: this.formData.data.no,
                  };
                  await Api.baseApi(params, 'updateReceiptRemark');
                  this.getTableData();
                  this.$message.success('操作成功');
                  this.handleClick('cancel');
                } catch (error) {
                  this.saveLoading = false;
                  console.log(error);
                }
              }
            });

            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.saveLoading = false;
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
        this.formData.data = { ...this.updateRow };
      });
    },
  };
</script>
