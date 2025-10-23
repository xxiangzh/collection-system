<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    append-to-body
  >
    <div class="dialogCancelBeforeTip"> {{ dialogData.tip || '请先处理以下单据后再作废本收款。' }} </div>
    <elm-table
      border
      :columns="columns"
      :data="dialogData.data.invalidCheckList"
      :highlight-current-row="false"
      :showPagination="false"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('cancel')" v-preventReClick> 确认 </el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  export default {
    name: 'DialogCancelBefore',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        columns: [
          {
            label: '业务类型',
            prop: 'type',
            showOverflowTooltip: true,
          },
          {
            label: '单据号',
            prop: 'no',
            showOverflowTooltip: true,
          },
          {
            label: '金额',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '创建时间',
            prop: 'createTime',
            showOverflowTooltip: true,
          },
          {
            label: '操作人',
            prop: 'createBy',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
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
      });
    },
  };
</script>
<style lang="scss" scoped>
  .dialogCancelBeforeTip {
    font-size: 16px;
    font-weight: bolder;
    color: $--color-text-primary;
    margin-bottom: 15px;
  }
</style>
