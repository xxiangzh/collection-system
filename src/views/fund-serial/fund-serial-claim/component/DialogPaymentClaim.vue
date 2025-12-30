<template>
  <div>
    <el-dialog
      title="缴费认领"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="95%"
      top="40px"
      v-loading="loading"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <FinancePaySerialList
        :active.sync="activeTab"
        :update-row="updateRow"
        :extra-params="extraParams"
        @selection-change="handleSelectionChange"
      />
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="100px"
        inline
        @handleEvent="handleEvent"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="loading">提交</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { FIELD_LIST_PAYMENT_CLAIM } from '../constant/fields';
  import api from '../service/api';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'DialogPaymentClaim',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        selectedRows: [],
        form: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_PAYMENT_CLAIM,
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: {},
        calcLoading: false,
        activeTab: 'pay',
        extraParams: {
          isClaim: false,
          projectIdList: [],
        },
      };
    },
    created() {
      const { userName } = this.$store.state.user.userData;
      const { id, bankTranNo, smy, oppAccountName, oppAccountNo, lvmsg } = this.updateRow;
      this.form = {
        bankTranNo,
        claimAmount: 0,
        claimBy: userName,
        digest: smy,
        fundId: id,
        handlingFee: 0,
        oppAccountName,
        oppAccountNo,
        reclaimAmount: this.updateRow.notClaimAmount,
        remark: '',
        claimAllocId: this.updateRow.claimAllocId,
        lvmsg,
      };
      const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
      this.$findItem(this.formData.fieldList, 'handlingFee').el.disabled = !btnArr?.includes('PAYMENT_CLAIM_EDIT_FEE');
      const { projectId } = this.updateRow;
      if (projectId) {
        this.extraParams.projectIdList = [projectId];
      }
    },
    computed: {},

    methods: {
      calcAmount(changeType) {
        this.calcLoading = true;
        try {
          let claimAmount = this.Big(0);
          let fee = this.Big(0);
          this.selectedRows.forEach((i) => {
            claimAmount = claimAmount.plus(i.claimAmount > i.unclaimedAmount ? i.unclaimedAmount : i.claimAmount);
            fee = fee.plus(i.fee);
          });
          if (changeType === 'fee') {
            fee = this.Big(this.form.handlingFee || 0);
          }
          if (changeType === 'rows') {
            this.form.handlingFee = fee.toNumber();
          }
          this.form.claimAmount = claimAmount.minus(fee).toNumber();
        } catch (error) {
          console.log(error);
        } finally {
          this.calcLoading = false;
        }
      },
      handleSelectionChange(rows) {
        this.selectedRows = rows;
        this.calcAmount('rows');
      },
      async handleEvent(evName, val) {
        switch (evName) {
          case 'handlingFee':
            if (this.activeTab === 'pay' && this.Big(val || 0).lt(0)) {
              this.form.handlingFee = 0;
            }
            if (this.activeTab === 'refund' && this.Big(val || 0).gt(0)) {
              this.form.handlingFee = 0;
            }
            this.calcAmount('fee');
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            if (!this.selectedRows.length) {
              this.$message.warning('请选择数据');
              return;
            }
            if (this.activeTab === 'pay' && this.Big(this.form.claimAmount || 0).lte(0)) {
              this.$message.warning('本次认领金额必须大于0');
              return;
            }
            await Promise.all([this.formData.ref.validate()]);
            this.$confirm('您确定要认领吗', '确认', {
              dangerouslyUseHTMLString: true,
              confirmButtonText: '确定',
              cancelButtonText: '返回',
              customClass: 'danger-msg small-btn',
            })
              .then(async () => {
                this.loading = true;
                try {
                  const params = {
                    ...this.form,
                    handlingFee: this.form.handlingFee || 0,
                    claimDetailDTOList: this.selectedRows.map(({ id, claimAmount }) => ({ id, amount: claimAmount })),
                    reconTranType: { pay: 'IN', refund: 'OUT' }[this.activeTab],
                  };
                  await api.baseApi(params, 'submit');
                  this.$message.success('操作成功');
                  this.loading = false;
                  this.$emit('input', false);
                  this.$emit('refreshTable');
                } catch (error) {
                  this.loading = false;
                }
              })
              .catch(() => {});
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog::v-deep {
    .elm-form {
      .wid_100 {
        width: 100%;
      }
      .el-form-item.one-line {
        width: 100%;
        height: 1px;
        margin-bottom: 0px !important;
      }
    }
  }
</style>
