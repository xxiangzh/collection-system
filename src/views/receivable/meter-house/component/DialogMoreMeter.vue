<template>
  <el-dialog
    title="查看分表"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    width="900px"
    :visible.sync="dialogVisible"
  >
    <div class="pb-10 pl-30 pr-30">
      <el-form ref="tableForm" :model="formData.data">
        <elm-table
          border
          :columns="columns"
          :data="formData.data.tableData"
          :highlight-current-row="false"
          :showPagination="false"
          v-loading="loading"
          :max-height="500"
          ref="table"
          cell-class-name="noMarginBottom"
        />
      </el-form>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { getSubMeterList, calProductAmount } from '../service/interactors';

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
        formData: {
          data: {
            tableData: [],
          },
        },
        columns: [],
        basicColumns: [
          {
            label: '仪表名称',
            prop: 'subMeterName',
            showOverflowTooltip: true,
          },
          {
            label: '仪表号',
            prop: 'subMeterNo',
            showOverflowTooltip: true,
          },
          {
            label: '上期读数',
            prop: 'priorPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '本期读数',
            prop: 'currentPeriodReading',
            showOverflowTooltip: true,
            render: (h, { $index, row, column }) =>
              row.isEdit ? (
                <el-form-item
                  prop={`tableData.${$index}.${column.property}`}
                  rules={{ required: true, message: `请输入${column.label}` }}
                >
                  <el-input-number size="mini" controls={false} v-model={row[column.property]} style={{ width: '100%' }} />
                </el-form-item>
              ) : (
                <div>{row.currentPeriodReading}</div>
              ),
          },
          {
            label: '倍率',
            prop: 'magnification',
            showOverflowTooltip: true,
          },
          {
            label: '本期用量',
            prop: 'currentPeriodUsage',
            showOverflowTooltip: true,
          },
        ],
        operationColumns: [
          {
            label: '操作',
            width: 100,
            render: (h, { row }) => {
              return row.isEdit ? (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.saveRow(row)}>
                    保存
                  </el-button>
                  <el-button type="delete" size="medium" on-click={() => this.cancelRow(row)}>
                    取消
                  </el-button>
                </div>
              ) : (
                <el-button
                  type="text"
                  size="medium"
                  on-click={() => {
                    if (!row.currentPeriodReading) row.currentPeriodReading = undefined;
                    row.isEdit = !row.isEdit;
                  }}
                >
                  修改
                </el-button>
              );
            },
          },
        ],
        loading: false,
        copyDataList: ['currentPeriodReading'],
      };
    },
    async created() {
      this.columns =
        this.updateRow.meterState === '4' ? [...this.basicColumns, ...this.operationColumns] : [...this.basicColumns];
      this.getSubMeterList();
    },
    methods: {
      ...mapActions('updates', ['updateData']),
      async getSubMeterList() {
        this.loading = true;
        const data = await getSubMeterList(this.updateRow);
        this.formData.data.tableData = data.map((row, index) => {
          let newItem = {};
          if (this.formData.data.tableData[index]?.isEdit) {
            newItem = this.formData.data.tableData[index];
          } else {
            this.copyDataList.forEach((i) => {
              row[`copy_${i}`] = row[i];
            });
            newItem = {
              ...row,
              isEdit: false,
            };
          }
          return newItem;
        });
        this.loading = false;
      },
      // 每行保存
      async saveRow(row) {
        try {
          const amount = await calProductAmount({ ...this.updateRow, ...row });
          await this.updateData({ params: { dataItemList: [{ ...row, amount, receivableAmount: amount }] } });
          row.isEdit = false;
          await this.getSubMeterList();
        } catch (error) {
          console.log(error);
        }
      },
      // 取消行
      cancelRow(row) {
        row.isEdit = false;
        this.copyDataList.forEach((i) => {
          row[i] = row[`copy_${i}`];
        });
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$refs.tableForm.resetFields();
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
  ::v-deep .noMarginBottom .cell {
    .el-form-item {
      margin-bottom: 0;
    }
    .el-form-item.is-error {
      margin-bottom: 18px;
    }
  }
</style>
