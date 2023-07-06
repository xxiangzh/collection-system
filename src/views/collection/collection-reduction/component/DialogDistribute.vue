<template>
  <el-dialog
    title="减免策略分配"
    class="normal-dialog"
    lock-scroll
    :visible.sync="dialogVisible"
    width="480px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      inline
      label-width="auto"
      @handleClick="handleClick"
    />
    <el-table
      ref="multipleTable"
      v-loading="isLoading"
      border
      max-height="460"
      :data="tableData"
      @select="handleSelect"
      @select-all="handleSelectAll"
    >
      <el-table-column type="selection" width="55"> </el-table-column>
      <el-table-column label="物业项目">
        <template slot-scope="scope">{{ scope.row.name }}</template>
      </el-table-column>
    </el-table>
    <template v-slot:footer>
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">确认选择</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { formatObj } from '@/utils/util';
  import api from '../constant/api';

  export default {
    name: 'DialogDistribute',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        /* ---- search 相关 ----*/
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {
            projectName: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
        /* ---- table 相关 ----*/
        isLoading: false,
        initTableData: {}, // 初始化format后的全部数据，用于保存时取projectName
        tableData: [],
        selectData: [],
      };
    },
    async created() {
      await this.getDistributeList();
      await this.queryProjectList();
      this.initTableData = formatObj(this.tableData, { label: 'name', value: 'id' });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async queryProjectList(name) {
        this.isLoading = true;
        this.tableData = await this.getSelectData({
          apiName: 'projectList',
          format: false,
          params: { name },
        });
        this.isLoading = false;
        // 选中回显
        const arr = this.tableData.filter((item) => new Set(this.selectData).has(item.id));
        this.$nextTick(() => {
          arr.forEach((row) => {
            this.$refs.multipleTable.toggleRowSelection(row, true);
          });
        });
      },
      async getDistributeList() {
        const { data } = await api.baseApi(
          {
            reduceRuleId: this.updateRow?.id,
          },
          'assignedProjects'
        );
        this.selectData = data?.map((item) => item.projectId);
      },
      // 单选操作
      handleSelect(selection, row) {
        const isCheck = selection.some((item) => item.id === row.id);
        if (isCheck) {
          this.selectData.push(row.id);
        } else {
          this.selectData.splice(
            this.selectData.findIndex((it) => it === row.id),
            1
          );
        }
      },
      // 全选操作
      handleSelectAll(selection) {
        if (selection.length > 0) {
          const sel = selection.map((item) => item.id);
          this.selectData = Array.from(new Set([...this.selectData, ...sel]));
        } else {
          const tbData = this.tableData.map((item) => item.id);
          this.selectData = this.selectData.filter((it) => !new Set(tbData).has(it));
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.queryProjectList(this.formData.data.projectName);
            break;
          case 'save':
            this.disableSubmit = true;
            try {
              const selectProjects = this.selectData.map((item) => {
                return { projectId: item, projectName: this.initTableData?.[item].label };
              });
              await api.baseApi(
                {
                  projects: selectProjects,
                  reduceRuleId: this.updateRow?.id,
                },
                'distribute'
              );
              this.$message.success('分配成功');
              this.$emit('input', {
                value: false,
                refresh: true,
              });
            } catch (error) {
              this.disableSubmit = false;
            }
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
