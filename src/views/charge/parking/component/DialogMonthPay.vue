<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
    top="30px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="120px"
      @handleClick="handleClick"
      @handleEvent="handleChange"
    />
    <dialog-pay-confirm v-model="dialogPayShow" v-if="dialogPayShow" :payForm.sync="form" @pay="handlePay" />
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
          productId: '',
          chargeChannel: 'WEB',
          qrcode: '',
        },
      };
    },
    computed: {
      dialogTitle() {
        return '在线月租车续费';
      },
    },
    created() {
      this.formData.fieldList = FIELD_LIST_MONTH;
      this.initFormValue(this.formData.fieldList);
      this.init('parkProduct');
    },
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      handleChange(evName) {
        console.log(evName, 'evName');
        switch (evName) {
          case 'plateNo':
            this.init('monthCarInfo');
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
            console.log(this.listTypeInfo.parkProduct);
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.dialogPayShow = true;
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
      async handlePay() {
        await this.handleSave({
          params: {
            ...this.form,
          },
        });
        this.$emit('input', false);
      },
    },
  };
</script>
