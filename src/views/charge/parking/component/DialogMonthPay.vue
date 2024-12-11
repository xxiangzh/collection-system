<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleCancel"
    lock-scroll
    class="normal-dialog page"
    :visible.sync="dialogVisible"
    width="760px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="110px"
      @handleClick="handleClick"
      @handleEvent="handleChange"
      inline
    >
      <!-- <template v-slot:form-des
        ><div class="page-des"
          ><span :style="{ color: '#F56C6C' }">*</span>注：点击提交后，系统会自动为该车牌进行续费充值，实时同步至车场系统。</div
        ></template
      > -->
    </elm-form>
    <dialog-pay-confirm v-model="dialogPayShow" v-if="dialogPayShow" :form.sync="form" @pay="handleCashPay" />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import DialogPayConfirm from '@/components/DialogPayConfirm/index.vue';
  import { FIELD_LIST_MONTH } from '../constant/fields.jsx';
  import mixins from './mixins';

  export default {
    name: 'DialogForm',
    mixins: [mixins],
    components: {
      DialogPayConfirm,
    },
    data() {
      return {
        dialogPayShow: false,
        dialogVisible: true,
        form: {
          chargeObjectType: 'CARCARD',
          businessType: 'CAR_CARD',
          isParking: false,
          remark: '',
        },
      };
    },
    computed: {
      dialogTitle() {
        return '在线月租车续费';
      },
    },
    created() {
      const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
      this.$findItem(FIELD_LIST_MONTH, 'receiptRemark').show = btnArr?.includes('RECEIPT_REMARK_MONTH');
      this.formData.fieldList = FIELD_LIST_MONTH;
      this.initFormValue(this.formData.fieldList);
      this.init('parkProduct');
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleChange(evName) {
        switch (evName) {
          case 'plateNo':
            this.init('monthCarInfo');
            this.init('customerInfo');
            break;
          case 'quantity':
            if (!this.form.cardCost) return this.$message.error('每月金额为空，请重新输入车牌');
            this.countAmount();
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.form.productId = Object.values(this.listTypeInfo.parkProduct).find((i) => i.label === '月租停车费')?.value;
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.dialogPayShow = true;
              }
            });
            break;
          case 'cancel':
            this.handleCancel();
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog::v-deep .el-dialog__body {
    padding: 25px 30px 25px 10px;
  }
  .page {
    &-des {
      margin-left: 22px;
      font-size: 12px;
      line-height: 22px;
    }
  }
  .normal-dialog ::v-deep.el-dialog__body .el-form .dialog-form-save-cancel {
    text-align: center;
    margin-left: -10px !important;
    margin-right: -30px !important;
  }
</style>
