<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    :width="dialogData.width"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      label-width="55px"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="saveLoading"> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { handleMark } from '@/api/common';

  export default {
    name: '备注',
    props: ['dialogData'],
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
              label: '备注',
              value: 'remark',
              type: 'input',
              required: true,
              el: {
                type: 'textarea',
                placeholder: this.$receiptDes.summary,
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
            try {
              this.formData.ref.validate(async (valid) => {
                if (valid) {
                  this.saveLoading = true;
                  const params = {
                    remark: this.formData.data.remark,
                    serialNo: this.formData.data.no,
                  };
                  await handleMark(params);
                  this.getTableData();
                  this.$message.success('操作成功');
                  this.handleClick('cancel');
                }
              });
            } catch (error) {
              this.saveLoading = false;
              console.log(error);
            }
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
        this.formData.data = { ...this.dialogData.data };
      });
    },
  };
</script>
