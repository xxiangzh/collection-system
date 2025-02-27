<template>
  <BatchBySpaceDialog
    ref="batchDialog"
    v-bind="$attrs"
    v-on="$listeners"
    :dialogData="dialogData"
    :rightTable="rightTable"
    @getRightTable="getRightTable"
    @onSubmit="onBatchSubmit"
    :sumUpFields="['actualPenalAmount', 'adjustAmount']"
    :leftColumns="{ building: 'buildingRadio' }"
    spaceMustParams
    :household="dialogData.type === 'household'"
    withPublicArea
    dialogWidth="1333px"
  >
    <template #form>
      <el-form-item label="费用类型" class="ml-20">
        <el-input :value="dialogData.data.feeTypeLabel" disabled style="width: 220px" />
      </el-form-item>
      <el-form-item label="实际应缴金额" class="ml-20" style="flex-grow: 1" label-width="auto">
        <el-input value="只显示不为0的数据" disabled style="width: 220px" />
      </el-form-item>
      <el-divider class="form-divider" />
      <el-form-item label="调整比例">
        <el-input
          v-inputLimit="{ limit: 2, min: -100, max: 99999999 }"
          v-model="adjustPercent"
          @input="percentChange"
          placeholder="正数为调增，负数为调减"
          style="width: 220px"
        >
          <el-button slot="append">%</el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="调整原因" prop="adjustReason" class="ml-20 flex-1">
        <el-input v-model="form.adjustReason" @change="adjustReasonChange" placeholder="请输入调整原因" maxlength="100" />
      </el-form-item>
      <div style="width: 100%; margin-bottom: 18px; display: flex">
        <el-button type="primary" @click="handleAction('export')" :disabled="rightTable.tableData.length === 0"
          >批量导出</el-button
        >
        <el-upload
          action="#"
          style="margin: 0 10px"
          :http-request="({ file }) => handleAction('import', file)"
          :show-file-list="false"
        >
          <el-button>导入</el-button>
        </el-upload>
      </div>
    </template>
  </BatchBySpaceDialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import BatchBySpaceDialog from '@/components/BatchBySpaceDialog/index.vue';
  import Api from '../service/api';
  import { debounce } from '@/utils/util';

  export default {
    name: 'DialogBatch',
    props: ['dialogData'],
    components: {
      BatchBySpaceDialog,
    },

    data() {
      return {
        adjustPercent: '',
        rightTable: {
          tableData: [],
          loading: false,
          tableColumns: [
            {
              title: '明细编码',
              field: 'penalCode',
            },
            {
              title: '楼栋单元',
              field: 'buildingName',
            },
            {
              title: '房间号',
              field: 'roomNo',
            },
            {
              title: '客户名称',
              field: 'customerName',
            },
            {
              title: '收费项',
              field: 'productName',
            },
            {
              title: '应收月份',
              field: 'receivableMonth',
            },
            {
              title: '金额',
              field: 'actualPenalAmount',
            },
            {
              title: '调整金额',
              field: 'adjustAmount',
              type: 'inputNumber',
              inputLimitProps: { limit: 2, type: '+-' },
              minOppositeField: 'actualPenalAmount',
            },
            {
              title: '调整原因',
              field: 'adjustReason',
              type: 'input',
              width: 140,
              el: {
                maxlength: 100,
              },
            },
          ],
        },
        form: {
          adjustReason: '',
        },
        query: null,
      };
    },
    watch: {
      'rightTable.tableData': {
        handler() {
          !Number.isNaN(Number(this.adjustPercent)) &&
            (this.adjustPercent || this.adjustPercent === 0) &&
            this.percentChange(this.adjustPercent);
        },
      },
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile']),
      async getRightTable(value) {
        if (value?.publicAreaIdList?.length > 0) {
          value.spaceIdList = value.publicAreaIdList;
        }
        this.query = value ? { ...value, penalAmountIdent: 1 } : null; // 保存查询条件
        if (value) {
          try {
            this.rightTable.loading = true;
            const { data } = await Api.baseApi({ ...this.query, projectId: this.dialogData.data.projectId }, 'penalList', {
              timeout: 10 * 60 * 1000,
            });
            this.rightTable.tableData = data.map((i) => {
              return {
                ...i,
                id: `${i.penalId}${i.penalCode}`,
                adjustAmount: undefined,
              };
            });
            this.rightTable.loading = false;
          } catch (error) {
            if (`${error}`.indexOf('cancel') === -1) {
              this.rightTable.loading = false;
            }
          }
        } else {
          Api.cancel();
          this.rightTable.loading = false;
          this.rightTable.tableData = [];
        }
      },
      async onBatchSubmit(list) {
        try {
          const arr = list.filter((i) => i.adjustAmount || i.adjustAmount === 0);
          if (arr.length === 0) {
            this.$message.error('请输入至少一个调整金额');
            return;
          }
          const errorItem = arr.find((i) => !i.adjustReason);
          if (errorItem) {
            this.$message.error(`第${list.indexOf(errorItem) + 1}行请输入调整原因`);
            return;
          }
          this.$refs.batchDialog.submitLoading = true;
          await Api.baseApi(
            arr.map((item) => {
              const {
                penalCode,
                penalId,
                projectId,
                adjustAmount,
                adjustReason,
                productId,
                chargeObjectId,
                chargeObjectType,
                receivableMonth,
                customerId,
                customerType,
              } = item;
              return {
                penalCode,
                penalId,
                projectId,
                deductionAmount: adjustAmount,
                adjustReason,
                productId,
                chargeObjectId,
                chargeObjectType,
                receivableMonth,
                customerId,
                customerType,
              };
            }),
            'batchReduction'
          );
          this.$message.success('提交成功');
          this.$refs.batchDialog.submitLoading = false;
          this.$emit('input', false);
          this.$store.dispatch(`table/getTableData`);
        } catch (error) {
          this.$refs.batchDialog.submitLoading = false;
        }
      },
      percentChange: debounce(function (v) {
        if (!Number.isNaN(Number(v))) {
          this.$refs.batchDialog.rightTableData = this.$refs.batchDialog.rightTableData.map((item) => {
            return {
              ...item,
              adjustAmount: this.Big(item.actualPenalAmount).times(Number(v)).times(0.01).toFixed(2),
            };
          });
        }
      }),
      adjustReasonChange(v) {
        this.$refs.batchDialog.rightTableData = this.$refs.batchDialog.rightTableData.map((item) => {
          return {
            ...item,
            adjustReason: v,
          };
        });
      },
      async handleAction(action, data) {
        const projectId = this.dialogData.data.projectId;
        switch (action) {
          case 'export':
            this.exportFile({ ...this.query, projectId, typeName: 'deduct-export' });
            break;
          case 'import':
            const tableData = await this.upload({ file: data, projectId, typeName: 'penal-batch-adjust' });
            // 先清空再请求，因为 BatchBySpaceDialog 不会刷新已存在的数据
            this.rightTable.tableData = [];
            this.$nextTick(() => {
              this.rightTable.tableData = tableData;
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .form-divider {
    margin: 0 0 18px 0 !important;
  }
  .flex-1 {
    flex: 1;
  }
</style>
