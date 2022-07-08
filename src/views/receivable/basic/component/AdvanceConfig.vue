<template>
  <el-dialog
    @close="handleCancel"
    title="收预收款"
    lock-scroll
    class="normal-dialog advanceConfig"
    :visible.sync="dialogVisible"
    width="570px"
    top="20px"
    height="300px"
  >
    <div class="mb-15 mt-20 project">{{ form.projectName }}-{{ form.chargeObjectName }}</div>
    <el-form :model="ruleForm" label-width="70px" v-loading="isLoading">
      <el-checkbox-group v-model="checkboxActive" @change="countTotalAmount" v-if="data && data.length">
        <el-collapse v-model="collapseActive" class="collapse">
          <el-collapse-item :name="index" v-for="(i, index) of data" :key="index">
            <template slot="title">
              <div class="collapse-header">
                <el-checkbox :label="i.accountId">{{ i.accountName }}</el-checkbox>
                <div>
                  <span>小计：</span>
                  <span class="primary-color mr-5">{{ i.amount }}</span>
                  <span>元</span>
                </div>
              </div>
            </template>
            <div class="collapse-content">
              <div class="mb-20" v-if="!i.isGeneral && i.arrears">
                <span class="mr-20 collapse-content-label">欠款</span>
                <span class="waring-color">{{ i.arrears }} 元</span>
              </div>
              <el-form-item v-if="i.isGeneral || i.isEnergy" label="预缴金额" class="advanceConfig-input pr-10">
                <el-input-number
                  v-model="i.generalAmount"
                  :controls="false"
                  placeholder="请输入预缴金额"
                  @change="(val) => handleInputGeneralChange(val, i)"
                  @focus="setCheckbox(i)"
                  :min="0"
                />
              </el-form-item>
              <div v-else>
                <div class="mb-20">
                  <span class="mr-20 collapse-content-label">单价</span>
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
                        handleInputGeneralChange(val, i);
                        i.month = 0;
                        i.monthNum = undefined;
                      }
                    "
                    @focus="setCheckbox(i)"
                    :min="0"
                  />
                </el-form-item>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-checkbox-group>
      <div class="advanceConfig-des">
        <el-form-item label="备注">
          <el-input type="textarea" v-model="remark" placeholder="请输入备注" maxlength="100" show-word-limit />
        </el-form-item>
      </div>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <div class="flex-between">
        <div class="amount">
          缴费总额：
          <span>{{ amount }}</span>
          元
        </div>
        <el-button type="primary" @click="handleClick()" :disabled="amount == 0">支付</el-button>
      </div>
    </span>

    <dialog-pay-confirm
      :qrLoading="qrLoading"
      v-model="dialogPayShow"
      v-if="dialogPayShow"
      :payForm.sync="form"
      @pay="handleCashPay"
      @createQr="createQr"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { Loading } from 'element-ui';
  import { useProject } from '@/hooks/event/useProject';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import { fetch } from '../service/interactors.js';
  import pApi from '@/api/pay';
  import { setPay } from '@/api/common';
  import DialogPayConfirm from '@/components/DialogPayConfirm/index.vue';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      DialogPayConfirm,
    },
    data() {
      return {
        monthArr: [3, 6, 12],
        ruleForm: {},
        dialogVisible: true,
        dialogPayShow: false,
        collapseActive: [0],
        checkboxActive: [],
        num: 0,
        data: [],
        chargeDetails: [],
        remark: '',
        form: {
          payChannel: '',
          qrcode: '',
          serialNo: '',
        },
        amount: 0,
        isLoading: false,
        qrLoading: false,
      };
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };

      this.isLoading = true;
      const res = await fetch(
        {
          chargeObjectId: this.form.chargeObjectId,
          chargeObjectName: this.form.chargeObjectName,
          chargeObjectType: this.form.chargeObjectType,
          projectId: this.form.projectId,
        },
        'advanceDetails'
      );
      this.data = res?.advanceAccounts || [];
      this.data = this.data.map((i) => {
        i.amount = 0;
        i.receivableAmount = undefined;
        return i;
      });
      this.$nextTick(() => {
        this.isLoading = false;
      });
      this.collapseActive = this.data.map((_, index) => index);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // 计算总价
      countTotalAmount() {
        this.amount = this.data
          .reduce((pre, cur) => {
            return this.checkboxActive.includes(cur.accountId) ? pre.plus(cur?.amount || 0) : pre;
          }, this.Big(0))
          .toNumber()
          .toFixed(2);
      },
      // 计算小计
      countRowAmount(val, row) {
        row.receivableAmount = this.Big(val || 0)
          .times(row.price)
          .toNumber();
        if (row.receivableAmount === 0) row.receivableAmount = undefined;
        row.amount = this.Big(row.receivableAmount || 0)
          .toNumber()
          .toFixed(2);
      },
      setCheckbox(row) {
        if (!this.checkboxActive.includes(row.accountId)) {
          this.checkboxActive.push(row.accountId);
        }
      },
      // 输入预收款
      handleInputGeneralChange(val, row) {
        row.amount = this.Big(val || 0)
          .toNumber()
          .toFixed(2);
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
      // 处理表单点击事件
      async handleClick() {
        this.chargeDetails = this.data.filter((i) => this.checkboxActive.includes(i.accountId));
        this.chargeDetails.forEach((i) => {
          i.monthNum ? (i.month = i.monthNum) : null;
        });
        // 支付金额
        this.form.amount = this.amount;
        this.dialogPayShow = true;
      },
      // 生成订单
      async createBill(chargeChannel) {
        const requestParam = await pApi.pay(
          {
            chargeDetails: this.chargeDetails,
            chargeObjectId: this.form.chargeObjectId,
            chargeObjectName: this.form.buildFloorRoom,
            chargeObjectType: this.form.chargeObjectType,
            projectId: this.form.projectId,
            remark: this.remark,
            payChannel: this.form.payChannel,
            chargeChannel,
          },
          'basicAdvancePay'
        );
        return requestParam;
      },
      // 现金支付确认
      async handleCashPay() {
        const loading = Loading.service({
          lock: true,
          text: '支付中，请稍等',
          background: 'rgba(0, 0, 0, 0)',
          fullscreen: true,
        });
        try {
          await this.createBill('WEB');
          setTimeout(async () => {
            await this.getTableData();
            loading.close();
            this.$message.success('支付成功');
            this.dialogPayShow = false;
            this.handleCancel();
          }, 1000);
        } catch (error) {
          loading.close();
        }
      },
      // 扫码支付
      async createQr() {
        this.qrLoading = true;
        // 预缴费请求参数
        const requestParam = await this.createBill('WEB_2D_CODE');
        // 支付流水号
        this.form.serialNo = requestParam.accountPayRequestParam.payRequestParam.serialNo;
        // 支付二维码
        this.form.qrcode = `${ownerMobileUrl()}#/paying?paySerialNo=${this.form.serialNo}&projectId=${this.form.projectId}`;
        // 存储支付参数-移动端使用
        await setPay({
          paySerialNo: this.form.serialNo, // 支付流水号
          // 用于显示在支付页
          payingContext: {
            curProjectInfo: {
              projectName: this.form.projectName, // 项目名称
              chargeObjectName: this.form.chargeObjectName, // 楼栋房屋
              customerName: this.form.customerName, // 客户名称
            },
            requestParam,
            chargeType: '预缴费',
          },
        });
        this.qrLoading = false;
      },
      handleCancel() {
        this.$emit('input', false);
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
      }
      &-content {
        padding: 15px;
        font-size: 14px;
        color: #1b355a;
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
      color: #1b355a;
      font-weight: bolder;
    }

    ::v-deep .el-radio {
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
