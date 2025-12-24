<template>
  <div>
    <el-dialog
      :title="dialogTitle"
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
        :update-row="{ notClaimAmount: updateRow.notAllocAmount }"
        :extra-params="extraParams"
        :tab-list="['bxfk']"
        @selection-change="handleSelectionChange"
        :bxfkSelectable="bxfkSelectable"
        :filterFields="filterFields"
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
  import api from '../service/api';
  // import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'DialogBxfkAllocAndClaim',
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
          fieldList: [
            {
              label: '可认领金额',
              value: 'reTranAmount',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '本次认领金额',
              value: 'claimAmount',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '认领人',
              value: 'claimBy',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '付款方账号',
              value: 'accountNo',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '付款方户名',
              value: 'accountName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '附言',
              value: 'lvmsg',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              type: 'slot',
              value: 'line',
              className: 'one-line',
            },
            {
              label: '备注',
              value: 'remark',
              type: 'input',
              className: 'wid_100',
              el: {
                clearable: true,
                type: 'textarea',
                style: {
                  width: '560px',
                  maxWidth: 'calc(90vw - 200px)',
                },
              },
            },
          ],
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: {},
        calcLoading: false,
        activeTab: 'bxfk',
        extraParams: {},
      };
    },
    created() {
      const { userName } = this.$store.state.user.userData;
      const { id, bankTranNo, accountName, accountNo, claimAllocId, lvmsg, oppAccountNo, fundTranType } = this.updateRow;
      this.form = {
        bankTranNo,
        claimAmount: 0,
        claimBy: userName,
        fundId: id,
        accountName,
        accountNo,
        reTranAmount: this.updateRow.notAllocAmount,
        remark: '',
        claimAllocId,
        lvmsg,
        fundTranType,
      };
      // const { projectId } = useProject();
      // if (projectId) {
      // this.extraParams.accounting_dept_id = projectId;
      this.extraParams.payment_account = accountNo;
      this.extraParams.payee_account = oppAccountNo;
      // }
      if (this.updateRow.fundTranType === 'IN') {
        this.extraParams.claim_flag = undefined;
        this.extraParams.payment_status = 5;
      }
    },
    computed: {
      dialogTitle() {
        return this.updateRow.fundTranType === 'OUT' ? '付款认领' : '退汇认领';
      },
      bxfkSelectable() {
        return (row) => (row.payment_status === '付款成功' || row.payment_status === '关闭') && row.is_hang === 1;
      },
      filterFields() {
        return this.updateRow.fundTranType === 'IN' ? ['payment_status'] : [];
      },
    },
    methods: {
      calcAmount() {
        this.calcLoading = true;
        try {
          let claimAmount = this.Big(0);
          this.selectedRows.forEach((i) => {
            claimAmount = claimAmount.plus(i.claimFee);
          });
          this.form.claimAmount = claimAmount.toNumber();
        } catch (error) {
          console.log(error);
        } finally {
          this.calcLoading = false;
        }
      },
      handleSelectionChange(rows) {
        this.selectedRows = rows;
        this.calcAmount();
      },
      // eslint-disable-next-line no-unused-vars
      async handleEvent(evName, val) {
        switch (evName) {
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
            if (this.Big(this.form.claimAmount || 0).lte(0)) {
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
                    // eslint-disable-next-line camelcase
                    list: this.selectedRows.map(({ payee_name, payment_amount, sn, accounting_org_id, accounting_org_name }) => ({
                      payeeName: payee_name,
                      paymentAmount: payment_amount,
                      sn,
                      accountingOrgId: accounting_org_id,
                      accountingOrgName: accounting_org_name,
                    })),
                  };
                  await api.baseApi(params, 'bxfkAllocAndClaim');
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
