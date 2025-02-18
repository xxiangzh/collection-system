<template>
  <el-dialog
    @close="$emit('input', false)"
    title="收预收款"
    lock-scroll
    class="normal-dialog scroll-dialog advanceConfig"
    :visible.sync="dialogVisible"
    width="570px"
    top="40px"
    height="300px"
  >
    <template slot="title">
      <span class="el-dialog__title">收预收款</span>
      <el-tooltip class="item" effect="light" placement="top">
        <div slot="content" style="max-width: 412px; color: #333; line-height: 20px; font-size: 13px">
          若收费项无欠费并且无预收，且关联信息已失效，则该收费项信息不展示，无法收预收款。
        </div>
        <i class="el-icon-question ml-10" style="color: #999999; font-size: 18px"></i>
      </el-tooltip>
    </template>
    <div class="mb-15 project">{{ form.projectName }}-{{ form.chargeObjectName || form.contractName }}</div>
    <el-form :model="ruleForm" label-width="85px" v-loading="isLoading">
      <el-collapse v-model="collapseActive" class="collapse" v-if="listData && listData.length">
        <el-collapse-item :name="index" v-for="(i, index) of listData" :key="index">
          <template slot="title">
            <div class="collapse-header">
              <el-checkbox-group v-model="checkboxActive" @change="countTotalAmount">
                <el-checkbox :label="i.accountId" :disabled="unselectable(i)">{{ i.accountName }}</el-checkbox>
              </el-checkbox-group>
              <div>
                <span>小计：</span>
                <span class="primary-color mr-5">{{ i.amount }}</span>
                <span>元</span>
              </div>
            </div>
          </template>
          <el-form class="collapse-content" :model="ruleForm" label-width="70px" :disabled="unselectable(i)">
            <div class="mb-20" v-if="!i.isGeneral && i.arrears">
              <span class="mr-20 collapse-content-label">基本费</span>
              <span class="mr-40 waring-color">{{ i.base }} 元</span>
              <el-checkbox
                :disabled="i.isPenalDisabled"
                v-model="i.isPayPenal"
                @change="
                  handleInputGeneralChange(
                    i.isGeneral || i.isEnergy || i.isTotalPrice ? i.generalAmount : i.receivableAmount,
                    i,
                    i.isGeneral || i.isEnergy || i.isTotalPrice ? 'generalAmount' : 'receivableAmount'
                  )
                "
              />
              <span class="mr-20 collapse-content-label">违约金</span>
              <span class="waring-color">{{ i.penal }} 元</span>
            </div>
            <el-form-item v-if="i.isGeneral || i.isEnergy || i.isTotalPrice" label="预缴金额" class="advanceConfig-input pr-10">
              <el-input-number
                v-model="i.generalAmount"
                :controls="false"
                placeholder="请输入预缴金额"
                @change="(val) => handleInputGeneralChange(val, i, 'generalAmount')"
                @focus="setCheckbox(i)"
                :min="0"
              />
            </el-form-item>
            <div v-else>
              <div class="mb-20">
                <span class="mr-20 collapse-content-label">费用</span>
                <span>{{ i.price }} 元/月</span>
              </div>
              <div class="flex-center mb-20">
                <span class="mr-15 collapse-content-label">选择月份</span>
                <div class="flex-center tag-radio">
                  <el-radio
                    v-for="item in monthArr"
                    :key="item"
                    v-model="i.month"
                    :label="item"
                    border
                    size="medium"
                    @change="() => handleRadioChange(i.month, i)"
                  >
                    {{ item }}个月
                  </el-radio>
                  <el-input-number
                    v-model="i.monthNum"
                    :min="0"
                    :controls="false"
                    placeholder="其他月份"
                    class="ml-10"
                    @focus="handleInputFocus(i)"
                    @change="(val) => handleInputChange(val, i)"
                    :precision="0"
                  ></el-input-number>
                </div>
              </div>
              <el-form-item label="本次预收" class="advanceConfig-input pr-10">
                <el-input-number
                  v-model="i.receivableAmount"
                  :controls="false"
                  placeholder="请输入预缴金额"
                  @change="
                    (val) => {
                      handleInputGeneralChange(val, i, 'receivableAmount');
                      i.month = 0;
                      i.monthNum = undefined;
                    }
                  "
                  @focus="setCheckbox(i)"
                  :min="0"
                />
              </el-form-item>
            </div>
          </el-form>
        </el-collapse-item>
      </el-collapse>
      <div class="advanceConfig-des">
        <!-- <el-form-item label="是否年缴费">
          <el-radio-group
            :value="form.isAnnualPayment"
            @input="
              (val) => {
                $set(form, 'isAnnualPayment', val);
                $set(form, 'remark', val ? '年缴费' : '');
              }
            "
          >
            <el-radio class="normal" :label="true">是</el-radio>
            <el-radio class="normal" :label="false">否</el-radio>
          </el-radio-group>
        </el-form-item> -->
        <el-form-item label="备注">
          <el-input
            type="textarea"
            :value="form.remark"
            @input="(val) => $set(form, 'remark', val)"
            :placeholder="this.$receiptDes.summary"
            maxlength="100"
            show-word-limit
          />
        </el-form-item>
      </div>
      <el-form-item label="收据摘要" class="mt-20" v-permission="'RECEIPT_REMARK_ADVANCE'">
        <el-input
          :value="form.receiptRemark"
          @input="(val) => $set(form, 'receiptRemark', val)"
          :placeholder="this.$receiptDes.remark"
          clearable
        />
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <div class="flex-between">
        <div class="amount">
          缴费总额：
          <span>{{ form.amount }}</span>
          元
          <template v-if="form.deductAmount">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;本月违约金减免：
            <span>{{ form.deductAmount }}</span>
            元
          </template>
        </div>
        <el-button type="primary" @click="$emit('pay', checkboxActive)" :disabled="Number(form.amount) === 0">支付</el-button>
      </div>
    </span>
  </el-dialog>
</template>

<script>
  import { formatDecimal } from '@/utils/util';

  export default {
    // 收预收款共用组件
    name: 'AdvancePay',
    props: {
      form: {
        type: Object,
        default: () => {
          return {};
        },
      },
      isLoading: {
        type: Boolean,
        default: false,
      },
      listData: {
        type: Array,
        default: () => [],
      },
      panelConfig: Object,
    },
    watch: {
      listData(val) {
        this.collapseActive = val.map((_, index) => index);
      },
      isLoading() {
        this.checkboxActive = [];
        this.$set(this.form, 'amount', 0);
      },
    },
    data() {
      return {
        monthArr: [3, 6, 12],
        ruleForm: {},
        dialogVisible: true,
        collapseActive: [0],
        checkboxActive: [],
      };
    },
    computed: {
      unselectable() {
        return (i) => {
          const { checkboxActive, listData } = this;
          if (!checkboxActive?.length) return false;
          const item = listData.find((_) => checkboxActive.includes(_.accountId));
          return item?.chargeObjectId !== i.chargeObjectId || item?.chargeObjectType !== i.chargeObjectType;
        };
      },
    },
    methods: {
      // 计算总价
      countTotalAmount() {
        let amount = this.Big(0);
        let deductAmount = this.Big(0);
        const productList = [];
        this.listData.forEach((item) => {
          // 勾选了
          if (this.checkboxActive.includes(item.accountId)) {
            amount = amount.plus(item.amount || 0);
            // 包含基本费并且有当月违约金减免
            if (this.panelConfig?.deductionFlag && this.Big(item.amount).gt(0) && this.Big(item.deductAmount).gt(0)) {
              // 如果勾了违约金总金额要把当月违约金减去
              if (item.isPayPenal) {
                amount = amount.minus(item.deductAmount);
              }
              deductAmount = deductAmount.plus(item.deductAmount);
              productList.push(item.productId);
            }
          }
        });
        this.$set(this.form, 'deductAmount', deductAmount.toNumber());
        this.$set(this.form, 'amount', amount.toNumber().toFixed(2));
        this.$set(this.form, 'productList', productList);
      },
      // 计算小计
      countRowAmount(val, row) {
        row.receivableAmount = this.Big(val || 0)
          .times(row.price)
          .toNumber();
        if (row.receivableAmount === 0) row.receivableAmount = undefined;
        row.amount = formatDecimal(
          this.Big(row.receivableAmount || 0)
            .add(row.base)
            .add(row.isPayPenal ? row.penal : 0)
            .toNumber(),
          10
        );
      },
      setCheckbox(row) {
        if (!this.checkboxActive.includes(row.accountId)) {
          this.checkboxActive.push(row.accountId);
        }
      },
      // 输入预收款
      handleInputGeneralChange(val, row, key) {
        row[key] = formatDecimal(this.Big(val || 0).toNumber(), 10);
        row.amount = formatDecimal(
          this.Big(val || 0)
            .add(row.base)
            .add(row.isPayPenal ? row.penal : 0)
            .toNumber(),
          10
        );
        this.countTotalAmount();
      },
      // 月份Input
      handleInputFocus(row) {
        this.setCheckbox(row);
        row.month = 0;
      },
      // 输入其他月份数
      handleInputChange(val, row) {
        this.countRowAmount(val, row);
        this.countTotalAmount();
      },
      // 月份单选
      handleRadioChange(val, row) {
        this.setCheckbox(row);
        this.countRowAmount(val, row);
        this.countTotalAmount();
        if (val) row.monthNum = undefined;
      },
    },
  };
</script>
<style lang="scss" scoped>
  .advanceConfig {
    &-des {
      padding: 15px 25px 0 15px;
      margin-top: 15px;
      border: 1px solid #dddddd;
    }
    ::v-deep .el-dialog__body {
      position: relative;
    }
    ::v-deep .el-textarea {
      .el-textarea__inner {
        min-height: 82px !important;
      }
    }
    ::v-deep .collapse {
      border: 1px solid #dddddd;
      &-header {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .el-checkbox {
          // max-width: 70%;
          display: flex;
          align-items: center;
          &__label {
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
      }
      &-content {
        padding: 15px;
        font-size: 14px;
        color: $--color-text-primary;
      }
      &-content-label {
        width: 56px;
        text-align: right;
        display: inline-block;
      }

      .el-collapse-item__header {
        background: #f3f6fb;
        height: 40px;
        line-height: 40px;
        padding: 0 15px;
        border-bottom: 1px solid #dddddd;
      }
      .el-collapse-item__content {
        padding-bottom: 5px;
      }
      .el-collapse-item__arrow {
        display: none;
      }
    }

    .el-checkbox__label {
      color: $--color-text-primary;
      font-weight: bolder;
    }

    ::v-deep .el-radio:not(.normal) {
      margin-right: 5px;
      .el-radio__input {
        display: none;
      }
      .el-radio__label {
        padding-left: 0px;
      }
      &.el-radio--medium.is-bordered {
        padding: 8px 20px;
        height: auto;
      }
    }
    .tag-radio {
      .el-input-number--small {
        width: 90px;
      }
    }
    &-input {
      .el-input-number--small {
        width: 100%;
      }
      &.el-form-item--small.el-form-item {
        margin-bottom: 0px;
      }
    }
  }
</style>
