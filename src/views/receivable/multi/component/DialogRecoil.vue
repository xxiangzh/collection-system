<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="批量反冲"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1200px"
  >
    <div style="margin-bottom: 20px; display: flex; align-items: center">
      <span style="margin-right: 10px">合同名称</span>
      <el-select
        style="width: 304px"
        v-model="form.contractNoList"
        placeholder="请选择需批量反冲的合同（多选）"
        multiple
        filterable
        clearable
        collapse-tags
        @change="getTable"
      >
        <el-option
          v-for="{ contractNo, contractName } in contractList"
          :value="contractNo"
          :label="contractName ? `${contractName} (${contractNo})` : contractNo"
          :key="contractNo"
        />
      </el-select>
      <span style="margin: 0 10px 0 20px">收费项</span>
      <el-cascader
        @change="productSelectChange"
        style="width: 240px"
        :options="productSelectList"
        :props="productListProps"
        collapse-tags
        clearable
      />
    </div>
    <elm-table
      border
      :columns="columns"
      :data="tableData"
      v-loading="isLoading"
      max-height="336"
      :span-method="
        ({ row, column, rowIndex, columnIndex }) => {
          if (columnIndex === 0) {
            return [row.rowSpan, row.rowSpan ? 1 : 0];
          }
        }
      "
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="submitLoading"> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors';

  export default {
    name: 'DialogRecoil',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        isLoading: false,
        contractList: [], // 合同选项列表
        productSelectList: [], // 收费项列表
        productListProps: {
          // 收费项级联配置
          multiple: true,
          children: 'products',
          label: 'name',
          value: 'id',
        },
        tableData: [], // 表格列表
        columns: [
          {
            label: '合同名称',
            prop: 'contractName',
            showOverflowTooltip: true,
            render: (h, { row }) => <span>{row.contractName ? `${row.contractName} (${row.contractNo})` : row.contractNo}</span>,
          },
          {
            label: '明细编码',
            prop: 'no',
            showOverflowTooltip: true,
          },
          {
            label: '计费对象',
            prop: 'chargeObjectName',
            showOverflowTooltip: true,
          },
          {
            label: '客户名称',
            prop: 'customerName',
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
          },
          {
            label: '应收月份',
            prop: 'receivableMonth',
            showOverflowTooltip: true,
          },
          {
            label: '计费月份',
            prop: 'feeMonth',
            showOverflowTooltip: true,
          },
          {
            label: '计费周期',
            prop: 'generatePeriod',
            showOverflowTooltip: true,
          },
          {
            label: '缴费周期',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <div>{!row.feeStartDate || !row.feeEndDate ? '' : `${row.feeStartDate} - ${row.feeEndDate}`}</div>
            ),
          },
          {
            label: '金额',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '反冲校验',
            prop: 'reason',
            showOverflowTooltip: true,
          },
        ],
        form: {
          contractNoList: [], // 合同No集合（合同名称value）
          productIdList: [], // 收费项集合
        },
        tableMap: new Map(),
        submitLoading: false,
      };
    },
    watch: {
      tableMap(val) {
        this.tableData = [...val.values()];
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      productSelectChange(val) {
        this.form.productIdList = val.map((item) => item[item.length - 1]);
        this.getTable();
      },
      async getTable() {
        try {
          if (this.form.contractNoList.length === 0) {
            this.tableMap = new Map();
          } else {
            this.isLoading = true;
            const listData = await fetch(
              {
                ...this.form,
                projectId: this.dialogData.data.projectId,
              },
              'getRecoil'
            );
            const currentMap = new Map(this.tableMap); // 用于在更新合同选项后，删去多余的列表项
            listData.forEach((item) => {
              item.recoilVOList.forEach((i, index) => {
                const newItem = {
                  ...item,
                  ...i,
                  rowSpan: index === 0 ? item.recoilVOList.length : 0,
                  reason: this.tableMap.get(i.receivableId)?.reason,
                };
                const existItem = this.tableMap.get(i.receivableId);
                this.tableMap.set(i.receivableId, existItem || newItem);
                currentMap.delete(i.receivableId);
              });
            });
            currentMap.forEach((_, k) => {
              this.tableMap.delete(k);
            });
            this.tableData = [...this.tableMap.values()];
            this.isLoading = false;
          }
        } catch (error) {
          this.isLoading = false;
        }
      },
      // 处理表单点击事件
      async handleClick(evName) {
        const validFun = () => {
          let isError = false;
          if (this.form.contractNoList.length === 0) {
            isError = '合同选项不能为空';
          }
          return isError;
        };
        switch (evName) {
          case 'save':
            try {
              this.submitLoading = true;
              const isError = validFun();
              if (isError) {
                this.$message.error(isError);
                return;
              } else {
                const reasonList = await fetch(
                  {
                    businessCode: 100201,
                    projectId: this.dialogData.data.projectId,
                    chargeObjectList: this.tableData.map((item) => {
                      return {
                        chargeObjectId: item.chargeObjectId,
                        chargeObjectType: item.chargeObjectType,
                        receivableId: item.receivableId,
                        contractNo: item.contractNo,
                        receivableMonth: item.receivableMonth,
                      };
                    }),
                  },
                  'batchRecoilSave',
                  {
                    timeout: 300 * 1000,
                    retry: 0,
                  }
                );
                const newMap = new Map();
                reasonList.forEach((i) => {
                  const currentItem = this.tableMap.get(i.receivableId);
                  newMap.set(i.receivableId, {
                    ...currentItem,
                    reason: i.reason,
                  });
                });
                this.tableMap = new Map();
                this.$nextTick(() => {
                  this.tableMap = newMap;
                });
                this.$message.success('操作成功');
                this.getTableData();
              }
              this.submitLoading = false;
            } catch (error) {
              console.log(error);
              this.submitLoading = false;
            }
            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.contractList = await fetch({ projectId: this.dialogData.data.projectId }, 'queryAllContract');
        this.productSelectList = await this.getSelectData({
          apiName: 'feeCategoriesProducts',
          params: {
            projectId: this.dialogData.data.projectId,
            orderBuzCode: '01,02',
          },
          keepRest: true,
          format: false,
        });
      });
    },
  };
</script>
<style lang="scss" scoped>
  .normal-dialog::v-deep .el-dialog__footer {
    margin: 0;
  }
  .dialogItemLabel {
    margin: 10px 0 20px 0;
    &::before {
      content: '*';
      color: #f56c6c;
      margin-right: 4px;
    }
  }
</style>
