<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    @close="handleClick('cancel')"
  >
    <div class="meter-tip">
      <span>{{ detail.projectName }}</span
      >锁定抄表读数 <span>{{ detail.totalCount }}</span> 条，其中用量为0的仪表 {{ detail.zeroCount }} 条。请确认是否锁定！</div
    >
    <span slot="footer" class="meter-tip-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">确认锁定</el-button>
      <el-button @click="handleClick('cancel')">取消锁定</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  // import { lockDetail, lock } from '../service/interactors.js';

  export default {
    name: 'DialogForm',
    props: {
      type: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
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
        return '抄表读数锁定';
      },
    },
    async created() {
      console.log(this.$route.path);
      // this.detail = await this.getLockNumSum();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('/receivable/meter', ['getLockNumSum']),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            // await lock();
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

<style lang="scss" scoped>
  .meter-tip {
    padding: 0 20px;
    color: #1b355a;
    font-size: 15px;
    line-height: 32px;
    span {
      color: #2d73da;
    }
    &-footer {
      text-align: center;
    }
  }
</style>
