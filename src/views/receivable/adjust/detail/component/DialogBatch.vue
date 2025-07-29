<template>
  <BatchBySpaceDialog
    ref="batchDialog"
    v-bind="$attrs"
    v-on="$listeners"
    :dialogData="dialogData"
    :rightTable="rightTable"
    @getRightTable="getRightTable"
    @onSubmit="onBatchSubmit"
    :sumUpFields="['balanceAmount', 'adjustAmount']"
    :dialogWidth="dialogData.type === 'household' ? '1300px' : '1440px'"
    :household="dialogData.type === 'household'"
  >
    <template #form>
      <el-form-item label="费用类型">
        <el-input :value="dialogData.data.feeTypeLabel" disabled style="width: 220px" />
      </el-form-item>
      <el-form-item label="应收月份">
        <el-date-picker
          style="width: 310px"
          v-model="monthRangeData"
          @change="monthRangeChange"
          type="monthrange"
          valueFormat="yyyy-MM-dd HH:mm:ss"
          start-placeholder="请选择开始月份"
          end-placeholder="请选择结束月份"
        />
      </el-form-item>
      <el-form-item v-if="dialogData.type === 'household'" label="客户" label-width="42px" style="width: calc(100% - 420px)">
        <el-select
          v-model="customerIdList"
          style="width: 220px"
          multiple
          filterable
          collapse-tags
          @change="getRightTable($refs.batchDialog.query)"
        >
          <el-option
            v-for="item in listTypeInfo.customerList"
            :label="item.name"
            :value="item.customerId"
            :key="item.customerId"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-divider class="form-divider" />
      <el-form-item label="账单状态">
        <el-select v-model="payStatus" @change="(v) => $set($refs.batchDialog.query, 'payStatus', v)" style="width: 110px">
          <el-option label="未缴费" value="NOPAY" />
          <el-option label="已缴费" value="PAYED" />
        </el-select>
      </el-form-item>
      <el-form-item label="调整方案" :required="!isDIY" :label-width="isDIY ? '70px' : '80px'">
        <el-select v-model="adjustPlan.adjustType" @change="adjustTypeChange" style="width: 100px; margin-right: 10px">
          <el-option v-for="{ label, value } in adjustTypeList" :key="value" :label="label" :value="value" />
        </el-select>
        <el-select
          v-model="adjustPlan.adjustWay"
          :disabled="isDIY"
          @change="() => adjustPercentInput(adjustPlan.adjustPercent)"
          style="margin-right: 10px"
          :style="{ width: isDIY ? '110px' : '100px' }"
        >
          <el-option label="上调" value="RAISE" />
          <el-option label="下调" value="DOWN" />
        </el-select>
        <el-input
          style="width: 100px"
          v-model="adjustPlan.adjustPercent"
          :disabled="isDIY"
          @input="adjustPercentInput"
          v-inputLimit="{ limit: 2, type: '+', max: 99999999 }"
        >
          <i slot="suffix" v-show="adjustPlan.adjustType === 'RATIO'">%</i>
        </el-input>
      </el-form-item>
      <el-form-item label="调整原因" :required="!isDIY" :label-width="isDIY ? '70px' : '80px'">
        <el-input v-model="adjustReason" @input="reasonChange" placeholder="请输入调整原因" style="width: 310px" />
      </el-form-item>
    </template>
  </BatchBySpaceDialog>
</template>

<script lang="jsx">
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
      const ADJUST_TYPE = [
        { label: '按比例', value: 'RATIO' },
        { label: '按金额', value: 'AMOUNT' },
        { label: '自定义', value: 'CUSTOMIZE' },
      ];
      const household = this.dialogData.type === 'household';
      return {
        adjustTypeList: ADJUST_TYPE,
        monthRangeData: null,
        payStatus: 'NOPAY',
        adjustPlan: {
          adjustType: '',
          adjustWay: '',
          adjustPercent: '',
        },
        adjustReason: '',
        rightTable: {
          tableData: [],
          loading: false,
          tableColumns: [
            {
              type: 'seq',
            },
            {
              title: '明细编码',
              field: 'no',
              width: 100,
            },
            {
              title: '楼栋单元',
              field: 'buildUnit',
              width: 100,
            },
            {
              title: '房间号',
              field: 'room',
              width: household ? 135 : 65,
            },
            {
              title: '客户',
              field: 'customerName',
              width: household ? 135 : 70,
            },
            {
              title: '收费项',
              field: 'productName',
              width: 100,
            },
            {
              title: '应收月份',
              field: 'receivableMonth',
              width: household ? 135 : 77,
            },
            {
              title: '计费月份',
              field: 'feeMonth',
              width: 120,
              render: (h, { row }) => {
                return (
                  <el-select v-model={row.feeMonth} style="width: 100%" disabled={row.feeMonthListForAdjust?.length === 1}>
                    {row.feeMonthListForAdjust?.map((item) => (
                      <el-option label={item} value={item} key={item}></el-option>
                    ))}
                  </el-select>
                );
              },
            },
            {
              title: '应收金额',
              field: 'amount',
              width: 100,
            },
            {
              title: '欠费金额',
              field: 'balanceAmount',
              width: 100,
            },
            {
              title: '调整金额',
              field: 'adjustAmount',
              type: 'inputNumber',
              inputLimitProps: { limit: 2, type: '+-' },
              minOppositeField: 'balanceAmount',
              fixed: 'right',
              width: 110,
            },
            {
              title: '调整原因',
              field: 'adjustReason',
              width: 150,
              fixed: 'right',
              type: 'input',
            },
          ],
        },

        oldChargeObjectId: null,
        customerIdList: [],
        listTypeInfo: {
          customerList: [],
        },
      };
    },
    computed: {
      isDIY() {
        return this.adjustPlan.adjustType === 'CUSTOMIZE';
      },
    },
    mounted() {
      this.adjustPlan.adjustType = this.adjustTypeList[0].value;
      this.$set(this.$refs.batchDialog.query, 'payStatus', this.payStatus);
    },
    watch: {
      'rightTable.tableData': {
        handler() {
          !Number.isNaN(Number(this.adjustPlan.adjustPercent)) &&
            (this.adjustPlan.adjustPercent || this.adjustPlan.adjustPercent === 0) &&
            this.adjustPercentInput(this.adjustPlan.adjustPercent);
        },
      },
      'adjustPlan.adjustType': {
        handler() {
          this.rightTable.tableColumns.forEach((i) => {
            if (i.field === 'adjustAmount') i.type = this.isDIY ? 'inputNumber' : '';
            if (i.field === 'adjustReason') i.type = this.isDIY ? 'input' : '';
          });
        },
      },
    },
    methods: {
      async getCustomerByChargeObject() {
        const { household, formData, query, listTypeInfo } = this.$refs.batchDialog;
        if (household && formData.data.customerType === 'space' && query.spaceIdList?.length === 1) {
          const { chargeObjectId, chargeObjectType } = listTypeInfo.roomNoList.find((i) => i.id === query.spaceIdList[0]) ?? {};
          if (chargeObjectId !== this.oldChargeObjectId) {
            this.oldChargeObjectId = chargeObjectId;
            this.customerIdList = [];
            const { data } = chargeObjectId
              ? await Api.baseApi(
                  {
                    chargeObjectId,
                    chargeObjectType,
                    projectId: this.dialogData.data.projectId,
                  },
                  'getCustomerByChargeObject'
                )
              : { data: [] };
            this.listTypeInfo.customerList = data;
          }
        }
      },
      async getRightTable(value) {
        if (value) {
          try {
            this.rightTable.loading = true;
            this.getCustomerByChargeObject();
            const store = this.$store.state.menu?.buttonData || {};
            const commonBtnCode = store[this.$router.currentRoute.meta.rootPath]?.button || [];
            const { data } = await Api.baseApi(
              {
                ...value,
                projectId: this.dialogData.data.projectId,
                isAdjustAuthority: commonBtnCode.includes('IS_ADJUST'),
                chargeObjectInfoList: this.listTypeInfo.customerList
                  .filter((i) => this.customerIdList.includes(i.customerId))
                  .map((i) => ({
                    customerId: i.customerId,
                    customerType: i.customerType,
                  })),
              },
              'batchAdjustList',
              {
                timeout: 10 * 60 * 1000,
              }
            );
            this.rightTable.tableData = data.map((i) => {
              const {
                chargeObjectId,
                chargeObjectType,
                customerId,
                customerType,
                productId,
                receivableMonth,
                masterOwnerId,
                receivableId,
              } = i;
              let { feeMonth } = i;
              if (!feeMonth) {
                i.feeMonthListForAdjust?.forEach((m) => {
                  if (!feeMonth || feeMonth > m) {
                    feeMonth = m;
                  }
                });
              }
              return {
                ...i,
                id: `${chargeObjectId}${chargeObjectType}${customerId}${customerType}${productId}${receivableMonth}${masterOwnerId}${receivableId}`,
                adjustAmount: undefined,
                feeMonth,
              };
            });
            this.adjustPercentInput(this.adjustPlan.adjustPercent);
            this.reasonChange(this.adjustReason);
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
          if (this.isDIY) {
            const errorIndex = list.findIndex(
              (i) => (i.adjustAmount === undefined && i.adjustReason) || (i.adjustAmount && i.adjustReason === '')
            );
            if (errorIndex !== -1) {
              this.$message.error(
                `第${errorIndex + 1}行请输入${list[errorIndex].adjustAmount === undefined ? '调整金额' : '调整原因'}`
              );
              return;
            }
          } else {
            if (!this.adjustPlan.adjustWay || !this.adjustPlan.adjustPercent) {
              this.$message.error('请输入调整方案');
              return;
            }
            if (!this.adjustReason) {
              this.$message.error('请输入调整原因');
              return;
            }
          }
          this.$refs.batchDialog.submitLoading = true;
          await Api.baseApi(
            {
              productList: list.filter((i) => Boolean(i.adjustAmount === 0 ? true : i.adjustAmount)),
              projectId: this.dialogData.data.projectId,
            },
            'batchSave',
            {
              timeout: 5 * 60 * 1000,
              retry: 0,
              approveCode: this.dialogData.type === 'household' ? 'BASE_ADJUST_BY_HOUSE' : 'BASE_ADJUST_BATCH',
            }
          );
          this.$message.success('提交成功');
          this.$refs.batchDialog.submitLoading = false;
          this.$emit('input', false);
          this.$store.dispatch(`table/getTableData`);
        } catch (error) {
          console.log(error);
          this.$refs.batchDialog.submitLoading = false;
        }
      },
      monthRangeChange(val) {
        ['receivableMonthStart', 'receivableMonthEnd'].forEach((item, index) => {
          this.$set(this.$refs.batchDialog.query, item, val ? val[index] : '');
        });
      },
      adjustPercentInput: debounce(function (v) {
        if (this.adjustPlan.adjustType === 'RATIO' && this.adjustPlan.adjustWay === 'DOWN' && this.Big(v).toNumber() > 100) {
          this.adjustPlan.adjustPercent = 100;
        }
        const handleNum = (num, isOpposite) => (isOpposite ? this.Big(0).minus(Number(num)).toNumber() : num);
        this.$refs.batchDialog.rightTableData = this.$refs.batchDialog.rightTableData.map((item) => {
          const calAmount = !(`${this.adjustPlan.adjustWay}` && this.adjustPlan.adjustPercent !== '')
            ? ''
            : this.adjustPlan.adjustType === 'RATIO'
            ? this.Big(handleNum(item.balanceAmount, this.adjustPlan.adjustWay === 'DOWN'))
                .times(Number(this.adjustPlan.adjustPercent))
                .times(0.01)
                .toFixed(2)
            : handleNum(this.adjustPlan.adjustPercent, this.adjustPlan.adjustWay === 'DOWN');
          return {
            ...item,
            adjustAmount: `${calAmount}` ? Math.max(Number(calAmount), handleNum(item.balanceAmount, true)) : undefined,
          };
        });
      }),

      adjustTypeChange() {
        if (this.isDIY) {
          this.adjustPlan = {
            ...this.adjustPlan,
            adjustWay: '',
            adjustPercent: '',
          };
        }
        this.adjustPercentInput(this.adjustPlan.adjustPercent);
        this.reasonChange(this.adjustReason);
      },
      reasonChange: debounce(function (v) {
        this.$refs.batchDialog.rightTableData = this.$refs.batchDialog.rightTableData.map((item) => {
          return {
            ...item,
            adjustReason: this.isDIY ? item.adjustReason || v : v,
          };
        });
      }),
    },
  };
</script>

<style lang="scss" scoped>
  .form-divider {
    margin: 0 0 18px 0 !important;
  }
</style>
