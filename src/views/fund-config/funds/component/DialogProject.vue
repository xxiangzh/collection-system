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
      v-model="assignedProjects"
      :titles="['未分配物业项目', '已分配物业项目']"
      :button-texts="['', '']"
      :props="{
        key: 'value',
        label: 'label',
      }"
      filterable
      :data="allAssignProjects"
    >
      <span slot-scope="{ option }" :title="option.label"> {{ option.label }}</span>
    </el-transfer>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">确认</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import Api from '../service/api';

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
        allProjects: {},
        allAssignProjects: [],
        assignedProjects: [],
      };
    },
    async created() {
      const { projectList } = await useProjectList();
      this.allProjects = projectList;
      this.allAssignProjects = Object.values(projectList);
      const { data } = await Api.baseApi({ id: this.updateRow.id }, 'assignProjectList');
      this.assignedProjects = data.map((el) => {
        this.allProjects[el.projectId] = { label: el.projectName };
        return Number(el.projectId);
      });
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              this.loading = true;
              await Api.baseApi(
                {
                  assignProjects: this.assignedProjects.map((item) => {
                    return {
                      projectId: item,
                      projectName: this.allProjects[item].label,
                    };
                  }),
                  id: this.updateRow.id,
                },
                'assignProject'
              );
              this.loading = false;
              this.$message.success('操作成功');
              this.$emit('input', false);
              await this.getTableData();
            } catch (error) {
              this.loading = false;
            }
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
  .normal-dialog::v-deep .el-transfer {
    display: flex;
    align-items: center;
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
