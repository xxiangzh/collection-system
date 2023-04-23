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
  >
    <template #form>
      <el-form-item label="费用类型">
        <el-input :value="dialogData.data.feeTypeLabel" disabled style="width: 220px" />
      </el-form-item>
      <el-form-item label="调整金额">
        <el-input
          v-inputLimit="{ limit: 2, min: -100, max: 99999999 }"
          v-model="adjustPercent"
          @input="percentChange"
          style="width: 220px"
        >
          <el-button slot="append">%</el-button>
        </el-input>
      </el-form-item>
    </template>
  </BatchBySpaceDialog>
</template>

<script>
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
          ],
        },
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
      async getRightTable(value) {
        if (value) {
          try {
            this.rightTable.loading = true;
            const { data } = await Api.baseApi({ ...value, projectId: this.dialogData.data.projectId }, 'penalList', {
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
          this.$refs.batchDialog.submitLoading = true;
          await Api.baseApi(
            arr.map((item) => {
              const { penalCode, penalId, projectId, adjustAmount } = item;
              return {
                penalCode,
                penalId,
                projectId,
                deductionAmount: adjustAmount,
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
    },
  };
</script>
