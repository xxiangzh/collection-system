<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleCancel"
    lock-scroll
    class="normal-dialog"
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
    />
    <dialog-pay-confirm v-model="dialogPayShow" v-if="dialogPayShow" :form.sync="form" @pay="handleCashPay" />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/fields.jsx';
  import DialogPayConfirm from '@/components/DialogPayConfirm/index.vue';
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
          chargeObjectType: 'PARK',
          isParking: true,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '添加收款记录';
      },
    },
    async created() {
      const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
      this.$findItem(FIELD_LIST, 'receiptRemark').show = btnArr?.includes('RECEIPT_REMARK_ADD');
      this.formData.fieldList = FIELD_LIST;
      this.initFormValue(this.formData.fieldList);
      this.init('parkProduct');
      this.init('parkSpace');
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleChange(evName) {
        switch (evName) {
          case 'plateNo':
            this.init('customerInfo');
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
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
<style scoped>
  .normal-dialog::v-deep .el-dialog__body {
    padding: 25px 30px 25px 10px;
  }
  .normal-dialog ::v-deep.el-dialog__body .el-form .dialog-form-save-cancel {
    text-align: center;
    margin-left: -10px !important;
    margin-right: -30px !important;
  }
</style>
