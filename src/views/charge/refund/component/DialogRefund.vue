<template>
  <el-dialog
    title="退款"
    class="normal-dialog"
    lock-scroll
    :visible.sync="dialogVisible"
    width="500px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="100px"
      inline
    />
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick v-if="!this.isTransferFee">退款</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { FIELD_LIST_REFUND } from '../constant/fields.jsx';
  import Api from '../service/api';

  export default {
    props: {
      dialogData: {
        type: Object,
        default: null,
      },
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          remark: '',
        },
        formData: {
          ref: null,
          fieldList: FIELD_LIST_REFUND,
          rules: [],
        },
        listTypeInfo: { refundWayList: [] },
      };
    },
    computed: {
      isTransferFee() {
        this.$findItem(this.formData.fieldList, 'refundWay').show = !(this.form.refundWay === 'TO_NORMAL');
        this.$findItem(this.formData.fieldList, 'refundWayText').show = !!(this.form.refundWay === 'TO_NORMAL');
        return this.form.refundWay === 'TO_NORMAL';
      },
    },

    async created() {
      this.listTypeInfo.refundWayList = await useDictionary('RFDWY');
      const { data } = await Api.baseApi({ serialNo: this.dialogData.no }, 'getRefundDetails');
      const productNameArr = [];
      const amountArr = [];
      data.forEach((item) => {
        productNameArr.push(item.productName);
        amountArr.push(item.amount);
      });
      this.form = { ...this.dialogData, productNames: productNameArr.join(','), amounts: amountArr.join(',') };
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const params = {
                  refundWay: this.form.refundWay,
                  serialNo: this.form.no,
                };
                await this.handleUpdate({
                  params,
                  text: '退款成功',
                });
                this.$emit('input', false);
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
    },
  };
</script>
