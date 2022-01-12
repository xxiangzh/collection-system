<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1000px"
  >
    <div class="pb-10 pl-30 pr-30">
      <div :style="{ width: '760px' }">
        <elm-form
          :ref-obj.sync="formData.ref"
          :data="form"
          :field-list="formData.fieldList"
          :rules="formData.rules"
          :btnList="formData.btnList"
          :list-type-info="listTypeInfo"
          label-width="120px"
          @handleClick="handleClick"
          label-position="top"
          class="form-col-3"
        />
      </div>
      <elm-table
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :showPagination="false"
        max-height="550"
        :span-method="objectSpanMethod"
        v-loading="loading"
      />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">打印</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_DETAIL_LIST } from '../constant/fields';
  import { arrearsDetailTable } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {},
        form: {
          projectId: '',
          projectName: '',
          buildingName: '',
          buildingId: '',
          roomType: '',
        },
        formData: {
          ref: null,
          rules: [],
          btnList: [],
          fieldList: [...FIELD_DETAIL_LIST],
        },
        columns: [],
        tableData: [],
        loading: false,
      };
    },
    computed: {
      dialogTitle() {
        return '欠费明细';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectId: useProject().projectId,
      };
      console.log(this.form, '表单');
      this.getTableList();
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      async getTableList() {
        this.loading = true;
        const { columns, tableData } = await arrearsDetailTable(this.form);
        this.columns = columns;
        this.tableData = tableData;
        this.loading = false;
      },
      objectSpanMethod({ row, column, rowIndex }) {
        // 拿到当前table中数据
        const data = this.tableData;
        // 当前位置的值
        const cellValue = row[column.property];
        // 需要合并的字段（进行合并行的prop）
        const sortArr = ['monthType', 'receivableMonth'];
        if (cellValue && sortArr.includes(column.property)) {
          const prevRow = data[rowIndex - 1]; // 获取到上一条数据
          let nextRow = data[rowIndex + 1]; // 下一条数据
          if (prevRow && prevRow[column.property] === cellValue) {
            // 当有上一条数据，并且和当前值相等时
            return { rowspan: 0, colspan: 0 };
          } else {
            let countRowspan = 1;
            while (nextRow && nextRow[column.property] === cellValue) {
              // 当有下一条数据并且和当前值相等时,获取新的下一条
              nextRow = data[++countRowspan + rowIndex];
            }
            if (countRowspan > 1) {
              return { rowspan: countRowspan, colspan: 1 };
            }
          }
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleUpdate({
                  params: {
                    ...this.form,
                    receivableId: this.updateRow.id,
                  },
                });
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
