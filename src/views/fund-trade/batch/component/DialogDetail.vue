<template>
  <div>
    <el-dialog
      title="批次详情"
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
      <elm-form
        :ref-obj.sync="searchFormData.ref"
        :data="searchFormData.data"
        :rules="searchFormData.rules"
        :field-list="searchFormData.fieldList"
        :btnList="searchFormData.btnList"
        :list-type-info="listTypeInfo"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
        label-width="initial"
        inline
      >
      </elm-form>
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        交易金额: <span>{{ statistData.tranAmount || 0 }}</span> ，手续费: <span>{{ statistData.fee || 0 }}</span> ，实际到账金额:
        <span>{{
          Big(statistData.tranAmount || 0)
            .minus(statistData.fee || 0)
            .toNumber()
        }}</span>
      </div>
      <elm-vxe-table
        border
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        :max-height="500"
        @pageChange="getTableData"
        class="mb-15"
      />
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { SEARCH_FIELD_LIST_DETAIL } from '../constant/searchFields';
  import { COLUMNS_DETAIL } from '../constant/columns';
  import api from '../service/api';

  export default {
    name: 'DialogDetail',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        columns: [...COLUMNS_DETAIL],
        tableData: [],
        selectedRows: [],
        form: {},
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_DETAIL,
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: {},
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 100,
        },
        statistData: {},
      };
    },
    created() {
      this.init();
    },
    computed: {},
    watch: {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.searchFormData.data = {
          reconBatchId: this.updateRow.id,
        };
        await this.getTableData();
      },
      async getTableData() {
        const params = {
          ...this.params,
          ...this.searchFormData.data,
        };
        const [{ data }, { data: statistData }] = await Promise.all([
          api.baseApi(params, 'detailPage'),
          api.baseApi(params, 'detailStatsAmount'),
        ]);
        this.tableData = data?.records ?? [];
        this.total = data?.total ?? 0;
        this.statistData = statistData;
      },
      async handleEvent(evName, val) {
        switch (evName) {
          case 'tranTime':
            this.searchFormData.data.tranTimeStart = val ? val[0] : '';
            this.searchFormData.data.tranTimeEnd = val ? val[1] : '';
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
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped></style>
