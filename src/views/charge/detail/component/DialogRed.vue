<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    append-to-body
  >
    <el-form :model="form" ref="form" label-width="55px">
      <el-form-item label="备注" prop="remark" :rules="[{ required: true, message: '请输入备注' }]">
        <el-input type="textarea" v-model="form.remark" />
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { handleSave } from '../service/interactors';

  export default {
    name: '',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        form: {
          remark: '',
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
              this.$refs.form.validate(async (valid) => {
                if (!valid) return;
                this.$set(this.dialogData.data, 'disabledRed', true);
                await handleSave(
                  {
                    ...this.form,
                    serialNo: this.dialogData.data.no,
                    type: 'REDHEDGE',
                  },
                  'set-red'
                );
                this.handleClick('cancel');
                // this.getTableData();
                this.$emit('action', 'search');
              });
            } catch (error) {
              this.$set(this.dialogData.data, 'disabledRed', undefined);
            } finally {
              this.$set(this.dialogData.data, 'disabledRed', undefined);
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
      });
    },
  };
</script>
