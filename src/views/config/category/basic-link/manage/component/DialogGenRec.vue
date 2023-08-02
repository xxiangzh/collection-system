<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="切换结算抄表"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1145px"
  >
    <VxeTableTemplate
      :table-data="tableData"
      :tableColumns="tableColumns"
      :is-loading="tableLoading"
      :pad="15"
      :maxHeight="580"
      :isShowPager="false"
      row-key="id"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :disabled="disableSubmit">生成应收</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import Api from '../service/api';
  import { Precision } from '@/enums/commonEnum';
  import { numberToFixed, formatDecimal, debounce, formatTime } from '@/utils/util';
  import { isNum } from '@/utils/validate';

  export default {
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        dialogVisible: true,
        tableData: [],
        tableColumns: [
          {
            title: '计费对象',
            field: 'fullName',
            // width: 120,
            showOverflowTooltip: true,
          },
          {
            title: '收费项',
            field: 'name',
            width: 120,
            showOverflowTooltip: true,
          },
          {
            title: '计费日期',
            field: 'periodDate',
            width: 260,
            render: (h, { row }) => {
              return (
                <div>
                  <el-date-picker
                    style="width: 110px"
                    v-model={row.feeStartDate}
                    type="date"
                    placeholder="开始日期"
                    value-format="yyyy-MM-dd"
                    clearable={false}
                    picker-options={{
                      disabledDate: (time) => {
                        const date = new Date();
                        date.setDate(1);
                        date.setHours(0, 0, 0, 0);
                        return (
                          new Date(time).getTime() > new Date(this.updateRow.effectEndDate).getTime() ||
                          new Date(time).getTime() < date.getTime()
                        );
                      },
                    }}
                    on-change={(val) => {
                      row.periodDate = [val, this.updateRow.effectEndDate];
                      row.periodStartDate = row.periodDate[0];
                      row.periodEndDate = row.periodDate[1];
                      const dateObj = {
                        year: new Date(row.periodDate[0]).getFullYear(),
                        month: new Date(row.periodDate[0]).getMonth(),
                      };
                      row.receivableMonth = formatTime(new Date(dateObj.year, dateObj.month, 1), '{y}-{m}-{d}');
                      row.feeMonth = formatTime(new Date(dateObj.year, dateObj.month, 1), '{y}-{m}-{d}');
                      row.feeStartDate = row.periodDate[0];
                      row.feeEndDate = row.periodDate[1];
                    }}
                  ></el-date-picker>
                  <span class="ml-5 mr-5">-</span>
                  <el-date-picker
                    style="width: 110px"
                    value={this.updateRow.effectEndDate}
                    type="date"
                    disabled
                    placeholder="结束日期"
                    value-format="yyyy-MM-dd"
                  ></el-date-picker>
                  {
                    // <el-date-picker
                    //   style="width: 100%"
                    //   v-model={row.periodDate}
                    //   type="daterange"
                    //   start-placeholder="开始日期"
                    //   end-placeholder="结束日期"
                    //   value-format="yyyy-MM-dd"
                    //   clearable={false}
                    //   picker-options={{
                    //     disabledDate: (time) => {
                    //       return (
                    //         new Date(time).getFullYear() !== new Date().getFullYear() ||
                    //         new Date(time).getMonth() !== new Date().getMonth()
                    //       );
                    //     },
                    //   }}
                    //   on-change={(val) => {
                    //     row.periodStartDate = val[0];
                    //     row.periodEndDate = val[1];
                    //     const dateObj = {
                    //       year: new Date(row.periodDate[0]).getFullYear(),
                    //       month: new Date(row.periodDate[0]).getMonth(),
                    //     };
                    //     row.receivableMonth = formatTime(new Date(dateObj.year, dateObj.month, 1), '{y}-{m}-{d}');
                    //     row.feeMonth = formatTime(new Date(dateObj.year, dateObj.month, 1), '{y}-{m}-{d}');
                    //     row.feeStartDate = row.periodDate[0];
                    //     row.feeEndDate = row.periodDate[1];
                    //   }}
                    // ></el-date-picker>
                  }
                </div>
              );
            },
          },
          {
            title: '仪表号',
            width: 120,
            field: 'subMeterNo',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span>{row.subMeterNo || -''}</span>;
            },
          },
          {
            title: '上期读数',
            field: 'priorPeriodReadingForDisplay',
            width: 120,
            showOverflowTooltip: true,
          },
          {
            title: '本期读数',
            field: 'currentPeriodReadingNew',
            width: 120,
            render: (h, { row }) => {
              const disableInput = !row.feeStartDate;
              return (
                <el-tooltip class="item" effect="dark" content="请先选择计费开始日期" placement="top" disabled={!disableInput}>
                  <el-input
                    type="text"
                    v-inputLimit={{ limit: Precision.Reading, type: '+' }}
                    value={row.currentPeriodReadingNew}
                    disabled={disableInput}
                    on-input={(val) => {
                      row.isBlur = false;
                      this.curReadingInput(row, val);
                    }}
                    on-blur={() => {
                      row.isBlur = true;
                      this.handwordInput(row);
                    }}
                  />
                </el-tooltip>
              );
            },
          },
          {
            title: '用量',
            field: 'usageNew',
            width: 100,
            showOverflowTooltip: true,
          },
          {
            title: '金额',
            field: 'amountNew',
            width: 100,
            showOverflowTooltip: true,
          },
        ],
        tableLoading: false,
      };
    },
    computed: {
      disableSubmit() {
        return this.tableData.some((row) => row.disableSubmit === true);
      },
    },
    mounted() {
      this.initFeeList();
    },
    methods: {
      async initFeeList() {
        this.tableLoading = true;
        const { data } = await Api.baseApi({ ...this.updateRow }, 'detailForRecList');
        this.tableData = data.map((row) => ({
          ...row,
          currentPeriodReadingNew: '',
          amountNew: '',
          usageNew: '',
          disableSubmit: false,
        }));
        this.tableLoading = false;
      },
      async curReadingInput(row, val) {
        if (isNum(val) && !(parseFloat(val) < 0) && parseFloat(val) < 100000000) {
          row.currentPeriodReadingNew = formatDecimal(val, Precision.Reading, '+');
          const { currentPeriodReadingNew, priorPeriodReadingForDisplay, magnification } = row;
          row.usageNew = !(currentPeriodReadingNew - priorPeriodReadingForDisplay < 0)
            ? this.Big(Number(currentPeriodReadingNew))
                .minus(Number(priorPeriodReadingForDisplay))
                .times(Number(magnification))
                .toNumber()
                .toFixed(Precision.Reading)
            : numberToFixed(0, Precision.Reading);
        } else if (val === '') {
          row.currentPeriodReadingNew = '';
          row.amountNew = '';
          row.usageNew = '';
        }
        this.handleCurrentPeriodReadingNewChange(row, val);
      },
      handleCurrentPeriodReadingNewChange: debounce(async function (row, val) {
        if (val) {
          const {
            roomNo,
            productId,
            priorPeriodReadingForDisplay,
            chargeObjectId,
            chargeObjectType,
            buildingId,
            meterReadingId,
            subMeterNo,
            magnification,
            customerId,
            customerType,
          } = row;
          const { data } = await Api.baseApi(
            {
              roomNo,
              projectId: this.updateRow.projectId,
              productId,
              priorPeriodReading: priorPeriodReadingForDisplay,
              chargeObjectId,
              chargeObjectType,
              buildingId,
              meterReadingId,
              currentPeriodReading: val,
              subMeterNo,
              magnification,
              customerId,
              customerType,
            },
            'calProductAmount'
          );
          row.amountNew = !(data < 0) ? numberToFixed(data, 2) : '';
          // 如果此时已经失焦再发起一次抄表
          if (row.isBlur) {
            this.handwordInput(row);
          }
        }
      }, 150),
      async handwordInput(row) {
        if (row.amountNew) {
          row.disableSubmit = true;
          try {
            const {
              buildingId,
              chargeObjectId,
              chargeObjectType,
              productId,
              priorPeriodReading,
              magnification,
              amount,
              receivableMonth,
              subMeterNo,
              feeMonth,
              feeStartDate,
              feeEndDate,
              customerId,
              customerType,
            } = row;
            await Api.baseApi(
              {
                projectId: this.updateRow.projectId,
                buildingId,
                chargeObjectId,
                chargeObjectType,
                productId,
                priorPeriodReading,
                magnification,
                amount,
                receivableMonth,
                currentPeriodReading: row.currentPeriodReadingNew,
                receivableAmount: row.amountNew,
                readingTime: formatTime(new Date()),
                subMeterNo,
                feeMonth,
                feeStartDate,
                feeEndDate,
                customerId,
                customerType,
              },
              'handworkInput'
            );
          } catch (error) {
            console.log(error);
          }
          row.disableSubmit = false;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            for (let i = 0; i < this.tableData.length; i++) {
              const row = this.tableData[i];
              if (!row.feeStartDate) {
                return this.$message.warning('请选择计费开始日期');
              } else if (!row.currentPeriodReadingNew) {
                return this.$message.warning('请输入本期读数');
              } else if (Number(row.currentPeriodReadingNew) < Number(row.priorPeriodReadingForDisplay)) {
                return this.$message.warning('本期读数不能小于上期读数');
              }
            }
            try {
              await this.updateRow?.callback(
                this.tableData.map((row) => {
                  const {
                    amount,
                    amountNew,
                    autoRatio,
                    categoryId,
                    categoryName,
                    chargeObjectId,
                    chargeObjectName,
                    chargeObjectType,
                    currentPeriodReading,
                    currentPeriodReadingNew,
                    customerId,
                    customerType,
                    periodEndDate,
                    periodStartDate,
                    priorPeriodReading,
                    productId,
                    productName,
                    subMeterNo,
                    usage,
                    usageNew,
                  } = row;
                  return {
                    amount,
                    amountNew,
                    autoRatio,
                    categoryId,
                    categoryName,
                    chargeObjectId,
                    chargeObjectName,
                    chargeObjectType,
                    currentPeriodReading,
                    currentPeriodReadingNew,
                    customerId,
                    customerType,
                    periodEndDate,
                    periodStartDate,
                    priorPeriodReading,
                    productId,
                    productName,
                    projectId: this.updateRow.projectId,
                    subMeterNo,
                    usage,
                    usageNew,
                  };
                })
              );
              this.$emit('input', false);
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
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
  ::v-deep .el-input--suffix .el-input__inner {
    padding-right: 10px;
  }
</style>
