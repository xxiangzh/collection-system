<template>
  <div>
    <el-tabs v-model="activeTab" class="tabs-line mb-20">
      <el-tab-pane label="收款" name="pay"></el-tab-pane>
      <el-tab-pane label="退款" name="refund"></el-tab-pane>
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
  import { mapActions } from 'vuex';
  import {
    SEARCH_FIELD_LIST_PAYMENT_CLAIM_PAY,
    SEARCH_FIELD_LIST_PAYMENT_CLAIM_REFUND,
    generateTimeEl,
  } from './constant/searchFields';
  import { COLUMNS_PAYMENT_CLAIM_PAY, COLUMNS_PAYMENT_CLAIM_REFUND } from './constant/columns';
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
        listTypeInfo: { payChannelList },
        payTimeEl: generateTimeEl(),
        refundTimeEl: generateTimeEl(9999),
        show: true,
      };
    },
    computed: {
      activeTab: {
        get() {
          return this.active;
        },
        set(val) {
          this.$emit('update:active', val);
        },
      },
      realColumns() {
        return [
          {
            type: this.checkType,
            width: this.checkType === 'radio' ? '50px' : '40px',
          },
          ...this.columns.filter((item) => !this.filterColumns.includes(item.prop)),
        ];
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
      this.init();
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const { tranTime } = this.updateRow;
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
        const params = {
          ...this.searchFormData.data,
          ...this.extraParams,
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
      handleSelectionChange(rows) {
        this.selectedRows = rows;
        this.$emit('selection-change', rows);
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
