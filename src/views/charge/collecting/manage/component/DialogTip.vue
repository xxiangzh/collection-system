<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    @close="handleClick('cancel')"
  >
    <div class="tip mb-15" v-html="data[type].des"></div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">{{ data[type].buttonText }}</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  // import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'DialogForm',
    props: {
      type: {
        type: String,
        default: 'offer',
      },
    },
    data() {
      return {
        data: {
          offer: {
            title: '批量报盘',
            desMethods: () =>
              `<span>深圳***花园</span>在<span>8</span>月,报盘户数<span>12</span>户,报盘数量<span>210</span>条,报盘金额<span>210</span>元。请确认是否批量报盘！`,
            buttonText: '批量报盘',
            des:
              '<span>深圳***花园</span>在<span>8</span>月,报盘户数<span>12</span>户,报盘数量<span>210</span>条,报盘金额<span>210</span>元。请确认是否批量报盘！',
          },
          counteroffer: {
            title: '批量回盘',
            des: () =>
              `<span>深圳***花园</span>在<span>8</span>月,回盘户数<span>12</span>户,回盘数量<span>210</span>条,回盘金额<span>210</span>元。请确认是否批量回盘！`,
            buttonText: '批量回盘',
          },
        },
        dialogVisible: true,
        projectId: '',
        detail: {
          projectName: '',
          totalCount: 0,
          zeroCount: 0,
          totalAmount: 0,
        },
        loading: false,
      };
    },
    computed: {
      dialogTitle() {
        return this.data[this.type]?.title;
      },
    },
    async created() {
      // this.projectId = useProject().projectId;
      // if (this.type === 'lock') {
      //   this.detail = await lockDetail(this.projectId);
      // } else {
      //   this.detail = await receivableDetail(this.projectId);
      // }
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.loading = true;
            // if (this.type === 'lock') {
            //   await lock(this.projectId);
            // } else {
            //   await receivable(this.projectId);
            // }
            this.loading = false;
            this.$emit('input', false);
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

<style lang="scss">
  .tip {
    padding: 0 20px;
    color: #1b355a;
    font-size: 15px;
    line-height: 32px;
    span {
      color: #2d73da;
    }
  }
</style>
