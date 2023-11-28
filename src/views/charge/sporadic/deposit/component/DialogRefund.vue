<template>
  <div>
    <el-dialog
      title="退款"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog sporadic-collect-dialog"
      :visible.sync="dialogRefundShow"
      width="1015px"
      top="40px"
      v-loading="loading"
    >
      <div class="chargeObjectName">计费对象：{{ updateRow.chargeObjectName }}</div>
      <el-form ref="form" :model="form" label-width="80px">
        <elm-table
          border
          :columns="columns"
          :data="form.productDetails"
          :highlight-current-row="false"
          :showPagination="false"
          :max-height="500"
          class="poly-table-form"
        />
        <div
          class="table-row-add"
          @click="
            () => {
              form.productDetails.push({ ...productDetailItem });
            }
          "
          v-if="showRowAdd"
          ><i class="el-icon-plus"></i>添加收费项</div
        >
        <div class="mt-25 mb-25">
          <el-row>
            <el-col :span="8">
              <el-form-item
                label="退款类型"
                prop="refundType"
                :rules="[
                  {
                    required: true,
                    message: '退款类型不可为空',
                    trigger: 'blur',
                  },
                ]"
                label-width="95px"
              >
                <el-select v-model="form.refundType" placeholder="请选择退款类型" style="width: 220px">
                  <el-option
                    v-for="item in listTypeInfo.refundTypeList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="退款方式"
                prop="refundWay"
                :rules="[
                  {
                    required: true,
                    message: '退款方式不可为空',
                    trigger: 'change',
                  },
                ]"
                v-if="!isTransferFee"
                label-width="90px"
              >
                <el-select v-model="form.refundWay" placeholder="请选择退款方式" style="width: 220px">
                  <el-option v-for="item in listTypeInfo.refundWayList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="退款金额"
                prop="refundAmount"
                :rules="[
                  {
                    required: true,
                    message: '退款金额不可为空',
                    trigger: 'blur',
                  },
                ]"
                label-width="90px"
              >
                <el-input v-model="form.refundAmount" disabled></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div v-if="isTransferFee">
          <div class="title_wrap">
            <div class="icon_required">
              <span>*</span>
              <span>抵扣收费项</span>
            </div>
            <div class="line"></div>
          </div>
          <div class="mt-25">
            <estate-detail :product-arrears="productArrears" @updateEstate="updateEstate"></estate-detail>
          </div>
        </div>
        <el-form-item label="备注" class="mt-25" label-width="95px">
          <el-input type="textarea" v-model="form.remark" rows="3" class="wid_100" :show-word-limit="false"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick>确定</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import { fetch } from '../service/interactors';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import EstateDetail from './EstateDetail.vue';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'DialogRefund',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      EstateDetail,
    },
    data() {
      return {
        columns: [],
        baseColumns: [
          {
            label: '收费项',
            prop: 'productId',
            maxWidth: 120,
            render: (h, { row, $index }) => {
              return row.isEdit ? (
                <el-form-item
                  prop={`productDetails.${$index}.productId`}
                  rules={[
                    {
                      required: true,
                      message: '不可为空',
                      trigger: 'change',
                    },
                  ]}
                >
                  <el-select
                    v-model={row.productId}
                    size="mini"
                    filterable
                    onChange={(val) => {
                      const item = this.unSelectedProductDetails.find((i) => i.productId === val);
                      row.productId = val;
                      row.productName = item.productName;
                      row.chargeTime = item.chargeTime;
                      row.amount = item.amount;
                      row.refundAvailableAmount = item.refundAvailableAmount;
                      row.refundAmount = item.refundAmount;
                    }}
                  >
                    {this.unSelectedProductDetails.map((item) => {
                      return <el-option key={item.productId} label={item.productName} value={item.productId}></el-option>;
                    })}
                  </el-select>
                </el-form-item>
              ) : (
                <span>{row.productName}</span>
              );
            },
          },
          {
            label: '收款日期',
            prop: 'chargeTime',
            width: 160,
            render: (h, { row }) => {
              return row.isEdit ? <el-input size="mini" v-model={row.chargeTime} disabled /> : <span>{row.chargeTime}</span>;
            },
          },
          {
            label: '实收金额',
            prop: 'amount',
            width: 150,
            render: (h, { row }) => {
              return row.isEdit ? <el-input size="mini" v-model={row.amount} disabled /> : <span>{row.amount}</span>;
            },
          },
          {
            label: '未退金额',
            prop: 'refundAvailableAmount',
            maxWidth: 150,
            render: (h, { row }) => {
              return row.isEdit ? (
                <el-input size="mini" v-model={row.refundAvailableAmount} disabled />
              ) : (
                <span>{row.refundAvailableAmount}</span>
              );
            },
          },
        ],
        operatColumns: [
          {
            label: '退款金额',
            prop: 'refundAmount',
            maxWidth: 150,
            render: (h, { row, $index }) => {
              return (
                <el-form-item
                  prop={`productDetails.${$index}.refundAmount`}
                  rules={[
                    {
                      required: true,
                      message: '不可为空',
                      trigger: 'blur',
                    },
                    {
                      validator: (_, value, callback) => {
                        if (!value) {
                          callback('不可为空');
                        }
                        if (value / 1 > row.refundAvailableAmount) {
                          callback(`应小于未退金额`);
                        }
                        callback();
                      },
                    },
                  ]}
                >
                  <el-input-number size="mini" controls={false} v-model={row.refundAmount} />
                </el-form-item>
              );
            },
          },
          {
            label: '操作',
            width: 100,
            prop: 'name',
            fixed: 'right',
            hidden: true,
            render: (h, { $index, row }) => {
              return (
                <div>
                  {row.isEdit ? (
                    <div>
                      <el-button
                        type="text"
                        size="medium"
                        on-click={() => {
                          if (this.validateField($index)) {
                            this.unSelectedProductDetails = this.unSelectedProductDetails.filter(
                              (i) => i.productId !== row.productId
                            );
                            row.isEdit = false;
                          }
                        }}
                      >
                        保存
                      </el-button>
                      <el-button
                        type="delete"
                        size="medium"
                        on-click={() => {
                          this.form.productDetails.splice($index, 1);
                          row.isEdit = false;
                        }}
                      >
                        取消
                      </el-button>
                    </div>
                  ) : (
                    <div>
                      <ElmPopover
                        uniqueId={$index}
                        on-confirm={() => {
                          this.unSelectedProductDetails.push(row);
                          this.form.productDetails.splice($index, 1);
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            },
          },
        ],
        form: {
          refundType: 'TO_ADVANCE',
          refundAmount: 0,
          refundWay: '',
          remark: '',
          productDetails: [],
        },
        unSelectedProductDetails: [],
        loading: false,
        dialogRefundShow: true,
        productArrears: [],
        selectProductArrears: [],
        listTypeInfo: {
          refundTypeList: [],
          refundWayList: {},
        },
        curDate: formatTime(new Date(), '{y}-{m}-{d}'),
        productDetailItem: {
          productId: '',
          chargeTime: '',
          amount: '',
          refundAvailableAmount: '',
          refundAmount: undefined,
          isEdit: true,
        },
        selectedProductId: '',
      };
    },
    created() {
      this.init();
    },
    computed: {
      // 是否物业费抵扣
      isTransferFee() {
        return this.form.refundType === 'TO_ADVANCE';
      },
      // 总退款金额
      refundAmount() {
        if (this.isTransferFee) {
          return this.selectProductArrears.reduce((prev, cur) => prev.plus(cur.deductAmount ?? 0), this.Big(0)).toNumber();
        } else {
          return this.form.productDetails.reduce((prev, cur) => prev.plus(cur.refundAmount ?? 0), this.Big(0)).toNumber();
        }
      },
      // 备注信息
      remark() {
        const text = `退款日期：${this.curDate}，零星收款单号：${this.updateRow.no}，退款类型：${
          this.listTypeInfo.refundTypeList[this.form.refundType]?.label
        }`;
        if (this.isTransferFee && this.selectProductArrears.length) {
          const str =
            // eslint-disable-next-line array-callback-return
            this.selectProductArrears.reduce((prev, cur) => {
              if (cur.deductAmount > cur.arrearsAmount) {
                return `${prev}（${cur.productName}）、`;
              }
              return prev;
            }, '') ?? '';
          return str ? `${text}, 转入${str.slice(0, str.length - 1)}预收` : text;
        } else {
          return text;
        }
      },
      // 未退金额总计
      restAmount() {
        return this.form.productDetails.reduce((prev, cur) => prev.plus(cur.refundAvailableAmount ?? 0), this.Big(0)).toNumber();
      },
      showRowAdd() {
        return (
          this.unSelectedProductDetails?.length &&
          ((this.form.productDetails?.length && !this.form.productDetails[this.form.productDetails.length - 1]?.isEdit) ||
            !this.form.productDetails?.length)
        );
      },
      selectedProduct() {
        return this.form.productDetails.find((item) => item.productId === this.selectedProductId);
      },
      selectedProductRestAmount() {
        return this.selectedProduct?.refundAvailableAmount;
      },
    },
    watch: {
      refundAmount: {
        handler(val) {
          this.form.refundAmount = val;
        },
        immediate: true,
      },
      remark: {
        handler(val) {
          this.form.remark = val;
        },
        immediate: true,
      },
      isTransferFee: {
        handler(val) {
          if (!val) {
            this.columns = [...this.baseColumns, ...this.operatColumns];
          } else {
            this.columns = [
              {
                label: '',
                prop: 'selectedProductId',
                width: 55,
                render: (h, { row }) => {
                  return (
                    <el-radio class="ml-10" v-model={this.selectedProductId} label={row.productId}>
                      &nbsp;
                    </el-radio>
                  );
                },
              },
              ...this.baseColumns,
            ];
          }
        },
        immediate: true,
      },
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 收费项列表
        fetch({ serialNo: this.updateRow.no }, 'getOddDetails').then((data) => {
          this.form.productDetails = data?.productDetails.reduce((pre, i) => {
            if (i.refundAvailableAmount > 0) {
              pre.push({
                ...i,
                refundAmount: i.refundAvailableAmount,
                chargeTime: this.updateRow.chargeTime,
                isEdit: false,
              });
            }
            return pre;
          }, []);
        });

        const { projectId, chargeObjectId, chargeObjectName, chargeObjectType, customerId, customerType } = this.updateRow;
        fetch(
          { projectId, chargeObjectId, chargeObjectName, chargeObjectType, customerId, customerType },
          'getEstateDetail'
        ).then((data) => {
          this.productArrears = data.productArrears ?? [];
        });

        // 退款类型
        useDictionary('RFDTP').then((data) => {
          this.listTypeInfo.refundTypeList = data;
        });

        // 退款方式
        useDictionary('RFDWY', ['DEDUCT'], { isAuth: true }).then((data) => {
          this.listTypeInfo.refundWayList = data;
        });
      },
      validateField(index) {
        let result = true;
        for (const item of this.$refs.form.fields) {
          if (item.prop.split('.')[1] / 1 === index) {
            // eslint-disable-next-line no-loop-func
            this.$refs.form.validateField(item.prop, (error) => {
              if (error !== '') {
                result = false;
              }
            });
          }
          if (!result) break;
        }
        return result;
      },

      updateEstate(list) {
        if (!this.selectedProduct) return;
        this.selectProductArrears = list.filter((item) => item.isChecked);
        this.$nextTick(() => {
          if (this.selectProductArrears.length > 0) {
            if (this.Big(this.selectedProductRestAmount).lt(this.form.refundAmount)) {
              return this.$message.warning(
                `各项抵扣收费项总计金额为${this.form.refundAmount.toFixed(2)}超过了未退金额${
                  this.selectedProductRestAmount
                },请修改输入的转入金额`
              );
            }
          }
        });
      },
      validProduct() {
        return new Promise((resolve) => {
          if (!this.form.productDetails.length) {
            return this.$message.warning('收费项不能为空');
          }
          if (this.form.refundType === 'TO_ADVANCE') {
            if (!this.selectedProduct) {
              return this.$message.warning('请选择要退款的收费项');
            }
            if (this.selectProductArrears.length <= 0) {
              return this.$message.warning('请先勾选需要抵扣的收费项');
            } else {
              const item = this.selectProductArrears.find((tem) => tem.deductAmount === undefined || tem.deductAmount === 0);
              if (item) {
                return this.$message.warning(`请输入收费项:${item.productName} 需要抵扣的金额`);
              }
              if (this.Big(this.selectedProductRestAmount).lt(this.form.refundAmount)) {
                return this.$message.warning(
                  `各项抵扣收费项总计金额为${this.form.refundAmount.toFixed(2)}超过了未退金额${
                    this.selectedProductRestAmount
                  },请修改输入的转入金额`
                );
              }
            }
          }
          resolve();
        });
      },
      // 抵扣的物业费 分到各项
      dealRefundAmountItem(data, total) {
        const list = JSON.parse(JSON.stringify(data));
        let sum = total;
        let result = [];
        if (this.isTransferFee) {
          list
            .filter((item) => item.productId === this.selectedProductId)
            .forEach((cur) => {
              if (sum === 0) {
                cur.refundAmount = 0;
                return false;
              }
              if (cur.refundAvailableAmount >= sum) {
                cur.refundAmount = sum;
                sum = 0;
              } else {
                cur.refundAmount = cur.refundAvailableAmount;
                sum = this.Big(sum).minus(cur.refundAvailableAmount).toNumber();
              }
              result.push(cur);
            });
        } else {
          result = list;
        }
        return result;
      },
      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            this.$refs.form.validate((valid) => {
              if (valid) {
                this.validProduct()
                  .then(() => {
                    const toFixedNum = (val) => {
                      return this.Big(val).toFixed(2);
                    };
                    let text = '';
                    if (!this.isTransferFee) {
                      text = `本次直接退款金额为：<span>${toFixedNum(this.form.refundAmount)}</span>元，请确认!`;
                    } else {
                      text = `<div class="content_top">
                          <i class="el-icon-warning"></i>
                        本次退款,各项抵扣收费项总计金额为：<span>${toFixedNum(this.form.refundAmount)}元</span>，请确认!</div>
                        <ul class="detali_desc">`;
                      this.selectProductArrears.forEach((item) => {
                        text += `<li>
                            <div class="item_name" title="${item.productName.length > 7 ? item.productName : ''}">
                              <div class="item_productName">${item.productName}</div>
                              <div class="item_flag">：</div>
                             </div>
                            <div>
                              欠费金额：<span>${toFixedNum(item.arrearsAmount)}</span>元，转入金额：<span>${toFixedNum(
                          item.deductAmount
                        )}</span>元${
                          item.advanceAmount != null ? `，预收金额：<span>${toFixedNum(item.advanceAmount)}</span>元` : ''
                        }
                            </div>
                          </li>`;
                      });
                      text += `<ul>`;
                    }
                    this.$confirm(text, '退款确认', {
                      dangerouslyUseHTMLString: true,
                      confirmButtonText: '确定',
                      cancelButtonText: '返回',
                      customClass: 'danger-msg small-btn',
                    })
                      .then(async () => {
                        this.loading = true;
                        const { refundAmount, refundType, remark, refundWay } = this.form;
                        const params = {
                          chargeSerialNo: this.updateRow.no,
                          projectId: this.updateRow.projectId,
                          details: this.dealRefundAmountItem(this.form.productDetails, this.refundAmount),
                          deductProductDetails:
                            refundType === 'REFUND'
                              ? []
                              : this.selectProductArrears.map((tem) => {
                                  return {
                                    deductAmount: tem.deductAmount,
                                    productId: tem.productId,
                                    productName: tem.productName,
                                    remark: tem.remark,
                                  };
                                }),
                          refundAmount,
                          refundType,
                          refundWay,
                          remark: remark ?? '',
                        };
                        try {
                          await this.handleUpdate({
                            params,
                            text: '退款成功',
                          });
                          this.loading = false;
                          this.$emit('input', false);
                        } catch (error) {
                          this.loading = false;
                        }
                      })
                      .catch(() => {});
                  })
                  .catch((err) => {
                    console.log(err);
                  });
              }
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
  .chargeObjectName {
    margin-bottom: 20px;
    font-size: 16px;
    font-weight: bolder;
    color: $--color-text-primary;
  }
  .normal-dialog {
    .table-row-add {
      width: 100%;
      padding: 8px 0;
      background: rgba(45, 115, 218, 0.1);
      color: #2d73da;
      text-align: center;
      margin-top: 10px;
      cursor: pointer;
    }
    .refund-dialog-header {
      margin-bottom: 10px;
      color: $--color-text-primary;
      .refund-dialog-total {
        font-weight: 600;
        font-size: 16px;
      }
      .refund-dialog-amount {
        color: #f55023;
        font-weight: bolder;
      }
    }
    ::v-deep.no_label .el-form-item__content {
      margin-left: 0 !important;
    }
    ::v-deep.el-dialog {
      max-height: calc(100% - 50px);
    }
    ::v-deep.el-dialog__body {
      max-height: calc(100vh - 180px);
      overflow-y: auto;
    }
  }
  .sporadic-collect-dialog {
    .primary-color {
      color: #2d73da;
    }
    .waring-color {
      color: #f55023;
    }
    // .success-color {
    //   color: rgb(38, 189, 183);
    // }
    .amount {
      color: #2d73da;
      span {
        color: #f55023;
        font-weight: bolder;
      }
    }
  }
  .flex_wrap {
    display: flex;
    justify-content: space-between;
    .amount_wrap {
      display: flex;
      align-items: center;
      margin-left: 10px;
      .amount_label {
        display: flex;
        align-items: center;
        > span:first-child {
          color: #f56c6c;
          margin-right: 4px;
        }
        > span:last-child {
          margin-right: 12px;
        }
      }
    }
  }
  .title_wrap {
    display: flex;
    align-items: center;
    margin: 8px 0;
    .icon_required {
      flex: 0 0 100px;
      > span:first-child {
        color: #f56c6c;
        margin-right: 4px;
      }
      > span:last-child {
        margin-right: 12px;
      }
    }
    .line {
      width: 100%;
      height: 1px;
      background: #eeeeee;
    }
  }
  ::v-deep.elm-form .el-form-item__content .el-textarea.wid_100 {
    width: 100%;
  }
</style>
