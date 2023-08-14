<template>
  <div>
    <el-dialog
      title="分配项目"
      lock-scroll
      top="5vh"
      class="normal-dialog"
      :visible.sync="dialogVisible"
      @close="$emit('input', false)"
      width="1300px"
    >
      <div class="second-title"> 计价方案：{{ updateRow.name }} </div>
      <div class="search-content">
        <elm-form
          :ref-obj.sync="formData.ref"
          :data="formData.data"
          :field-list="formData.fieldList"
          :rules="formData.rules"
          :list-type-info="listTypeInfo"
          :btnList="formData.btnList"
          @handleClick="handleClick"
          label-width="auto"
          inline
        ></elm-form>
        <div class="">
          <el-button type="primary" icon="el-icon-plus" size="small" @click="dialogAddShow = true">添加</el-button>
          <el-button size="small" @click="handleBatchDelete">删除</el-button>
        </div>
      </div>
      <edit-table
        v-loading="isLoading"
        :tableData="tableData"
        :total="total"
        max-height="550"
        :showPagination="showPagination"
        @pageChange="getTableList"
        @handleRow="handleRow"
        @handleSelectionChange="handleSelectionChange"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
      ></edit-table>
    </el-dialog>
    <dialog-add-project
      v-if="dialogAddShow"
      v-model="dialogAddShow"
      :productRuleId="updateRow.id"
      @refreshList="getTableList"
    ></dialog-add-project>
  </div>
</template>

<script>
  // import { QUERY_DATA } from '@/store/Enums';
  import { MessageBox } from 'element-ui';
  import dialogAddProject from './DialogAddProject.vue';
  import { getAddProjectList, handleUpdateProject, handleDeleteProject } from '../service/interactors';
  import editTable from './EditTable.vue';

  export default {
    name: 'AllotDialog',

    components: {
      dialogAddProject,
      editTable,
    },

    props: {
      updateRow: {
        type: Object,
        default: () => {
          return {
            name: '',
            projectName: '',
            productRuleId: '',
          };
        },
      },
    },

    data() {
      return {
        dialogVisible: true,
        dialogAddShow: false,
        /* ---------------------- 搜索区域 ---------------------*/
        listTypeInfo: {
          projectList: {}, // 物业项目
          shareRuleList: {}, // 分摊方案
        },

        formData: {
          ref: null,
          fieldList: [
            {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                clearable: false,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
          rules: {},
          btnList: [
            { label: '查 询', type: 'primary', event: 'search' },
            // { label: '取 消', event: 'cancel' },
          ],

          data: {
            projectName: '', // 物业项目名称
            productRuleId: '', // 零星计价方案ID
          },
        },
        /* ---------------------- table ---------------------*/
        tableData: [],
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 10,
        },
        selectRows: [],
        isLoading: false,
      };
    },
    computed: {
      showPagination() {
        return this.total === 0;
      },
    },

    mounted() {
      this.init();
    },

    methods: {
      init() {
        this.formData.data.productRuleId = this.updateRow.id;
        console.log(this.formData.data, 'this.formData.data');
        this.getTableList();
      },
      async getTableList() {
        this.isLoading = true;
        const data = await getAddProjectList({
          ...this.formData.data,
          ...this.params,
        });
        // 添加编辑字段
        data.records.forEach((el) => {
          el.isSave = false;
        });
        this.tableData = data.records;
        this.total = data.total;
        this.isLoading = false;
      },
      handleSizeChange(val) {
        this.params.pageSize = val;
        this.getTableList();
      },
      handleCurrentChange(val) {
        this.params.pageNo = val;
        this.getTableList();
      },

      // 表格操作
      async handleRow(row, flag) {
        switch (flag) {
          case 'edit':
            row.isSave = true;
            break;
          case 'save':
            await handleUpdateProject(row);
            row.isSave = false;
            // this.getTableList();
            break;
          case 'delete':
            await handleDeleteProject({ ids: [row.id] });
            this.getTableList();
            break;
          default:
            break;
        }
      },

      handleSelectionChange(row) {
        this.selectRows = row;
      },
      // 批量删除
      handleBatchDelete() {
        if (this.selectRows.length === 0) {
          this.$message.warning('请选择需要删除的项目');
          return;
        }
        MessageBox.confirm('确定删除吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(async () => {
          const ids = this.selectRows.map((el) => el.id);
          await handleDeleteProject({ ids });
          this.getTableList();
        });
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // await generateShare({
                //   ...this.formData.data,
                // });
                // }
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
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
  .normal-dialog {
    ::v-deep .el-dialog__footer {
      text-align: center;
    }
    .second-title {
      font-size: 16px;
      font-weight: 700;
      color: $--color-text-primary;
    }
    .search-content {
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
    }
  }
</style>
