<template>
  <el-dialog
    class="normal-dialog"
    title="催收策略取消分配"
    width="720px"
    :visible.sync="dialogVisible"
    @close="handleClick('cancel')"
  >
    <elm-form
      class="anti-allocate-form"
      :ref-obj.sync="formData.ref"
      label-position="top"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      inline
      label-width
    >
    </elm-form>
    <elm-table
      ref="multipleTable"
      v-loading="isLoading"
      border
      max-height="450"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :pager-count="5"
      :hide-on-single-page="true"
      @pageChange="getTableList"
      @select="handleSelect"
      @select-all="handleSelectAll"
    />
    <template slot="footer">
      <el-button type="primary" @click="handleClick('save')" :disabled="!selectData.length" :loading="disableSubmit"
        >确定</el-button
      >
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { CANCEL_DISTRIBUTE_COLUMNS } from '../constant/columns';
  import api from '../constant/api';

  export default {
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        disableSubmit: false,
        /* ---- search 相关 ----*/
        listTypeInfo: {
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            projectId: '',
            roomNo: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              defaultProps: {
                label: 'projectName',
                value: 'projectId',
              },
              el: {
                filterable: true,
                clearable: true,
              },
            },
            {
              label: '房间号',
              value: 'roomNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
            },
          ],
        },
        /* ---- table 相关 ----*/
        columns: CANCEL_DISTRIBUTE_COLUMNS,
        isLoading: false,
        tableData: [],
        tableDataIds: [],
        selectData: [],
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 10,
        },
      };
    },
    async created() {
      this.getTableList();
      this.listTypeInfo.projectList =
        (await api.baseApi({ collectionRuleId: this.updateRow?.id }, 'assignedProjects'))?.data ?? [];
    },
    methods: {
      async getTableList() {
        this.isLoading = true;
        const params = {
          collectionRuleId: this.updateRow?.id,
          ...this.formData.data,
          ...this.params,
        };
        const {
          data: { records, total },
        } = await api.baseApi(params, 'assignedRooms');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
        this.tableDataIds = this.tableData.map((item) => item.planHouseId);
        // 选中回显
        const arr = this.tableData.filter((item) => new Set(this.selectData).has(item.planHouseId));
        this.$nextTick(() => {
          arr.forEach((row) => {
            this.$refs.multipleTable.toggleRowSelection(row, true);
          });
        });
      },
      // 单选操作
      handleSelect(selection, row) {
        if (selection.includes(row)) {
          this.selectData.push(row.planHouseId);
        } else {
          this.selectData.splice(
            this.selectData.findIndex((item) => item === row.planHouseId),
            1
          );
        }
      },
      // 全选操作
      handleSelectAll(selection) {
        if (selection.length > 0) {
          this.selectData = Array.from(new Set([...this.selectData, ...this.tableDataIds]));
        } else {
          this.selectData = this.selectData.filter((item) => !new Set(this.tableDataIds).has(item));
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'save':
            this.disableSubmit = true;
            try {
              await api.baseApi(
                {
                  ids: this.selectData,
                  id: this.updateRow?.id,
                },
                'cancel'
              );
              this.$message.success('取消分配成功');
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
<style lang="scss" scoped>
  .anti-allocate-form {
    display: flex;
    align-items: flex-end;
  }
</style>
