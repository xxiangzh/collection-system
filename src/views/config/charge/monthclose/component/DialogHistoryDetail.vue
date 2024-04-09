<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="版本详情"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1200px"
  >
    <div class="version">版本号：{{ row.templateVersion }}</div>
    <month-item :row="row"></month-item>
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleClick('cancel')">取消</el-button>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import MonthItem from './MonthItem.vue';
  // import Api from '../service/api';

  export default {
    name: 'DialogHistoryDetail',
    components: { MonthItem },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
      };
    },
    computed: {
      row() {
        const { projects } = this.updateRow;
        const projectInfos = projects
          ? projects
              .replace(/^\[/, '')
              .replace(/\]$/, '')
              .split(',')
              .map((_, index) => ({ id: index, projectName: _.trim() }))
          : [];
        return {
          ...this.updateRow,
          projectInfos,
        };
      },
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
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
  .version {
    font-weight: 600;
    font-size: 18px;
    color: #333333;
    margin-bottom: 15px;
  }
</style>
