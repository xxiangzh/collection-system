<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="440px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      label-width="100px"
      inline
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { FIELD_LIST_CHECK } from '../constant/fields.jsx';
  import Api from '../service/api';

  export default {
    name: 'DialogCheck',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        form: {},
        formData: {
          ref: null,
          fieldList: FIELD_LIST_CHECK,
          rules: [],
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
              await Api.baseApi(
                {
                  isQueryReceipt: true,
                  remark: this.form.remark,
                  serialNo: this.form.no,
                },
                'confirmRefund'
              );
              this.getTableData();
              this.$message.success('操作成功');
              this.handleClick('cancel');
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
        this.form = { ...this.dialogData.data, remark: '' };
      });
    },
  };
</script>
