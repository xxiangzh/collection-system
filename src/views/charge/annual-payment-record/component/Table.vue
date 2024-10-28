<template>
  <div class="table">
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
