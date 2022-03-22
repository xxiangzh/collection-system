<template>
  <el-dialog
    title="分配模板"
    lock-scroll
    class="normal-dialog"
    width="500px"
    top="5vh"
    :visible.sync="visible"
    @close="$emit('input', false)"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      :btnList="formData.btnList"
      @handleClick="getTableDataFn"
      inline
      labelWidth="auto"
    />
    <elm-table
      v-loading="isLoading"
      ref="tableRef"
      border
      :columns="columns"
      :data="tableData"
      style="width: 100%"
      :highlight-current-row="false"
      @selection-change="handleSelectionChange"
      max-height="540px"
    />
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>确 认</el-button>
      <el-button @click="$emit('input', false)">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { getProjectList, handleDistribution } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      id: {
        type: [String, Number],
        default: '',
      },
    },
    data() {
      return {
        visible: true,
        isLoading: false,
        selection: [],
        listTypeInfoList: {},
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
              value: 'name',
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
        tableData: [],
        columns: [
          {
            type: 'selection',
            selectable: (row) => !row.isRelationOther,
          },
          {
            label: '物业项目',
            prop: 'name',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    mounted() {
      this.formData.data = { ...this.formData.data, id: this.id };
      this.getTableDataFn();
    },
    methods: {
      async getTableDataFn() {
        this.isLoading = true;
        this.tableData = await getProjectList(this.formData.data);
        this.$nextTick(() => {
          this.tableData.forEach((item) => {
            this.$refs.tableRef.toggleRowSelection(item, item.isRelation);
          });
        });
        this.isLoading = false;
      },

      handleSelectionChange(selection) {
        this.selection = selection;
      },

      async handleClick(evName) {
        switch (evName) {
          case 'save':
            const params = {
              id: this.id,
              projectIds: this.selection.map((item) => item.id),
            };
            await handleDistribution(params);
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style scoped></style>
