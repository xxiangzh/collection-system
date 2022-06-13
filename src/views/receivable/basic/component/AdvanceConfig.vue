<template>
  <el-dialog
    @close="handleCancel"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog advanceConfig"
    :visible.sync="dialogVisible"
    width="570px"
    top="20px"
    height="300px"
  >
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      收款金额不能低于欠款金额
    </div> -->
    <div class="mb-15 mt-20 project">{{ form.projectName }}-{{ form.chargeObjectName }}</div>
    <div>
      <el-form :model="ruleForm" label-width="70px" v-loading="isLoading">
        <el-checkbox-group v-model="checkboxActive" @change="countTotalAmount" v-if="data && data.length">
          <el-collapse v-model="collapseActive" class="collapse">
            <el-collapse-item :name="index" v-for="(i, index) of data" :key="index">
              <template slot="title">
                <div class="collapse-header">
                  <el-checkbox :label="i.accountId">{{ i.accountName }}</el-checkbox>
                  <div
                    >小计：<span class="primary-color mr-5">{{ i.amount }}</span
                    >元</div
                  >
                </div>
              </template>
              <div class="collapse-content">
                <div v-if="i.isGeneral || i.isEnergy">
                  <div class="mb-20" v-if="!i.isGeneral && i.arrears"
                    ><span class="mr-20 collapse-content-label">欠款</span>
                    <span class="waring-color">{{ i.arrears }} 元</span></div
                  >
                  <el-form-item label="预缴金额" class="advanceConfig-input pr-10">
                    <el-input-number
                      v-model="i.generalAmount"
                      :controls="false"
                      placeholder="请输入预缴金额"
                      @change="(val) => handleInputGeneralChange(val, i)"
                      @focus="setCheckbox(i)"
                      :min="0"
                    ></el-input-number>
                  </el-form-item>
                </div>

                <div v-else>
                  <div class="mb-20" v-if="i.arrears"
                    ><span class="mr-20 collapse-content-label">欠款</span>
                    <span class="waring-color">{{ i.arrears }} 元</span></div
                  >
                  <div class="mb-20"><span class="mr-20 collapse-content-label">单价</span> {{ i.price }} 元/月</div>
                  <div class="flex-center mb-20">
                    <span class="mr-15 collapse-content-label">选择月份</span>
                    <div class="flex-center tag-radio">
                      <el-radio v-model="i.month" :label="3" border size="medium" @change="() => handleRadioChange(i.month, i)"
                        >3个月</el-radio
                      >
                      <el-radio v-model="i.month" :label="6" border size="medium" @change="() => handleRadioChange(i.month, i)"
                        >6个月</el-radio
                      >
                      <el-radio v-model="i.month" :label="12" border size="medium" @change="() => handleRadioChange(i.month, i)"
                        >12个月</el-radio
                      >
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
                  <div>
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
              </div>
            </el-collapse-item>
          </el-collapse>
        </el-checkbox-group>
        <div class="advanceConfig-des">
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
          >元</div
        >
        <div>
          <el-button type="primary" @click="handleClick()" :disabled="amount == 0">支付</el-button>
        </div>
      </div>
    </span>
    <pay v-if="dialogPayShow" v-model="dialogPayShow" :update-row="uData" @pay="handleCashPay"></pay>
  </el-dialog>
</template>

<script lang="jsx">
  import Big from 'big.js';
  import { mapActions, mapState } from 'vuex';
  import { Loading } from 'element-ui';
  import { useProject } from '@/hooks/event/useProject';
  import Pay from './Pay.vue';
  import { fetch } from '../service/interactors.js';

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
      ...mapState('user', ['userData']),
      dialogTitle() {
        return '收预收款';
      },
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
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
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
        if (row.receivableAmount === 0) row.receivableAmount = undefined;
        console.log(val, row.price, row.receivableAmount);
        // 小计
        row.amount = Big(row.receivableAmount || 0)
          // .add(row.arrears || 0)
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
          // .add(row.arrears || 0)
          .toNumber()
          .toFixed(2);
        this.countTotalAmount();
      },
      // 月份Input
      handleInputFocus(row) {
        this.setCheckbox(row);
        row.month = 0;
      },
      handleInputChange(val, row) {
        this.countRowAmount(val, row);
        this.countTotalAmount();
      },
      // 月份单选
      handleRadioChange(val, row) {
        console.log(val, row);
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
        this.form.chargeDetails = this.chargeDetails;
        this.form.remark = this.remark;
        this.uData = { ...this.form };
        this.dialogPayShow = true;
      },
      // 现金支付确认
      async handleCashPay(data) {
        const loading = Loading.service({
          lock: true,
          text: '支付中，请稍等',
          background: 'rgba(0, 0, 0, 0.7)',
          fullscreen: true,
        });
        try {
          await fetch(
            {
              chargeDetails: this.chargeDetails,
              chargeObjectId: this.form.chargeObjectId,
              chargeObjectName: this.form.buildFloorRoom,
              chargeObjectType: this.form.chargeObjectType,
              projectId: this.form.projectId,
              remark: this.remark,
              payChannel: data.payChannel,
              payeeUser: this.userData?.userName,
              chargeEmployeeId: this.userData?.employeeId,
              chargeChannel: 'WEB',
            },
            'advancePay'
          );
          setTimeout(async () => {
            await this.getTableData();
            loading.close();
            this.$message.success('支付成功');
            this.dialogPayShow = false;
            this.handleCancel();
          }, 2000);
        } catch (error) {
          loading.close();
        }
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
