<template>
  <div>
    <el-dialog
      title="添加项目"
      lock-scroll
      class="normal-dialog"
      custom-class="reset-style"
      append-to-body
      width="490px"
      :visible.sync="dialogAddShow"
      @close="$emit('input', false)"
    >
      <div class="dialog-content">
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
        <elm-table
          border
          :columns="columns"
          :data="tableData"
          :highlight-current-row="false"
          row-key="id"
          :showPagination="false"
          @selection-change="handleSelectionChange"
          max-height="550"
        />
        <!-- :total="total" -->
        <!-- @pageChange="getTableList"
          :listQuery.sync="params"
          :queryParams="GLOBAL.queryField" -->
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="small" @click="handleClick('confirm')">确认选择</el-button>
        <el-button size="small" @click="dialogAddShow = false">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { getProjectList, addProjectBatch } from '../service/interactors';

  export default {
    name: 'shareDialogConfirm',

    props: {
      productRuleId: {
        type: [Number, String],
      },
    },

    data() {
      return {
        dialogAddShow: true,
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
              value: 'name',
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
          btnList: [{ label: '查 询', type: 'primary', event: 'search' }],

          data: {
            name: '',
          },
        },
        /* ---------------------- table ---------------------*/
        columns: [
          {
            type: 'selection',
            width: 50,
            reserveSelection: true,
          },
          {
            label: '物业项目',
            prop: 'name',
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
        // total: 0,
        // params: {
        //   page: 1,
        //   limit: 10,
        // },
        selectRows: [],
      };
    },
    computed: {},

    mounted() {
      this.getTableList();
    },

    methods: {
      // 获取表格数据
      async getTableList() {
        this.tableData = await getProjectList(this.formData.data);
      },

      handleSelectionChange(row) {
        this.selectRows = row;
      },

      // 确认添加
      async handleAdd() {
        const params = this.selectRows.map((el) => {
          return {
            projectId: el.id,
            productRuleId: this.productRuleId,
          };
        });
        await addProjectBatch(params);
      },

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'confirm':
            await this.handleAdd();
            await this.$emit('refreshList');
            this.$emit('input', false);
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
    .dialog-content {
      padding: 0 10px;
    }
  }
</style>
