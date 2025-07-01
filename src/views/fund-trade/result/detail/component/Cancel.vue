<template>
  <el-form :model="data" ref="form" label-width="80px">
    <el-form-item label="撤销原因" prop="chargeOffReason" :rules="[{ required: true, message: '请输入撤销原因' }]">
      <el-input
        type="textarea"
        placeholder="请输入原因"
        v-model="data.chargeOffReason"
        maxlength="225"
        show-word-limit
        :rows="4"
      />
    </el-form-item>
  </el-form>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import api from '../service/api';

  export default {
    name: 'Cancel',
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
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
                const { id } = this.updateRow;
                await api.baseApi(
                  {
                    ...this.data,
                    id,
                  },
                  'cancel'
                );
                this.$message.success('操作成功');
                this.$emit('input', false);
                this.$emit('refreshTable');
              });
            } catch (error) {
              console.log(error);
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style scoped lang="scss"></style>
