<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="收款"
    lock-scroll
    class="normal-dialog pay"
    :visible.sync="dialogVisible"
    width="514px"
    append-to-body
  >
    <div>
      <div class="mb-20 pay-tip">
        <svg-icon name="warning"></svg-icon>
        <span v-if="form.payChannel === 'PAY_PING_PLUS_PLUS'">请将如下收款码出示给客户，尽快完成支付</span>
        <span v-else>确认已收取以下金额的现金吗？</span>
      </div>
      <ul class="pay-detail">
        <li><span class="mr-20">物业项目</span>{{ form.projectName }}</li>
        <li><span class="mr-20">客户名称</span>{{ form.customerName }}</li>
        <li><span class="mr-20">计费对象</span>{{ form.chargeObjectName }}</li>
        <li
          ><span class="mr-20">收款金额</span><span class="pay-detail-num">{{ form.amount }}</span
          >元</li
        >
        <li v-if="form.payChannel === 'PAY_PING_PLUS_PLUS'"><span class="mr-20">支付单号</span>{{ form.serialNo }}</li>
        <li style="display: flex; align-items: center">
          <span class="mr-20">缴费方式</span>
          <el-select v-model="form.payChannel" placeholder="请选择" style="width: 60%">
            <el-option v-for="item in listTypeInfo.payChannelList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </li>
        <div class="pay-scan-img" v-loading="qrLoading" v-if="form.payChannel === 'PAY_PING_PLUS_PLUS'">
          <vue-qr :text="form.qrcode" :size="180"></vue-qr>
        </div>
      </ul>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-if="form.payChannel !== 'PAY_PING_PLUS_PLUS'" v-preventReClick
        >确定</el-button
      >
      <el-button @click="handleClick('cancel')">返回</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import vueQr from 'vue-qr';
  import { fetch } from '../service/interactors.js';
  import { setPay } from '@/api/common';
  import { ownerMobileUrl } from '@/configs/baseUrl';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      vueQr,
    },
    data() {
      return {
        qrLoading: false,
        dialogVisible: true,
        form: {
          payChannel: '',
          qrcode: '',
        },
        listTypeInfo: {
          payChannelList: [
            { label: '现金', value: 'CASH_MONEY' },
            { label: '转账', value: 'TRANSFER' },
            { label: '二维码', value: 'PAY_PING_PLUS_PLUS' },
            { label: '移动支付', value: 'TIANDING_PAY' },
            { label: '余额支付', value: 'TIANDING_BALANCE' },
            { label: '田丁代付', value: 'TIANDING_PAYEE' },
            { label: 'POS机-微信', value: 'POS_WECHAT' },
            { label: 'POS机-支付宝', value: 'POS_ALIPAY' },
            { label: 'POS机-刷卡', value: 'POS_SCAN' },
          ],
        },
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    watch: {
      'form.payChannel': {
        async handler(payChannel) {
          // 扫码支付
          if (payChannel === 'PAY_PING_PLUS_PLUS') {
            this.qrLoading = true;
            // 预缴费请求参数
            const requestParam = await fetch(
              {
                chargeDetails: this.form.chargeDetails,
                chargeObjectId: this.form.chargeObjectId,
                chargeObjectName: this.form.buildFloorRoom,
                chargeObjectType: this.form.chargeObjectType,
                projectId: this.form.projectId,
                remark: this.form.remark,
                payChannel,
                payeeUser: this.userData?.userName,
                chargeEmployeeId: this.userData?.employeeId,
                chargeChannel: 'WEB_2D_CODE',
              },
              'advancePay'
            );
            // 操作人
            requestParam.accountPayRequestParam.payRequestParam.payeeUser = this.userData.userName;
            requestParam.accountPayRequestParam.payRequestParam.chargeEmployeeId = this.userData.employeeId;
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
                chargeChannel: 'WEB_2D_CODE',
              },
            });
            this.qrLoading = false;
          }
        },
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      this.form.payChannel = this.listTypeInfo.payChannelList[0].value;
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$emit('pay', this.form);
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

<style lang="scss">
  .pay {
    &-scan-img {
      width: 180px;
      height: 180px;
      margin: auto;
    }
    &-detail {
      padding: 30px;
      background: #f3f6fb;
      border-radius: 2px;
      font-size: 14px;
      color: #1b355a;
      li {
        margin-bottom: 30px;
        &:last-child {
          margin-bottom: 0px;
        }
      }
      &-num {
        font-size: 18px;
        color: #f55023;
        font-weight: bolder;
      }
    }
    &-tip {
      color: #1b355a;
      font-size: 15px;
      font-weight: bolder;
    }
  }
</style>
<style lang="scss" scoped>
  .mr-20 {
    min-width: 60px;
    display: inline-block;
  }
</style>
