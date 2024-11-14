<template>
  <div class="table">
    <div class="sub-descript">
      <el-tooltip class="item" effect="light" placement="top">
        <div slot="content" style="max-width: 270px; color: #666; line-height: 18px">
          <div style="color: #333; font-weight: 600">说明：</div>
          <div>1、已缴费项目数：当前筛选条件下已缴费项目数；</div>
          <div>2、支付总金额/欠款支付总金额：当前筛选条件汇总的金额；</div>
          <div>3、活动参与人数/缴清欠款人数：当前筛选条件下的缴费记录，按房间+客户ID去重后进行统计</div>
        </div>
        <svg-icon name="warning"></svg-icon>
      </el-tooltip>
      已缴费项目数: <span> {{ statistData.projectCount }}</span
      >个， 支付总金额: <span> {{ statistData.totalAmount }}</span
      >元，活动参与人数: <span> {{ statistData.chargeObjectCount }}</span
      >人，欠费支付金额: <span> {{ statistData.billTotalAmount }}</span
      >元，缴清欠款人数: <span> {{ statistData.billClearCount }}</span
      >人
    </div>
    <elm-vxe-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      row-key="id"
      :max-height="tableHeight"
      @pageChange="getTableData"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        isLoading: (state) => state.common.isLoading,
        keywords: (state) => state.common.keywords,
        tableData: (state) => state.table.tableData,
        statistData: (state) => state.statistics.statistData,
      }),
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
      tableHeight() {
        return this.$store.state.table.isExpand ? '537px' : '585px';
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 120,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                change: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'change', row)}
                    disabled={row.pickStateText === '已领取'}
                  >
                    领取状态变更
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
    },
  };
</script>
