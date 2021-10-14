<template>
  <div>
    <el-dialog
      title="生成应收"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      @close="$emit('input', false)"
      width="400px"
    >
      <div class="dialog-content">
        <span class="dialog-content-data">{{ updateRow.curProjectName }} </span>在
        <span class="dialog-content-data">{{ monthDate }}月 </span>生成应收明细
        <span class="dialog-content-data">{{ updateRow.shareCount }} </span>条，共
        <span class="dialog-content-data">{{ updateRow.shareAmount }}</span> 元。请确认是否生成应收明细！
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="medium" @click="generateReceive">生成应收</el-button>
        <el-button size="medium" @click="dialogVisible = false">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { generateShareDetail } from '../service/interactors';

  export default {
    name: 'shareDialogConfirm',

    props: {
      updateRow: {
        type: Object,
        default: () => {
          return {
            // curProjectName: '',
            // month: '',
          };
        },
      },
    },

    data() {
      return {
        dialogVisible: true,
      };
    },
    computed: {
      monthDate() {
        return this.updateRow.month.split('-')[1];
      },
    },

    mounted() {},

    methods: {
      async generateReceive() {
        await generateShareDetail({
          projectId: this.updateRow.projectId,
          receivableDate: this.updateRow.receivableDate,
        });
        this.dialogVisible = false;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog {
    ::v-deep .el-dialog__footer {
      text-align: center;
    }
    .dialog-content {
      padding: 0px 20px 20px 20px;
      line-height: 30px;
      color: #1b355a;
      .dialog-content-data {
        color: #2d73da;
      }
    }
  }
</style>
