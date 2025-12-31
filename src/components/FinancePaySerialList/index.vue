<template>
  <div>
    <el-tabs v-if="tabList.length > 1" v-model="activeTab" class="tabs-line mb-20">
      <el-tab-pane v-if="tabList.includes('pay')" label="收款" name="pay"></el-tab-pane>
      <el-tab-pane v-if="tabList.includes('refund')" label="退款" name="refund"></el-tab-pane>
      <el-tab-pane v-if="tabList.includes('bxfk')" label="付款" name="bxfk"></el-tab-pane>
    </el-tabs>
    <elm-form
      :ref-obj.sync="searchFormData.ref"
      :data="searchFormData.data"
      :rules="searchFormData.rules"
      :field-list="realFieldList"
      :btnList="searchFormData.btnList"
      :list-type-info="listTypeInfo"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      label-width="auto"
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
          <el-input
            v-model="searchFormData.data.amountStart"
            v-inputLimit="{ limit: 2, min: 0 }"
            @blur="blur('min', { startField: 'amountStart', endField: 'amountEnd' })"
          />
          <span>-</span>
          <el-input
            v-model="searchFormData.data.amountEnd"
            v-inputLimit="{ limit: 2, min: 0 }"
            @blur="blur('max', { startField: 'amountStart', endField: 'amountEnd' })"
          />
        </div>
      </template>
      <template v-slot:form-payment_time>
        <el-date-picker
          v-model="searchFormData.data.payment_time"
          v-bind="payment_timeEl"
          @change="handleEvent('payment_time', searchFormData.data.payment_time)"
          @blur="payment_timeEl.setDisabledDate()"
        />
      </template>
      <template v-slot:form-payment_amount>
        <div class="input-range">
          <el-input
            v-model="searchFormData.data.payment_amount_min"
            v-inputLimit="{ limit: 2, min: 0 }"
            @blur="blur('min', { startField: 'payment_amount_min', endField: 'payment_amount_max' })"
          />
          <span>-</span>
          <el-input
            v-model="searchFormData.data.payment_amount_max"
            v-inputLimit="{ limit: 2, min: 0 }"
            @blur="blur('max', { startField: 'payment_amount_min', endField: 'payment_amount_max' })"
          />
        </div>
      </template>
    </elm-form>
    <elm-vxe-table
      border
      :columns="realColumns"
      :data="tableData"
      :highlight-current-row="false"
      :showPagination="false"
      :max-height="500"
      show-summary
      :summary-method="getSummaries"
      @selection-change="handleSelectionChange"
      @radio-change="radioChange"
      class="mb-15"
    />
  </div>
</template>

<script>
  import { mapActions, mapState } from 'vuex';
  import {
    SEARCH_FIELD_LIST_PAYMENT_CLAIM_PAY,
    SEARCH_FIELD_LIST_PAYMENT_CLAIM_REFUND,
    SEARCH_FIELD_LIST_PAYMENT_CLAIM_BXFK,
    generateTimeEl,
  } from './constant/searchFields';
  import { COLUMNS_PAYMENT_CLAIM_PAY, COLUMNS_PAYMENT_CLAIM_REFUND, COLUMNS_PAYMENT_CLAIM__BXFK, sendThis } from './constant/columns';
  import api from './service/api';
  import { formatTime } from '@/utils/util.js';
  import { payChannelList } from '@/enums/commonEnum';
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    props: {
      active: {
        type: String,
        default: 'pay',
      },
      updateRow: {
        type: Object,
        default: () => ({}),
      },
      filterColumns: {
        type: Array,
        default: () => [],
      },
      filterFields: {
        type: Array,
        default: () => [],
      },
      checkType: {
        type: String,
        default: 'selection',
      },
      extraParams: {
        type: Object,
        default: () => ({}),
      },
      tabList: {
        type: Array,
        default: () => ['pay', 'refund'],
      },
      bxfkSelectable: {
        type: Function,
        default: (row) =>
          (row.payment_status === '付款成功' || row.payment_status === '关闭') && row.is_hang === 1 && row.claim_flag === 0,
      },
    },
    data() {
      return {
        columns: COLUMNS_PAYMENT_CLAIM_PAY,
        tableData: [],
        selectedRows: [],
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
        listTypeInfo: {
          payChannelList,
          payment_status_list: [
            { label: '待付款', value: 1 },
            { label: '付款中', value: 2 },
            { label: '付款成功', value: 3 },
            { label: '付款失败', value: 4 },
            { label: '关闭', value: 5 },
          ],
        },
        payTimeEl: generateTimeEl(),
        refundTimeEl: generateTimeEl(9999),
        payment_timeEl: generateTimeEl(9999),
        show: true,
      };
    },
    computed: {
      ...mapState('user', ['userData']),
      activeTab: {
        get() {
          return this.active;
        },
        set(val) {
          this.$emit('update:active', val);
        },
      },
      realColumns() {
        const checkColumn = {
          type: this.checkType,
          width: this.checkType === 'radio' ? '50px' : '40px',
        };
        if (this.activeTab === 'bxfk') {
          checkColumn.selectable = this.bxfkSelectable;
        }
        return [checkColumn, ...this.columns.filter((item) => !this.filterColumns.includes(item.prop))];
      },
      realFieldList() {
        return this.searchFormData.fieldList.filter((item) => !this.filterFields.includes(item.value));
      },
    },
    watch: {
      activeTab() {
        this.init();
      },
    },
    created() {
      this.activeTab = this.tabList[0];
      this.init();
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const { tranTime, notClaimAmount } = this.updateRow;
        let payTime;
        let paymenTime;
        let paymentAmount;
        if (tranTime) {
          let date = new Date(tranTime);
          paymenTime = [formatTime(date, '{y}-{m}-{d} 00:00:00'), formatTime(date, '{y}-{m}-{d} 23:59:59')];
          date = new Date(date.setDate(date.getDate() - 1));
          payTime = [formatTime(date, '{y}-{m}-{d} 00:00:00'), formatTime(date, '{y}-{m}-{d} 23:59:59')];
        }
        if (notClaimAmount) {
          paymentAmount = notClaimAmount;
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
        if (this.activeTab === 'bxfk') {
          this.searchFormData.fieldList = SEARCH_FIELD_LIST_PAYMENT_CLAIM_BXFK;
          this.columns = COLUMNS_PAYMENT_CLAIM__BXFK;
          this.searchFormData.data = {
            payment_time: paymenTime,
            payment_amount_min: paymentAmount,
            payment_amount_max: paymentAmount,
          };
          this.handleEvent('payment_time', paymenTime);
        }
        this.listTypeInfo = {
          ...this.listTypeInfo,
        };
        this.$nextTick(() => {
          this.show = true;
          this.activeTab !== 'bxfk' && this.getBuildingsList();
          this.getTableData();
        });
        sendThis(this);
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
        const { buildingIdList } = this.searchFormData.data;
        const projectIdList = this.extraParams?.projectIdList ?? [];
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
        const { payTimeStart, payTimeEnd, refundTimeStart, refundTimeEnd } = this.searchFormData.data;
        if (this.activeTab === 'pay' && (!payTimeStart || !payTimeEnd)) {
          this.$message.warning('收款时间不能为空');
          return;
        }
        if (this.activeTab === 'refund' && (!refundTimeStart || !refundTimeEnd)) {
          this.$message.warning('退款时间不能为空');
          return;
        }
        let params = {
          ...this.searchFormData.data,
        };
        if (this.activeTab === 'refund') {
          const { amountStart, amountEnd } = this.searchFormData.data;
          params.amountStart = amountEnd != null && amountEnd !== '' ? -amountEnd : '';
          params.amountEnd = amountStart != null && amountStart !== '' ? -amountStart : '';
        }
        if (this.activeTab === 'bxfk') {
          params.tenant_id = this.userData.tenantId;
          params.claim_flag = 0;
        }
        if (params.payTimeStart) params.payTimeStart = formatTime(params.payTimeStart, '{y}-{m}-{d} 00:00:00');
        if (params.payTimeEnd) params.payTimeEnd = formatTime(params.payTimeEnd, '{y}-{m}-{d} 23:59:59');
        if (params.refundTimeStart) params.refundTimeStart = formatTime(params.refundTimeStart, '{y}-{m}-{d} 00:00:00');
        if (params.refundTimeEnd) params.refundTimeEnd = formatTime(params.refundTimeEnd, '{y}-{m}-{d} 23:59:59');
        if (params.payment_start_time) params.payment_start_time = formatTime(params.payment_start_time, '{y}-{m}-{d} 00:00:00');
        if (params.payment_end_time) params.payment_end_time = formatTime(params.payment_end_time, '{y}-{m}-{d} 23:59:59');
        params = {
          ...params,
          ...this.extraParams,
        };
        const { data } = await api.baseApi(
          params,
          { pay: 'getPaySerialList', refund: 'getRefundSerialList', bxfk: 'bxfk' }[this.activeTab]
        );
        console.log(data);
        this.tableData = (data ?? []).map((item) => {
          const { amount, fee, claimedAmount } = item;
          let { claimFee } = item;
          if (this.activeTab === 'bxfk') {
            claimFee = item.payment_amount;
          }
          const unclaimedAmount = claimedAmount
            ? this.Big(amount || 0)
                .minus(claimedAmount || 0)
                .toNumber()
            : amount;
          return {
            ...item,
            unclaimedAmount,
            claimAmount: unclaimedAmount,
            claimFee: claimFee
              ? claimFee
              : this.Big(amount || 0)
                  .minus(fee || 0)
                  .toNumber(),
          };
        });
        this.handleSelectionChange([]);
        this.radioChange({ newValue: null });
      },
      handleSelectionChange(rows) {
        if (rows) {
          this.selectedRows = rows;
        }
        this.$emit('selection-change', this.selectedRows);
      },
      radioChange(val) {
        this.$emit('radio-change', val);
      },
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
            sums[index] = '总计';
            return;
          }
          if (['payAmount', 'amount', 'fee', 'claimFee', 'payment_amount', 'claimedAmount', 'unclaimedAmount'].includes(column.property)) {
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
          case 'payment_time':
            this.searchFormData.data.payment_start_time = val ? val[0] : '';
            this.searchFormData.data.payment_end_time = val ? val[1] : '';
            break;
          case 'projectIdList':
            this.getBuildingsList();
            break;
          default:
            break;
        }
      },
      blur(type, { startField, endField }) {
        const { [startField]: amountStart, [endField]: amountEnd } = this.searchFormData.data;
        switch (type) {
          case 'min':
            const max = amountEnd != null ? amountEnd : 99999999999;
            if (this.Big(amountStart || 0).gt(max)) {
              this.searchFormData.data[startField] = max;
            }
            break;
          case 'max':
            const min = amountStart != null ? amountStart : 0;
            if (this.Big(amountEnd || 0).lt(min)) {
              this.searchFormData.data[endField] = min;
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
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep {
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
