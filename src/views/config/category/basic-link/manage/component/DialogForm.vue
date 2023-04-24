<template>
  <el-dialog
    title="批量处理收费项关联"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="442px"
    top="300px"
  >
    <el-form ref="form" :model="form" label-width="142px">
      <el-form-item label="收费项关联开始时间" prop="effectStartDate">
        <el-date-picker
          v-model="form.effectStartDate"
          type="date"
          style="width: 100%"
          valueFormat="yyyy-MM-dd"
          placeholder="请选择开始时间"
          :picker-options="{
            disabledDate: (time) => {
              return form.effectEndDate && time.getTime() > new Date(form.effectEndDate).getTime();
            },
          }"
        />
      </el-form-item>
      <el-form-item label="收费项关联终止时间" prop="effectEndDate">
        <el-date-picker
          v-model="form.effectEndDate"
          type="date"
          style="width: 100%"
          valueFormat="yyyy-MM-dd"
          placeholder="请选择终止时间"
          :picker-options="{
            disabledDate: (time) => {
              return form.effectStartDate && time.getTime() < new Date(form.effectStartDate).getTime();
            },
          }"
        />
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>确认</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  export default {
    name: 'DialogForm',
    data() {
      return {
        dialogVisible: true,
        form: {
          effectStartDate: null,
          effectEndDate: null,
        },
      };
    },
    methods: {
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$refs.form?.validate((valid) => {
              if (valid) {
                this.$emit('action', this.form);
              }
            });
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

<style scoped></style>
