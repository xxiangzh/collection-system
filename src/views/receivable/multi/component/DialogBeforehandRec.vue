<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="提前生成应收"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1200px"
  >
    <div style="margin-bottom: 20px">
      <span style="margin-right: 10px">合同名称</span>
      <el-select
        style="width: 304px"
        :value="form.selectContractList"
        placeholder="请选择需提前生成应收的合同（多选）"
        multiple
        filterable
        clearable
        collapse-tags
        @change="selectChange"
      >
        <el-option
          v-for="{ contractId, contractNo, contractName } in contractList"
          :value="contractId"
          :label="contractName ? `${contractName} (${contractNo})` : contractNo"
          :key="contractId"
        />
      </el-select>
    </div>
    <elm-table
      border
      :columns="columns"
      :data="form.feeList"
      v-loading="isLoading"
      :span-method="
        ({ row, column, rowIndex, columnIndex }) => {
          if (columnIndex === 0) {
            return [row.rowSpan, row.rowSpan ? 1 : 0];
          }
        }
      "
      max-height="336"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors';

  export default {
    name: 'DialogBeforehandRec',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        isLoading: false,
        contractList: [], // 合同选项列表
        contractFeeMap: new Map(), // 总数据
        columns: [
          {
            label: '合同名称',
            prop: 'contractName',
            minWidth: 200,
            showOverflowTooltip: true,
            render: (h, { row }) => <span>{row.contractName ? `${row.contractName} (${row.contractNo})` : row.contractNo}</span>,
          },
          {
            label: '收费类别',
            prop: 'categoryName',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            prop: 'name',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '应收时间',
            prop: 'receivableTime',
            minWidth: 160,
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <el-date-picker
                style="width: 250px"
                v-model={row.receivableTime}
                type="monthrange"
                start-placeholder="开始月份"
                end-placeholder="结束月份"
                value-format="yyyy-MM-dd"
                clearable={false}
                onInput={(val) => {
                  row.startTime = val[0];
                  row.endTime = val[1];
                }}
              />
            ),
          },
          {
            label: '操作',
            minWidth: 40,
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <el-button
                type="text"
                onClick={() => {
                  // 总数据移除该合同下的对应收费项
                  const curContractFeeOBJ = this.contractFeeMap.get(row.contractId);
                  const updateContractFeeList = curContractFeeOBJ.productDTOs.filter((i) => i.currentId !== row.currentId);
                  this.contractFeeMap.set(row.contractId, {
                    ...curContractFeeOBJ,
                    productDTOs: updateContractFeeList,
                  });
                  // 若该合同下的收费项为空，合同集合移除该合同，总数据移除该合同
                  if (updateContractFeeList.length === 0) {
                    this.form.selectContractList = this.form.selectContractList.filter((i) => i !== row.contractId);
                    this.contractFeeMap.delete(row.contractId);
                  }
                  // 表格移除该收费项
                  this.form.feeList = this.form.feeList
                    .filter((i) => i.currentId !== row.currentId)
                    .map((item) => {
                      // 如果表格列表还有该合同的其他收费项，则修改其他收费项的单元格长度
                      const curFeeListLen = this.contractFeeMap.get(row.contractId)?.productDTOs.length;
                      return {
                        ...item,
                        rowSpan:
                          item.contractId === row.contractId
                            ? curFeeListLen > 1
                              ? item.rowSpan === 0
                                ? 0
                                : curFeeListLen
                              : curFeeListLen
                            : item.rowSpan,
                      };
                    });
                }}
              >
                删除
              </el-button>
            ),
          },
        ],
        form: {
          selectContractList: [], // 合同id集合（合同名称value）
          feeList: [], // 收费项集合（表格列表）
        },
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async selectChange(contractIds) {
        // 取消勾线选项数组，并删除对应变量中的元素
        const deleteContractArr = this.form.selectContractList.filter((i) => !contractIds.includes(i));
        deleteContractArr.forEach((item) => {
          this.contractFeeMap.delete(item);
          this.form.feeList = this.form.feeList.filter((i) => i.contractId !== item);
        });
        // 更新已选项
        this.form.selectContractList = contractIds;
        // 请求对应合同的收费项，并给对应变量赋值
        const contractFeeList =
          contractIds.length === 0
            ? []
            : await fetch(
                {
                  contractIds,
                  projectId: this.dialogData.data.projectId,
                },
                'mutiContract'
              );
        contractFeeList.forEach((item) => {
          const { contractId, contractName, contractNo } = item;
          // 如果总数据没当前合同，录入该合同数据
          !this.contractFeeMap.has(contractId) &&
            this.contractFeeMap.set(contractId, {
              ...item,
              productDTOs: item.productDTOs.map((i, index) => {
                const currentId = `${contractId}-${i.productId}`;
                const newItem = {
                  contractId,
                  contractName,
                  contractNo,
                  currentId,
                  ...i,
                  receivableTime: [],
                  rowSpan: index === 0 ? item.productDTOs.length : 0,
                };
                // 如果当前收费项集合没该收费项，录入该收费项
                !this.form.feeList.find((fItem) => fItem.currentId === currentId) && this.form.feeList.push(newItem);
                return newItem;
              }),
            });
        });
      },
      // 处理表单点击事件
      async handleClick(evName) {
        const validFun = () => {
          let isError = false;
          if (this.form.selectContractList.length === 0) {
            isError = '合同选项不能为空';
          } else if (this.form.feeList.find((i) => i.receivableTime.length === 0)) {
            isError = '应收时间不能为空';
          }
          return isError;
        };
        switch (evName) {
          case 'save':
            try {
              const isError = validFun();
              if (isError) {
                this.$message.error(isError);
                return;
              } else {
                await fetch(
                  {
                    projectId: this.dialogData.data.projectId,
                    contractInfo: [...this.contractFeeMap.values()].map((item) => {
                      return {
                        contractId: item.contractId,
                        productDTOS: item.productDTOs.map((i) => {
                          const { endTime, productId, startTime } = i;
                          return { endTime, productId, startTime };
                        }),
                      };
                    }),
                  },
                  'contractCreate'
                );
                this.$message.success('操作成功');
                this.handleClick('cancel');
                this.getTableData();
              }
            } catch (error) {
              console.log(error);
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
