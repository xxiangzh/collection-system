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
      <el-tabs v-model="activeTab" class="tabs-line mb-20">
        <el-tab-pane label="收款" name="pay"></el-tab-pane>
        <el-tab-pane label="退款" name="refund"></el-tab-pane>
      </el-tabs>
      <elm-form
        :ref-obj.sync="searchFormData.ref"
        :data="searchFormData.data"
        :rules="searchFormData.rules"
        :field-list="searchFormData.fieldList"
        :btnList="searchFormData.btnList"
        :list-type-info="listTypeInfo"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
        label-width="80px"
        inline
        v-if="show"
      >
        <template v-slot:form-payTime>
          <el-date-picker
            v-model="searchFormData.data.payTime"
            v-bind="payTimeEl"
            @change="handleEvent('payTime', searchFormData.data.payTime)"
            @blur="payTimeEl.setDisabledDate()"
          />
        </template>
        <template v-slot:form-refundTime>
          <el-date-picker
            v-model="searchFormData.data.refundTime"
            v-bind="refundTimeEl"
            @change="handleEvent('refundTime', searchFormData.data.refundTime)"
            @blur="refundTimeEl.setDisabledDate()"
          />
        </template>
        <template v-slot:form-amount>
          <div class="input-range">
            <el-input v-model="searchFormData.data.amountStart" v-inputLimit="{ limit: 2, min: 0 }" @blur="blur('min')" />
            <span>-</span>
            <el-input v-model="searchFormData.data.amountEnd" v-inputLimit="{ limit: 2, min: 0 }" @blur="blur('max')" />
          </div>
        </template>
      </elm-form>
      <elm-vxe-table
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :showPagination="false"
        :max-height="500"
        show-summary
        :summary-method="getSummaries"
        @selection-change="handleSelectionChange"
        class="mb-15"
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
  import { mapActions } from 'vuex';
  import {
    SEARCH_FIELD_LIST_PAYMENT_CLAIM_PAY,
    SEARCH_FIELD_LIST_PAYMENT_CLAIM_REFUND,
    generateTimeEl,
  } from '../constant/searchFields';
  import { FIELD_LIST_PAYMENT_CLAIM } from '../constant/fields';
  import { COLUMNS_PAYMENT_CLAIM_PAY, COLUMNS_PAYMENT_CLAIM_REFUND } from '../constant/columns';
  import api from '../service/api';
  import { formatTime } from '@/utils/util.js';
  import { payChannelList } from '@/enums/commonEnum';
  // import { getProjectAssign } from '../service/interactors';
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';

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
        columns: COLUMNS_PAYMENT_CLAIM_PAY,
        tableData: [],
        selectedRows: [],
        form: {},
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_PAYMENT_CLAIM_PAY,
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_PAYMENT_CLAIM,
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: { payChannelList },
        calcLoading: false,
        payTimeEl: generateTimeEl(),
        refundTimeEl: generateTimeEl(9999),

        activeTab: 'pay',
        show: true,
      };
    },
    created() {
      const { userName } = this.$store.state.user.userData;
      const { id, bankTranNo, smy, oppAccountName, oppAccountNo } = this.updateRow;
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
      };
      const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
      this.$findItem(this.formData.fieldList, 'handlingFee').el.disabled = !btnArr?.includes('PAYMENT_CLAIM_EDIT_FEE');
      this.init();
      this.getSelect();
    },
    computed: {},
    watch: {
      activeTab() {
        this.init();
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const { tranTime } = this.updateRow;
        // const projectList = await getProjectAssign(this.updateRow);
        let payTime;
        if (tranTime) {
          let date = new Date(tranTime);
          date = new Date(date.setDate(date.getDate() - 1));
          payTime = [formatTime(date, '{y}-{m}-{d} 00:00:00'), formatTime(date, '{y}-{m}-{d} 23:59:59')];
        }
        const refundTime = [
          formatTime(new Date().setMonth(new Date().getMonth() - 1), '{y}-{m}-{d} 00:00:00'),
          formatTime(new Date(), '{y}-{m}-{d} 23:59:59'),
        ];
        this.show = false;
        if (this.activeTab === 'pay') {
          this.searchFormData.fieldList = SEARCH_FIELD_LIST_PAYMENT_CLAIM_PAY;
          this.columns = COLUMNS_PAYMENT_CLAIM_PAY;
          this.searchFormData.data = { payTime };
          this.handleEvent('payTime', payTime);
        }
        if (this.activeTab === 'refund') {
          this.searchFormData.fieldList = SEARCH_FIELD_LIST_PAYMENT_CLAIM_REFUND;
          this.columns = COLUMNS_PAYMENT_CLAIM_REFUND;
          this.searchFormData.data = { refundTime };
          this.handleEvent('refundTime', refundTime);
        }
        this.listTypeInfo = {
          ...this.listTypeInfo,
          // projectList,
        };
        this.$nextTick(() => {
          this.show = true;
          this.getBuildingsList();
          this.getTableData();
        });
      },
      async getSelect() {
        const [paywayList, refundWayList] = await Promise.all([
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
          useDictionary('RFDWY'),
        ]);
        this.listTypeInfo = {
          ...this.listTypeInfo,
          paywayList,
          refundWayList,
        };
      },
      async getBuildingsList() {
        const { /* projectIdList, */ buildingIdList } = this.searchFormData.data;
        const projectIdList = [useProject().projectId].filter(Boolean);
        if (buildingIdList?.length) {
          buildingIdList.splice(0, buildingIdList.length);
        }
        const { el } = this.$findItem(this.searchFormData.fieldList, 'buildingIdList');
        if (projectIdList?.length === 1) {
          const [buildingsList] = await Promise.all([
            this.getSelectData({
              apiName: 'buildingsList',
              params: { projectId: projectIdList[0] },
            }),
          ]);
          this.listTypeInfo = {
            ...this.listTypeInfo,
            buildingsList,
          };
          el.disabled = false;
        } else {
          this.listTypeInfo = {
            ...this.listTypeInfo,
            buildingsList: [],
          };
          el.disabled = true;
        }
      },
      async getTableData() {
        const { /* projectIdList, */ payTimeStart, payTimeEnd, refundTimeStart, refundTimeEnd } = this.searchFormData.data;
        const { projectId } = useProject();
        if (this.activeTab === 'pay' && (!payTimeStart || !payTimeEnd)) {
          this.$message.warning('收款时间不能为空');
          return;
        }
        if (this.activeTab === 'refund' && (!refundTimeStart || !refundTimeEnd)) {
          this.$message.warning('退款时间不能为空');
          return;
        }
        const params = {
          ...this.searchFormData.data,
          // projectIdList: projectIdList?.length > 0 ? projectIdList : this.listTypeInfo.projectList?.map((i) => i.value),
          projectIdList: [projectId],
        };
        if (this.activeTab === 'refund') {
          const { amountStart, amountEnd } = this.searchFormData.data;
          params.amountStart = amountEnd != null && amountEnd !== '' ? -amountEnd : '';
          params.amountEnd = amountStart != null && amountStart !== '' ? -amountStart : '';
        }
        if (params.payTimeStart) params.payTimeStart = formatTime(params.payTimeStart, '{y}-{m}-{d} 00:00:00');
        if (params.payTimeEnd) params.payTimeEnd = formatTime(params.payTimeEnd, '{y}-{m}-{d} 23:59:59');
        if (params.refundTimeStart) params.refundTimeStart = formatTime(params.refundTimeStart, '{y}-{m}-{d} 00:00:00');
        if (params.refundTimeEnd) params.refundTimeEnd = formatTime(params.refundTimeEnd, '{y}-{m}-{d} 23:59:59');
        const { data } = await api.baseApi(params, { pay: 'getPaySerialList', refund: 'getRefundSerialList' }[this.activeTab]);
        this.tableData = (data ?? []).map((item) => {
          const { amount, fee, claimFee } = item;
          return {
            ...item,
            claimFee: claimFee
              ? claimFee
              : this.Big(amount || 0)
                  .minus(fee || 0)
                  .toNumber(),
          };
        });
        this.handleSelectionChange([]);
      },
      calcAmount(changeType) {
        this.calcLoading = true;
        try {
          let claimAmount = this.Big(0);
          let fee = this.Big(0);
          this.selectedRows.forEach((i) => {
            claimAmount = claimAmount.plus(i.amount);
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
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
            sums[index] = '总计';
            return;
          }
          if (['payAmount', 'amount', 'fee', 'claimFee'].includes(column.property)) {
            const values = data.map((item) => Number(item[column.property]));
            sums[index] = values
              .reduce((prev, curr) => {
                return prev.plus(curr || 0);
              }, this.Big(0))
              .toNumber();
          }
        });

        return sums;
      },
      async handleEvent(evName, val) {
        switch (evName) {
          case 'payTime':
            this.searchFormData.data.payTimeStart = val ? val[0] : '';
            this.searchFormData.data.payTimeEnd = val ? val[1] : '';
            break;
          case 'refundTime':
            this.searchFormData.data.refundTimeStart = val ? val[0] : '';
            this.searchFormData.data.refundTimeEnd = val ? val[1] : '';
            break;
          case 'projectIdList':
            this.getBuildingsList();
            break;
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
      blur(type) {
        const { amountStart, amountEnd } = this.searchFormData.data;
        switch (type) {
          case 'min':
            const max = amountEnd != null ? amountEnd : 99999999999;
            if (this.Big(amountStart || 0).gt(max)) {
              this.searchFormData.data.amountStart = max;
            }
            break;
          case 'max':
            const min = amountStart != null ? amountStart : 0;
            if (this.Big(amountEnd || 0).lt(min)) {
              this.searchFormData.data.amountEnd = min;
            }
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            await this.getTableData();
            break;
          case 'reset':
            this.init();
            break;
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
                    claimDetailDTOList: this.selectedRows.map(({ id, amount }) => ({ id, amount })),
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
  .input-range {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240px;
    border-radius: 4px;
    border: 1px solid #ddd;
    &::v-deep {
      .el-input {
        display: flex;
      }
      input {
        border: none;
      }
    }
  }
</style>
