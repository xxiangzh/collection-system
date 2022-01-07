<template>
  <el-dialog
    @close="handleCancel"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog advanceConfig"
    :visible.sync="dialogVisible"
    width="548px"
    top="20px"
    height="300px"
  >
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      收款金额不能低于欠款金额
    </div>
    <div class="mb-15 mt-20 project">{{ form.projectName }}-{{ form.chargeObjectName }}</div>
    <div>
      <el-form :model="ruleForm" label-width="70px" v-loading="isLoading">
        <el-checkbox-group v-model="checkboxActive" @change="handleCheckboxChange" v-if="data && data.length">
          <el-collapse v-model="collapseActive" class="collapse">
            <el-collapse-item :name="index" v-for="(i, index) of data" :key="index">
              <template slot="title">
                <div class="collapse-header">
                  <el-checkbox :label="i.accountId">{{ i.accountName }}</el-checkbox>
                  <div v-if="!i.isGeneral"
                    >小计：<span class="primary-color mr-5">{{ i.amount }}</span
                    >元</div
                  >
                </div>
              </template>
              <div class="collapse-content">
                <el-form-item label="预缴金额" class="advanceConfig-input pr-10" v-if="i.isGeneral">
                  <el-input-number
                    v-model="i.amount"
                    :controls="false"
                    placeholder="请输入预缴金额"
                    @change="handleGeneralChange"
                    @focus="handleGeneralFocus(i)"
                    :min="1"
                  ></el-input-number>
                </el-form-item>
                <div v-else>
                  <div class="mb-20" v-if="i.arrears"
                    ><span class="mr-20 collapse-content-label">欠款</span>
                    <span class="waring-color">{{ i.arrears }} 元</span></div
                  >
                  <div class="mb-20"><span class="mr-20 collapse-content-label">单价</span> {{ i.price }} 元/月</div>
                  <div class="flex-center mb-20">
                    <span class="mr-15 collapse-content-label">选择月份</span>
                    <div class="flex-center tag-radio">
                      <el-radio v-model="i.month" :label="3" border size="medium" @change="(val) => handleRadioChange(val, i)"
                        >3个月</el-radio
                      >
                      <el-radio v-model="i.month" :label="6" border size="medium" @change="(val) => handleRadioChange(val, i)"
                        >6个月</el-radio
                      >
                      <el-radio v-model="i.month" :label="12" border size="medium" @change="(val) => handleRadioChange(val, i)"
                        >12个月</el-radio
                      >
                      <el-input-number
                        v-model="i.monthNum"
                        :min="1"
                        :controls="false"
                        placeholder="其他月份"
                        class="ml-10"
                        @focus="handleFocus(i)"
                        @change="(val) => handleInputChange(val, i)"
                        :precision="0"
                      ></el-input-number>
                    </div>
                  </div>
                  <div><span class="mr-20 collapse-content-label">本地预收</span> {{ i.receivableAmount }} 元</div>
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
        </el-checkbox-group>
        <div class="advanceConfig-des">
          <el-form-item label="备注">
            <el-input type="textarea" v-model="remark" placeholder="请输入备注"></el-input>
          </el-form-item>
        </div>
      </el-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <div class="flex-between">
        <div class="amount">
          缴费总额：<span>{{ amount }}</span
          >元</div
        >
        <div>
          <el-button type="primary" @click="handleClick('isScan')">扫码支付</el-button>
          <el-button @click="handleClick('isCashPay')">现金支付</el-button>
        </div>
      </div>
    </span>
    <pay v-if="dialogPayShow" v-model="dialogPayShow" :update-row="uData" @pay="handleCashPay"></pay>
  </el-dialog>
</template>

<script lang="jsx">
  import Big from 'big.js';
  import { mapActions, mapState } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import { setPay } from '@/api/common';
  import Pay from './Pay.vue';
  import { advanceDetails, advancePay } from '../service/interactors.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      Pay,
    },
    data() {
      return {
        ruleForm: {},
        dialogVisible: true,
        dialogPayShow: false,
        collapseActive: [0],
        checkboxActive: [],
        num: 0,
        data: [],
        chargeDetails: [],
        remark: '',
        uData: {},
        amount: 0,
        isLoading: false,
      };
    },
    computed: {
      dialogTitle() {
        return '收预收款';
      },
      ...mapState('user', ['userData']),
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };
      this.isLoading = true;
      const res = await advanceDetails({
        chargeObjectId: this.form.chargeObjectId,
        chargeObjectName: this.form.chargeObjectName,
        chargeObjectType: this.form.chargeObjectType,
        projectId: this.form.projectId,
      });
      this.data = res?.advanceAccounts || [];
      this.data = this.data.map((i) => {
        i.amount = i.arrears ? i.arrears : undefined;
        return i;
      });
      this.$nextTick(() => {
        this.isLoading = false;
      });
      this.collapseActive = this.data.map((_, index) => index);
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      // 选择项
      handleCheckboxChange() {
        // 取消父级，子级状态清空
        // this.data.forEach((i) => {
        //   // if (!arr.includes(i.accountId)) {
        //   //   i.monthNum = undefined;
        //   //   i.month = undefined;
        //   //   i.amount = undefined;
        //   // }
        // });
        this.countAmount();
      },
      // 计算总金额
      countAmount() {
        this.amount = this.data
          .reduce((pre, cur) => {
            return this.checkboxActive.includes(cur.accountId) ? pre.plus(cur?.amount || 0) : pre;
          }, Big(0))
          .toNumber();
        this.amount = this.amount.toFixed(2);
      },
      handleFocus(row) {
        // 选中子级，父级也选中
        if (!this.checkboxActive.includes(row.accountId)) {
          this.checkboxActive.push(row.accountId);
        }
        // 与单选联动
        row.month = 0;
        if (!row.monthNum) {
          row.monthNum = 1;
          this.handleInputChange(1, row);
        }
      },
      handleInputChange(val, row) {
        // 计算小计
        row.receivableAmount = Big(val || 0).times(row.price);
        row.amount = Big(row.receivableAmount || 0).add(row.arrears || 0);
        row.amount = row.amount.toFixed(2);
        // 计算总金额
        this.countAmount();
      },
      // 计算收费类别小计
      handleRadioChange(val, row) {
        // 选中子级，父级也选中
        if (val && !this.checkboxActive.includes(row.accountId)) {
          this.checkboxActive.push(row.accountId);
        }
        // 计算小计
        row.receivableAmount = Big(val || 0).times(row.price);
        row.amount = Big(row.receivableAmount || 0).add(row.arrears || 0);
        row.amount = row.amount.toFixed(2);
        // 计算总金额
        this.countAmount();
        // 与input联动
        if (val) {
          row.monthNum = undefined;
        }
      },
      handleGeneralChange() {
        this.countAmount();
      },
      handleGeneralFocus(row) {
        // 选中子级，父级也选中
        if (!this.checkboxActive.includes(row.accountId)) {
          this.checkboxActive.push(row.accountId);
        }
      },
      // 处理表单点击事件
      async handleClick(evName) {
        // 表单校验
        if (!this.checkboxActive.length) {
          return this.$message.error('请选择收费项');
        }
        this.chargeDetails = this.data.filter((i) => this.checkboxActive.includes(i.accountId));
        let flag = false;
        this.chargeDetails.forEach((i) => {
          if (!i.amount) {
            flag = true;
          }
          i.monthNum ? (i.month = i.monthNum) : null;
        });
        if (flag) return this.$message.error('已选择的收费项,请填写完整！');

        // 支付金额
        this.form.amount = this.amount;

        // 扫码支付
        if (evName === 'isScan') {
          // 预缴费请求参数
          const requestParam = await advancePay({
            chargeChannel: 'COMMUNITY_CODE_PLATE',
            chargeDetails: this.chargeDetails,
            chargeObjectId: this.form.chargeObjectId,
            chargeObjectName: this.form.buildFloorRoom,
            chargeObjectType: this.form.chargeObjectType,
            projectId: this.form.projectId,
            remark: this.remark,
            isCashPay: false,
          });
          // 操作人
          requestParam.accountPayRequestParam.payRequestParam.payeeUser = this.userData.nickName;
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
          this.uData = { ...this.form, isCashPay: false };
          this.dialogPayShow = true;
        } else {
          this.uData = { ...this.form, isCashPay: true };
          this.dialogPayShow = true;
        }
      },
      // 现金支付确认
      async handleCashPay() {
        await advancePay({
          chargeChannel: 'COMMUNITY_CODE_PLATE',
          chargeDetails: this.chargeDetails,
          chargeObjectId: this.form.chargeObjectId,
          chargeObjectName: this.form.buildFloorRoom,
          chargeObjectType: this.form.chargeObjectType,
          projectId: this.form.projectId,
          remark: this.remark,
          isCashPay: true,
        });
        this.$message.success('支付成功');
        this.dialogPayShow = false;
      },
      handleCancel() {
        this.$emit('input', false);
      },
    },
  };
</script>
<style lang="scss">
  .advanceConfig {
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
