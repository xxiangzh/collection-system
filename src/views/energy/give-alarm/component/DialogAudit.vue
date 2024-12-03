<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog page"
    :visible.sync="dialogVisible"
    width="80%"
  >
    <div style="font-size: 15px; color: #333333; margin-bottom: 20px">
      {{
        dialogData.canConfirmFlag
          ? '该房间存在以下分表，需一并完成复核，复核通过将不支持修改，并会自动生成客户应收款项，是否复核通过？'
          : '该房间存在以下分表未抄表，需一并完成后才能复核通过'
      }}
    </div>
    <elm-table
      border
      :columns="columns"
      :data="dialogData.preListVOList"
      :highlight-current-row="false"
      row-key="rowKey"
      :max-height="700"
    />
    <span slot="footer" class="dialog-footer">
      <el-button
        v-if="dialogData.canConfirmFlag"
        type="primary"
        @click="handleClick('save')"
        v-preventReClick
        :loading="submitLoading"
        >复核通过</el-button
      >
      <el-button @click="handleClick('cancel')">{{ dialogData.canConfirmFlag ? '返回' : '知道了' }}</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '../service/api';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'DialogAudit',
    components: {},
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        dialogVisible: true,
        submitLoading: false,
        columns: [...COLUMNS].filter(({ type }) => type !== 'selection'),
      };
    },
    computed: {
      dialogTitle() {
        return '提示';
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              this.submitLoading = true;

              await Api.baseApi(this.dialogData.validDtoList, 'recheckConfirm');
              this.getTableData();
              this.$message.success('操作成功');
              this.handleClick('cancel');
            } catch (error) {
              this.submitLoading = false;
              console.log(error);
            }
            break;
          case 'cancel':
            this.dialogVisible = false;
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped></style>
