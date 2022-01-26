<template>
  <el-dialog
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog advancePay"
    :visible.sync="dialogData.show"
    width="570px"
    top="30px"
  >
    <div class="sub-descript">
      <svg-icon name="warning" />
      收款金额不能低于欠款金额
    </div>
    <div style="margin-top: 15px">
      <el-form label-width="70px" v-loading="isLoading">
        <el-checkbox-group v-model="checkboxActive" @change="countTotalAmount" v-if="data && data.length">
          <el-collapse v-model="collapseActive" class="collapse">
            <el-collapse-item :name="index" v-for="(i, index) of data" :key="index">
              <template slot="title">
                <div class="collapse-header">
                  <el-checkbox :label="i.accountId">{{ i.accountName }}</el-checkbox>
                  <div>
                    小计：<span class="primary-color mr-5">{{ i.amount }}</span
                    >元
                  </div>
                </div>
              </template>
              <div class="collapse-content">
                <div>
                  <div class="mb-20" v-if="i.arrears">
                    <span class="mr-20 collapse-content-label">欠款</span>
                    <span class="waring-color">{{ i.arrears }} 元</span>
                  </div>
                  <el-form-item label="预缴金额" class="advancePay-input pr-10">
                    <el-input-number
                      v-model="i.generalAmount"
                      :controls="false"
                      placeholder="请输入预缴金额"
                      @change="(val) => handleInputGeneralChange(val, i)"
                      @focus="setCheckbox(i)"
                      :min="1"
                    />
                  </el-form-item>
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
        </el-checkbox-group>
        <div class="advancePay-des">
          <el-form-item label="备注">
            <el-input type="textarea" v-model="remark" placeholder="请输入备注" maxlength="100" show-word-limit></el-input>
          </el-form-item>
        </div>
      </el-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <div class="flex-between">
        <div class="amount">
          缴费总额：<span>{{ amount }}</span
          >元
        </div>
        <div>
          <el-button type="primary" @click="handlePay('scan')" :disabled="amount == 0">扫码支付</el-button>
          <el-button @click="handlePay('cash')" :disabled="amount == 0">现金支付</el-button>
        </div>
      </div>
    </span>
    <pay v-if="dialogPayShow" v-model="dialogPayShow" :update-row="uData" @pay="handleCashPay"></pay>
  </el-dialog>
</template>

<script lang="jsx">
  import Big from 'big.js';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import { setPay } from '@/api/common';
  import Pay from './Pay.vue';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    components: {
      Pay,
    },
    data() {
      return {
        dialogPayShow: false,
        collapseActive: [0],
        checkboxActive: [],
        data: [],
        chargeDetails: [],
        remark: '',
        uData: {},
        amount: 0,
        isLoading: false,
      };
    },
    watch: {
      'dialogData.show': {
        async handler(val) {
          if (val) {
            this.getList();
          } else {
            // 关闭时初始化
            this.data = [];
            this.collapseActive = [0];
            this.remark = '';
            this.amount = 0;
          }
        },
      },
    },
    methods: {
      async getList() {
        this.isLoading = true;
        const { data } = await Api.baseApi(this.dialogData.data, 'advanceContractDetails');
        this.data = data?.advanceAccounts || [];
        this.data = this.data.map((i) => {
          i.amount = i.arrears ? i.arrears : 0;
          i.receivableAmount = 0;
          return i;
        });
        this.$nextTick(() => {
          this.isLoading = false;
        });
        this.collapseActive = this.data.map((_, index) => index);
      },
      countTotalAmount() {
        this.amount = this.data
          .reduce((pre, cur) => {
            return this.checkboxActive.includes(cur.accountId) ? pre.plus(cur?.amount || 0) : pre;
          }, Big(0))
          .toNumber();
        this.amount = this.amount.toFixed(2);
      },
      countRowAmount(val, row) {
        // 预收金额
        row.receivableAmount = Big(val || 0)
          .times(row.price)
          .toNumber();
        // 小计
        row.amount = Big(row.receivableAmount || 0)
          .add(row.arrears || 0)
          .toNumber()
          .toFixed(2);
      },
      setCheckbox(row) {
        if (!this.checkboxActive.includes(row.accountId)) {
          this.checkboxActive.push(row.accountId);
        }
      },
      handleInputGeneralChange(val, row) {
        row.amount = Big(val || 0)
          .add(row.arrears || 0)
          .toNumber()
          .toFixed(2);
        this.countTotalAmount();
      },
      // 生成账单
      async createBill(evName) {
        try {
          const { contractNo, projectId } = this.dialogData.data;
          const { data } = await Api.baseApi(
            {
              amount: this.amount,
              contractNo,
              projectId,
              isCashPay: Boolean(evName === 'cash'),
              remark: this.remark,
            },
            'advanceCharge'
          );
          return evName === 'cash' ? 'success' : evName === 'scan' ? data : 'fail';
        } catch (error) {
          console.log(error);
          return 'fail';
        }
      },

      // 支付
      async handlePay(evName) {
        const payForm = {
          amount: this.amount,
        };
        // 扫码支付
        if (evName === 'scan') {
          const payData = await this.createBill('scan');
          const { projectName, chargeObjectName, customerName } = this.dialogData.data;
          // 支付流水号
          payForm.serialNo = payData.accountPayRequestParam?.payRequestParam?.serialNo;
          // 支付二维码
          payForm.qrcode = `${ownerMobileUrl()}#/billDetail?paySerialNo=${payForm.serialNo}&projectId=${
            this.dialogData.data.projectId
          }`;
          // 存储支付参数-移动端使用
          await setPay({
            paySerialNo: payForm.serialNo, // 支付流水号
            payingContext: {
              curProjectInfo: {
                projectName,
                chargeObjectName,
                customerName,
              },
              requestParam: {
                accountPayRequestParam: payData.accountPayRequestParam, // 支付参数，由后台返回
              },
              chargeType: '预缴费', // 页面title
            },
          });
        }
        this.uData = { ...payForm, ...this.dialogData.data, isCashPay: Boolean(evName === 'cash') };
        this.dialogPayShow = true;
      },
      // 现金支付
      async handleCashPay() {
        const status = await this.createBill('cash');
        if (status === 'success') {
          this.$message.success('支付成功');
          this.dialogPayShow = false;
        }
      },
    },
  };
</script>
<style lang="scss">
  .advancePay {
    &-des {
      padding: 15px 25px 0 15px;
      margin-top: 15px;
      border: 1px solid #dddddd;
    }
    .el-dialog__body {
      position: relative;
    }
    .sub-descript {
      position: absolute;
      top: 0px;
      left: 0px;
      margin: 0px;
      width: 100%;
    }
    .el-textarea {
      .el-textarea__inner {
        min-height: 82px !important;
      }
    }
    .collapse {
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

    .el-radio {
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
