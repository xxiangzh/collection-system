<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1350px"
  >
    <template slot="title">
      <span class="el-dialog__title">{{ dialogTitle }}</span>
      <el-tooltip class="item" effect="light" placement="top">
        <div slot="content" style="max-width: 412px; color: #333; line-height: 20px; font-size: 13px">
          若收费项无欠费，则所有历史月份（非当前月）数据均不展示。
        </div>
        <i class="el-icon-question ml-10" style="color: #999999; font-size: 18px"></i>
      </el-tooltip>
    </template>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      inline
      label-position="right"
      label-width="80px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    />
    <el-form ref="tableForm" inline :model="this" class="adjustForm">
      <VxeTableTemplate
        :table-data="tableData"
        :tableColumns="tableColumns"
        :is-loading="tableLoading"
        :pad="15"
        :maxHeight="550"
        :isShowPager="false"
      />
    </el-form>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import Api from '../service/api';

  export default {
    name: 'DialogAdjust',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        loading: false,
        dialogVisible: false,
        listTypeInfo: {
          feeTypeList: [
            { label: '基本费', value: 1 },
            { label: '违约金', value: 2 },
          ],
        },
        formData: {
          ref: null,
          data: {},
          rules: {},
          btnList: [],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '楼栋单元',
              value: 'buildingName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '房间号',
              value: 'spaceName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '客户字段',
              value: 'customerName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '应收月份',
              value: 'receivableMonthList',
              type: 'date',
              event: 'receivableMonthList',
              el: {
                type: 'monthrange',
                'value-format': 'yyyy-MM-dd',
                clearable: true,
              },
            },
            {
              label: '调整类型',
              value: 'feeType',
              type: 'select',
              event: 'feeType',
              list: 'feeTypeList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: false,
                disabled: true,
              },
            },
          ],
        },
        tableData: [],
        tableColumns: [
          {
            title: '应收月份',
            field: 'receivableMonth',
            width: 130,
            showOverflowTooltip: true,
          },
          this.updateRow.feeType === 1 && {
            title: '计费月份',
            field: 'feeMonthList',
            width: 120,
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return (
                <el-select v-model={row.feeMonth} style="width: 100%" disabled={row.feeMonthList?.length === 1}>
                  {row.feeMonthList?.map((item) => (
                    <el-option label={item} value={item} key={item}></el-option>
                  ))}
                </el-select>
              );
            },
          },
          {
            title: '收费项',
            field: 'productName',
            width: 180,
            showOverflowTooltip: true,
          },
          {
            title: '欠费金额',
            field: 'balanceAmount',
            width: 130,
            showOverflowTooltip: true,
          },
          {
            title: '预收金额',
            field: 'advanceAmount',
            width: 130,
            showOverflowTooltip: true,
          },
          {
            title: '调整金额',
            field: 'adjustAmount',
            showOverflowTooltip: true,
            renderHeader: () => (
              <span>
                <span style="color: red">*</span> 调整金额
              </span>
            ),
            render: (h, { row, seq }) => {
              const ref = 'tableForm';
              const validateProp = (p) => `tableData.${seq - 1}.${p}`;
              return (
                <div>
                  <el-form-item prop={validateProp('adjustType')}>
                    <el-select
                      v-model={row.adjustType}
                      placeholder="请选择方案"
                      style="width: 120px;"
                      on-input={(v) => {
                        this.$set(row, v === '0' ? 'adjustAmount' : 'adjustRatioPercent', '');
                        this.$nextTick(() => {
                          this.$refs[ref].clearValidate(validateProp('adjustRatioPercent'));
                          this.$refs[ref].clearValidate(validateProp('adjustAmount'));
                        });
                      }}
                      disabled={!this.isAdjustAuthority && !row.canAdjustFlag}
                    >
                      <el-option label="按比例" value="0" />
                      <el-option label="按金额" value="1" />
                    </el-select>
                  </el-form-item>
                  <el-form-item prop={validateProp('increase')}>
                    <el-select
                      v-model={row.increase}
                      disabled={!row.adjustType}
                      placeholder="请选择范围"
                      style="width: 120px;"
                      on-input={(v) => {
                        v === 'true'
                          ? this.$nextTick(() => {
                              Number(row.adjustRatioPercent) && this.$refs[ref].clearValidate(validateProp('adjustRatioPercent'));
                              Number(row.adjustAmount) && this.$refs[ref].clearValidate(validateProp('adjustAmount'));
                            })
                          : row.adjustType === '0'
                          ? Number(row.adjustRatioPercent) && this.$refs[ref].validateField(validateProp('adjustRatioPercent'))
                          : Number(row.adjustAmount) && this.$refs[ref].validateField(validateProp('adjustAmount'));
                      }}
                    >
                      <el-option label="上调" value="true" />
                      <el-option label="下调" value="false" />
                    </el-select>
                  </el-form-item>
                  {row.adjustType === '0' ? (
                    <el-form-item
                      prop={validateProp('adjustRatioPercent')}
                      rules={[
                        {
                          validator: (rule, value, callback) => {
                            if (row.adjustType === '0' && (row.adjustRatioPercent == null || row.adjustRatioPercent === '')) {
                              callback();
                            } else if (row.adjustType === '0' && !(row.adjustRatioPercent > 0)) {
                              callback('比例必须大于0');
                            } else if (row.adjustType === '0' && row.increase === 'false' && row.adjustRatioPercent > 100) {
                              callback('下调幅度不能超过100%');
                            } else {
                              callback();
                            }
                          },
                          trigger: ['blur', 'change'],
                        },
                      ]}
                    >
                      <el-input
                        style="width: 120px"
                        disabled={!row.adjustType || !row.increase}
                        value={row.adjustRatioPercent}
                        v-inputLimit={{ limit: 2, type: '+' }}
                        on-input={(val) => {
                          if (!(val > 100000000)) {
                            this.$set(
                              row,
                              'adjustRatio',
                              this.Big(val || 0)
                                .div(100)
                                .toNumber()
                                .toFixed(2)
                            );
                            this.$set(row, 'adjustRatioPercent', val);
                          }
                        }}
                      >
                        <i slot="suffix">%</i>
                      </el-input>
                    </el-form-item>
                  ) : (
                    <el-form-item
                      prop={validateProp('adjustAmount')}
                      rules={[
                        {
                          validator: (rule, value, callback) => {
                            if (row.adjustType === '1' && (row.adjustAmount == null || row.adjustAmount === '')) {
                              callback();
                            } else if (row.adjustType === '1' && !(row.adjustAmount > 0)) {
                              callback(`调整金额必须大于0`);
                            } else if (
                              row.adjustType === '1' &&
                              row.increase === 'false' &&
                              row.adjustAmount > Number(row.balance)
                            ) {
                              callback(`下调金额不能超过${row.balance}`);
                            } else {
                              callback();
                            }
                          },
                          trigger: ['blur', 'change'],
                        },
                      ]}
                    >
                      <el-input
                        style="width: 120px"
                        disabled={!row.adjustType || !row.increase}
                        value={row.adjustAmount}
                        v-inputLimit={{ limit: 2, type: '+' }}
                        on-input={(val) => {
                          if (!(val > 100000000)) this.$set(row, 'adjustAmount', val);
                        }}
                      />
                    </el-form-item>
                  )}
                </div>
              );
            },
          },
          {
            title: '调整原因',
            field: 'description',
            width: 140,
            showOverflowTooltip: true,
            renderHeader: () => (
              <span>
                <span style="color: red">*</span> 调整原因
              </span>
            ),
            render: (h, { row, seq }) => {
              const validateProp = (p) => `tableData.${seq - 1}.${p}`;
              return (
                <el-form-item
                  prop={validateProp('description')}
                  rules={[
                    {
                      validator: (rule, value, callback) => {
                        if (
                          (this.Big(row.adjustAmount || 0).gt(0) || this.Big(row.adjustRatio || 0).gt(0)) &&
                          !row.description?.trim()
                        ) {
                          callback('请输入调整原因');
                        } else {
                          callback();
                        }
                      },
                      trigger: ['blur', 'change'],
                    },
                  ]}
                  style="margin-right: 0"
                >
                  <el-input v-model={row.description} disabled={!this.isAdjustAuthority && !row.canAdjustFlag}></el-input>
                </el-form-item>
              );
            },
          },
        ].filter(Boolean),
        tableLoading: false,
        isAdjustAuthority: false,
      };
    },
    computed: {
      dialogTitle() {
        return `${this.listTypeInfo.feeTypeList.find((item) => item.value === this.updateRow.feeType)?.label || ''}调整`;
      },
    },
    created() {
      const store = this.$store.state.menu?.buttonData || [];
      const commonBtnCode = store[this.$router.currentRoute.meta.rootPath]?.button || [];
      this.isAdjustAuthority = commonBtnCode.includes('IS_ADJUST');
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.formData.data = { ...this.updateRow };
        this.getTableData();
      });
    },
    methods: {
      async getTableData() {
        const monthArray = this.formData.data.receivableMonthList;
        const monthList = this.formData.data.receivableMonthList?.length
          ? this.getYearAndMonth(monthArray[0], monthArray[1])
          : [];
        const receivableMonthList = monthList.map((item) => {
          return {
            receivableMonth: item,
          };
        });
        try {
          this.tableLoading = true;
          const obj = {
            ...this.formData.data,
            receivableMonthList,
            nonCodeFlag: true,
            showSettled: true,
            masterOwnerId: undefined, // 1001374 不要传 masterOwnerId
          };
          const { data } = await Api.baseApi(obj, 'billforadjust');
          this.tableData = (data.bills ?? []).map((item) => {
            let { feeMonth } = item;
            if (!feeMonth) {
              item.feeMonthList?.forEach((m) => {
                if (!feeMonth || feeMonth > m) {
                  feeMonth = m;
                }
              });
            }
            return {
              ...item,
              balance: item.balanceAmount,
              feeMonth,
            };
          });
          console.log(data, this.tableData);
        } catch (error) {
          console.log(error);
        } finally {
          this.tableLoading = false;
        }
      },
      getYearAndMonth(start, end) {
        const result = [];
        const starts = start.split('-');
        const ends = end.split('-');
        let staYear = parseInt(starts[0], 10);
        let staMon = parseInt(starts[1], 10);
        const endYear = parseInt(ends[0], 10);
        const endMon = parseInt(ends[1], 10);
        while (staYear <= endYear) {
          if (staYear === endYear) {
            while (staMon <= endMon) {
              const str = `${staYear}-${staMon >= 10 ? staMon : `0${staMon}`}`;
              result.push(str);
              staMon++;
            }
            staYear++;
          } else {
            if (staMon > 12) {
              staMon = 1;
              staYear++;
            }
            const str = `${staYear}-${staMon >= 10 ? staMon : `0${staMon}`}`;
            result.push(str);
            staMon++;
          }
        }
        return result;
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            const {
              // description,
              // deductionAmount,
              // adjustReason,
              // penalId,
              // penalCode,

              projectId,
              masterOwnerId,
              chargeObjectId,
              chargeObjectType,
              customerId,
              customerType,
              ownerName,
            } = this.formData.data;
            const catchApi = async (...rest) => {
              this.shouldRefresh = true;
              try {
                await Api.baseApi(...rest);
              } catch (error) {
                // 接口报错也要刷新，同时调整多条，有个别的调整不了会有提示
                this.getTableData();
                throw new Error(error);
              }
            };
            try {
              this.loading = true;
              await this.$refs.tableForm.validate();
              const tableData = this.tableData.filter((item) => {
                return this.Big(item.adjustAmount || 0).gt(0) || this.Big(item.adjustRatio || 0).gt(0);
              });
              if (tableData.length === 0) {
                this.$message.warning('请至少调整一项');
                throw new Error();
              }
              if (this.formData.data.feeType === 1) {
                await catchApi(
                  tableData.map((item) => ({
                    adjustType: item.adjustType,
                    description: item.description,
                    increase: item.increase,
                    adjustRatio: item.adjustRatio,
                    adjustAmount: item.adjustAmount,
                    productId: item.productId,
                    relationOrderId: item.relationOrderId,
                    projectId,
                    receivableMonth: item.receivableMonth,
                    masterOwnerId,
                    chargeObjectId,
                    chargeObjectType,
                    customerId,
                    customerType,
                    ownerName,
                    isFromContract: false,
                    orderLineId: item.orderLineId,
                    feeMonth: item.feeMonth,
                  })),
                  'adjustBatch'
                );
              } else {
                const getDeductionAmount = (item) => {
                  const { balanceAmount, adjustType, increase, adjustAmount, adjustRatioPercent } = item;
                  if (adjustType === '0') {
                    return Number(
                      this.Big(balanceAmount)
                        .times(Number(adjustRatioPercent))
                        .times(increase === 'true' ? 1 : -1)
                        .times(0.01)
                        .toFixed(2)
                    );
                  } else {
                    return this.Big(adjustAmount)
                      .times(increase === 'true' ? 1 : -1)
                      .toNumber();
                  }
                };
                await catchApi(
                  tableData.map((item) => ({
                    adjustReason: item.description,
                    deductionAmount: getDeductionAmount(item),
                    penalCode: item.penalCode,
                    penalId: item.penalId,
                    projectId,
                    productId: item.productId,
                    chargeObjectId,
                    chargeObjectType,
                    receivableMonth: item.receivableMonth,
                    customerId,
                    customerType,
                  })),
                  'batchReduction'
                );
              }
              this.$message.success('操作成功');
              this.handleClick('cancel');
            } catch (error) {
              this.loading = false;
            }
            break;
          case 'cancel':
            this.shouldRefresh && this.$store.dispatch(`table/getTableData`);
            this.dialogVisible = false;
            setTimeout(() => {
              this.loading = false;
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
      handleEvent(ev) {
        switch (ev) {
          case 'receivableMonthList':
          case 'feeType':
            this.getTableData();
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .adjustForm {
    ::v-deep .el-form-item--small.el-form-item {
      margin-bottom: 0;
    }
  }
  ::v-deep .vxe-table--body .vxe-body--row .vxe-body--column:nth-last-of-type(1) .vxe-cell,
  ::v-deep .vxe-table--body .vxe-body--row .vxe-body--column:nth-last-of-type(2) .vxe-cell {
    overflow: visible !important;
  }
</style>
