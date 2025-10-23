<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      ref="table"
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
      @selection-change="handleSelect"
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
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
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
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            minWidth: '130px',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                audit: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!(row.approvalResultStatus === 0 || row.approvalResultStatus === 3)}
                    on-click={() => this.$emit('action', 'audit', row)}
                  >
                    审核
                  </el-button>
                ),
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    查看详情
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
      handleSelect(rows) {
        this.$emit('select', rows);
      },
    },
  };
</script>
<style lang="scss"></style>
