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
    <el-form :model="data" ref="form" label-width="55px">
      <el-form-item label="备注" prop="remark" :rules="[{ required: true, message: '请输入备注' }]">
        <el-input type="textarea" v-model="data.remark" />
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
        dialogVisible: true,
        data: {},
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
                await handleSave(
                  this.dialogData.data.map((item) => ({
                    serialNo: item.no,
                    remark: this.data.remark,
                  })),
                  'invalidConfirmBatch',
                  {}
                );
                this.$emit('action', 'search');
                this.$emit('input', false);
              });
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style scoped lang="scss"></style>
