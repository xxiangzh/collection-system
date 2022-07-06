<template>
  <dialog-pay-confirm
    :qrLoading="qrLoading"
    :payForm.sync="form"
    @input="(val) => $emit('input', val)"
    @pay="$emit('pay', form)"
  />
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import { fetch } from '../service/interactors.js';
  import { setPay } from '@/api/common';
  import { ownerMobileUrl } from '@/configs/baseUrl';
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
        qrLoading: false,
        form: {
          payChannel: '',
          qrcode: '',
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
    created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
  };
</script>
