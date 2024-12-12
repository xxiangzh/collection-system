<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="分配项目"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="900px"
  >
    <el-transfer
      :titles="['未选择物业项目', '已选择物业项目']"
      :button-texts="['', '']"
      v-model="transferSelectData"
      @change="transferChange"
      filterable
      :data="transferData"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  import { applyProjectList, applyProject, unapplyProjectList } from '../service/interactors';

  export default {
    name: 'DialogProject',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        loading: false,
        allProjectList: {},
        transferSelectData: [],
        transferData: [],
        applyProjects: [],
      };
    },
    async created() {
      const [transferunSelectData, transferSelectData] = await Promise.all([
        unapplyProjectList({ id: this.updateRow.id }),
        applyProjectList({ id: this.updateRow.id }),
      ]);
      // 未选项目
      const unapplyObjs = {};
      transferunSelectData.forEach((item) => {
        unapplyObjs[item.projectId] = {
          value: item.projectId,
          label: item.projectName,
        };
      });
      // 已选项目
      const applyObjs = {};
      this.transferSelectData = transferSelectData.map((item) => {
        applyObjs[item.projectId] = {
          value: item.projectId,
          label: item.projectName,
        };
        return item.projectId;
      });
      this.applyProjects = transferSelectData;
      // 所有项目集合包括 当前租户未选项目 与 已选项目
      this.allProjectList = { ...unapplyObjs, ...applyObjs };
      this.transferData = Object.values(this.allProjectList).map((item) => ({
        key: item.value,
        label: item.label,
      }));
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      transferChange(arr) {
        this.applyProjects = arr.map((item) => {
          return {
            projectId: this.allProjectList[item].value,
            projectName: this.allProjectList[item].label,
          };
        });
      },

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              this.loading = true;
              await applyProject({
                applyProjects: this.applyProjects,
                chargeConfigId: this.updateRow.id,
              });
              this.loading = false;
              this.$message.success('操作成功');
              this.$emit('input', false);
              await this.getTableData();
            } catch (error) {
              this.loading = false;
            }
            break;
          case 'cancel':
            this.transferSelectData = [];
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
  .normal-dialog::v-deep .el-transfer {
    display: flex;
    align-items: center;
    margin-top: 25px;
    .el-transfer-panel__filter {
      width: 91%;
      .el-input__inner {
        border-radius: 0;
      }
    }
    .el-transfer-panel {
      width: 40%;
    }
    .el-transfer__buttons {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 20%;
      .el-transfer__button {
        &:first-child {
          margin: 0;
          margin-right: 20px;
        }
      }
    }
    .el-input__prefix {
      top: 1px;
    }
  }
</style>
