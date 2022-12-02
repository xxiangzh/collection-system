<template>
  <div>
    <el-dialog
      title="退款"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog sporadic-collect-dialog"
      :visible.sync="dialogRefundShow"
      width="800px"
      top="40px"
    >
      <!-- <elm-table
        v-loading="isLoading"
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        max-height="550"
        @pageChange="getTableList"
        @row-click="handleRowClick"
        @selection-change="handleSelectRow"
      /> -->
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        label-position="right"
        :show-message="false"
        label-width="140px"
        :validate-on-rule-change="false"
        @handleClick="handleClick"
      >
        <template v-slot:form-chargeObjectName>
          {{ formData.data.chargeObjectName }}
        </template>
        <template v-slot:form-productIdStr>
          {{ formData.data.productIdStr }}
        </template>
        <template v-slot:form-chargeTime>
          {{ formData.data.chargeTime }}
        </template>
        <template v-slot:form-amount>
          <span class="amount">{{ amount }}</span> &nbsp;元
        </template>
        <template v-slot:form-restAmount>
          <span class="amount">{{ formData.data.restAmount }}</span
          >&nbsp;元
        </template>
        <template v-slot:form-refundType>
          <div class="flex_wrap">
            <el-select v-model="formData.data.refundType" placeholder="请选择退款类型" @change="refundTypeChange">
              <el-option v-for="item in listTypeInfo.refundTypeList" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
            <div class="amount_wrap">
              <div class="amount_label">
                <span>*</span>
                <span>退款金额</span>
              </div>
              <el-input-number
                v-model="formData.data.refundAmount"
                v-inputLimit="{ limit: 2, type: '+' }"
                :disabled="formData.data.refundType === 'TO_ADVANCE'"
                :precision="2"
                :controls="false"
                @blur="refundAmountBlur"
              ></el-input-number>
            </div>
          </div>
        </template>
        <template v-slot:form-estateTitle>
          <div class="title_wrap">
            <div class="icon_required">
              <span>*</span>
              <span>抵扣收费项</span>
            </div>
            <div class="line"></div>
          </div>
        </template>
        <template v-slot:form-estateDetail>
          <estate-detail :product-arrears="productArrears" @updateEstate="updateEstate"></estate-detail>
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick>确定</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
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
        dialogDetailData: {
          show: false,
          title: '',
          type: '',
          data: [],
        },
        dialogRefundShow: true,
        productArrears: [],
        productArrearsNew: [],
        productArrearsSubmit: [],
        listTypeInfo: {
          refundTypeList: [],
          advanceAccountList: [],
          refundWayList: {},
        },
        selectProducts: [], // 选中的收费项
        collectParams: {}, // 收费弹窗传入的参数
        deductAmount: 0, // 扣款金额
        formData: {
          ref: null,
          data: {
            refundType: 'TO_ADVANCE',
            amount: 0,
            restAmount: 0,
            refundAmount: 0,
            chargeObjectName: '11',
            refundWay: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          openTime: '',
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'slot',
            },
            {
              label: '收费项',
              value: 'productIdStr', // 原参数名productIds
              type: 'slot',
            },
            {
              label: '收费日期',
              value: 'chargeTime',
              type: 'slot',
            },
            {
              label: '实收金额',
              value: 'amount',
              type: 'slot',
            },
            {
              label: '未退金额',
              value: 'restAmount',
              type: 'slot',
            },
            {
              label: '退款方式',
              value: 'refundWay',
              type: 'select',
              list: 'refundWayList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
            {
              label: '退款类型',
              value: 'refundType',
              type: 'slot',
              required: true,
            },
            {
              label: '',
              value: 'estateTitle',
              type: 'slot',
              show: true,
              className: 'no_label',
            },
            {
              label: '',
              value: 'estateDetail',
              type: 'slot',
              show: true,
              className: 'no_label',
            },
            {
              label: '备注',
              value: 'remark',
              type: 'input',
              el: {
                type: 'textarea',
                rows: 3,
                class: 'wid_100',
                'show-word-limit': true,
              },
            },
          ],
        },
      };
    },
    mounted() {
      this.formData.data = { ...this.formData.data, ...this.updateRow, remark: '' };
      this.getList();
    },
    computed: {
      amount() {
        return this.selectProducts
          .reduce((prev, cur) => prev.plus(cur.amount), this.Big(0))
          .toNumber()
          .toFixed(2);
      },
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      async getList() {
        const { productDetails: data, deductAmount } = (await fetch({ serialNo: this.updateRow.no }, 'getOddDetails')) || [];
        this.selectProducts = data;
        this.deductAmount = deductAmount;
        // 收费项
        let productIdStr = '';
        data.forEach((item) => {
          productIdStr += `${item.productName},`;
        });
        this.formData.data.productIdStr = productIdStr ? productIdStr.slice(0, -1) : '';

        this.listTypeInfo.refundTypeList = await useDictionary('RFDTP');
        const { projectId, chargeObjectId, chargeObjectName, chargeObjectType } = { ...this.updateRow };
        const advanceAccountsData = await fetch({ projectId, chargeObjectId, chargeObjectType }, 'advanceAccountList');
        this.listTypeInfo.advanceAccountList = advanceAccountsData?.advanceAccounts.map((item) => ({
          label: item.accountName,
          value: item.accountId,
        }));
        this.productArrears = [
          ...(await fetch({ projectId, chargeObjectId, chargeObjectName, chargeObjectType }, 'getEstateDetail')).productArrears,
        ];
        this.formData.data.refundAmount = 0;
        // 备注信息
        this.openTime = formatTime(new Date(), '{y}-{m}-{d}');
        this.listTypeInfo.refundWayList = await useDictionary('RFDWY');
      },
      async refundTypeChange(val) {
        this.formData.data.refundAmount = 0;
        this.productArrearsSubmit = [];
        const temArr = this.formData.fieldList.filter((item) => item.value.includes('estate'));
        if (val === 'REFUND') {
          this.formData.data.remark = `退款日期：${this.openTime}，零星收款单号：${this.updateRow.no}，退款类型：直接退款，`;
          temArr.forEach((item) => {
            item.show = false;
          });
        }
        if (val === 'TO_ADVANCE') {
          this.formData.data.remark = `退款日期：${this.openTime}，零星收款单号：${this.updateRow.no}，退款类型：转物业费，`;
          temArr.forEach((item) => {
            item.show = true;
          });
        }
      },
      refundAmountBlur() {
        if (this.formData.data.refundAmount) {
          const flag = this.Big(this.formData.data.restAmount).gt(this.formData.data.refundAmount);
          !flag && (this.formData.data.refundAmount = this.Big(this.formData.data.restAmount));
        } else {
          this.formData.data.refundAmount = 0;
        }
      },
      updateEstate(arr) {
        this.productArrearsNew = [...arr];
        const list = this.productArrearsNew.filter((item) => item.isChecked);
        this.formData.data.remark = ` 退款日期：${this.openTime}，零星收款单号：${this.updateRow.no}，退款类型：转物业费，`;
        if (list.length > 0) {
          this.formData.data.refundAmount = list.reduce((prev, cur) => prev.plus(cur.deductAmount ?? 0), this.Big(0)).toNumber();
          if (this.Big(this.formData.data.restAmount).lt(this.formData.data.refundAmount)) {
            return this.$message.warning(
              `各项抵扣收费项总计金额为${this.formData.data.refundAmount.toFixed(2)}超过了未退金额${
                this.formData.data.restAmount
              },请修改输入的抵扣金额`
            );
          }
          let str = '';
          list.forEach((item) => {
            if (item.deductAmount > item.arrearsAmount) {
              str += `（${item.productName}）、`;
            }
          });
          if (str) {
            this.formData.data.remark = `退款日期：${this.openTime}，零星收款单号：${
              this.updateRow.no
            }，退款类型：转物业费，转入${str.slice(0, str.length - 1)}预收，`;
          }
        }
      },
      validProduct() {
        return new Promise((resolve) => {
          // 先校验退款金额必须大于0
          if (this.formData.data.refundType === 'REFUND' && this.formData.data.refundAmount <= 0) {
            return this.$message.warning('输入的退款金额必须要大于零');
          }
          if (this.formData.data.refundType === 'TO_ADVANCE') {
            if (this.productArrearsNew.length <= 0) {
              return this.$message.warning('请先勾选需要抵扣的收费项');
            } else {
              let list = [];
              list = this.productArrearsNew.filter((item) => item.isChecked);
              if (list.length <= 0) {
                return this.$message.warning('请先勾选需要抵扣的收费项');
              } else {
                let flag = false;
                let item = null;
                flag = list.some((tem) => {
                  item = tem;
                  return tem.deductAmount === undefined || tem.deductAmount === 0;
                });
                if (flag) {
                  return this.$message.warning(`请输入收费项:${item.productName} 需要抵扣的金额`);
                }
                if (this.Big(this.formData.data.restAmount).lt(this.formData.data.refundAmount)) {
                  return this.$message.warning(
                    `各项抵扣收费项总计金额为${this.formData.data.refundAmount.toFixed(2)}超过了未退金额${
                      this.formData.data.restAmount
                    },请修改输入的抵扣金额`
                  );
                }
                this.productArrearsSubmit = [...list];
              }
            }
          }
          resolve();
        });
      },
      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            this.formData.ref.validate((valid) => {
              if (valid) {
                this.validProduct()
                  .then(() => {
                    const toFixedNum = (val) => {
                      return this.Big(val).toFixed(2);
                    };
                    let text = '';
                    if (this.formData.data.refundType === 'REFUND') {
                      text = `本次直接退款金额为：<span>${toFixedNum(this.formData.data.refundAmount)}</span>元，请确认!`;
                    } else {
                      text = `<div class="content_top">
                          <i class="el-icon-warning"></i>
                        本次退款,各项抵扣收费项总计金额为：<span>${toFixedNum(
                          this.formData.data.refundAmount
                        )}元</span>，请确认!</div>
                        <ul class="detali_desc">`;
                      this.productArrearsSubmit.forEach((item) => {
                        text += `<li>
                            <div class="item_name" title="${item.productName.length > 7 ? item.productName : ''}">
                              <div class="item_productName">${item.productName}</div>
                              <div class="item_flag">：</div>
                             </div>
                            <div>
                              欠费金额：<span>${toFixedNum(item.arrearsAmount)}</span>元，抵扣金额：<span>${toFixedNum(
                          item.deductAmount
                        )}</span>元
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
                        const { refundAmount, refundType, remark, refundWay } = this.formData.data;
                        const details = [];
                        let restAmount = refundAmount;
                        for (const el of this.selectProducts) {
                          if (restAmount <= 0) {
                            break;
                          }
                          details.push({
                            price: el.price,
                            productId: el.productId,
                            productName: el.productName,
                            quantity: el.quantity,
                            remark: el.remark ?? '',
                            refundAmount: restAmount - el.refundAvailableAmount >= 0 ? el.refundAvailableAmount : restAmount,
                          });
                          restAmount = this.Big(restAmount).minus(el.refundAvailableAmount);
                        }
                        const params = {
                          chargeSerialNo: this.updateRow.no,
                          projectId: this.updateRow.projectId,
                          details,
                          deductProductDetails: this.productArrearsSubmit.map((tem) => {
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
                        await this.handleUpdate({
                          params,
                          text: '退款成功',
                        });
                        this.$emit('input', false);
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
  .normal-dialog {
    .refund-dialog-header {
      margin-bottom: 10px;
      color: #1b355a;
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
