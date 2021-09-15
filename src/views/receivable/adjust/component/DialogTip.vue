<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    @close="handleClick('cancel')"
  >
    <div class="meter-tip" v-if="type === 'lock'">
      <span>{{ detail.projectName }}</span>
      锁定抄表读数 <span>{{ detail.totalCount }}</span> 条，其中用量为0的仪表 {{ detail.zeroCount }} 条。请确认是否锁定！</div
    >
    <div class="meter-tip" v-else>
      <span>{{ detail.projectName }}</span>
      生成抄表应收 <span>{{ detail.totalCount }}</span> 条，应收金额共 <span>{{ detail.totalAmount }} </span> 元</div
    >
    <span slot="footer" class="meter-tip-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">{{
        type === 'lock' ? '确认锁定' : '生成应收'
      }}</el-button>
      <el-button @click="handleClick('cancel')">{{ type === 'lock' ? '取消锁定' : '取消' }}</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { lockDetail, receivableDetail, lock, receivable } from '../service/interactors.js';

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
        return this.type === 'lock' ? '抄表读书锁定' : '生成抄表应收';
      },
    },
    async created() {
      this.projectId = useProject().projectId;
      if (this.type === 'lock') {
        this.detail = await lockDetail(this.projectId);
      } else {
        this.detail = await receivableDetail(this.projectId);
      }
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.loading = true;
            if (this.type === 'lock') {
              await lock(this.projectId);
            } else {
              await receivable(this.projectId);
            }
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
