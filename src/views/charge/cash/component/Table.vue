<template>
  <div>
    <!-- <div class="operate-button">
      <el-button type="primary" @click="$emit('action', 'batchExamine')" v-if="checkStatus === 'NOCONFIRM'">批量确认</el-button>
    </div> -->
    <!-- 511要求暂时隐藏 -->
    <div class="cash-table" v-loading="isLoading">
      <elm-table
        ref="tableRef"
        border
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        max-height="650px"
        :header-cell-class-name="cellClass"
        @pageChange="getTableList"
        @select-all="handleSelectionAll"
        @selection-change="(val) => this.$emit('action', 'checked', val)"
      />
    </div>
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { useSearch } from '@/hooks/event/useSearch';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import columnsObj from '../constant/columns';

  export default {
    name: 'PageTable',
    props: {
      checkStatus: {
        type: String,
      },
    },
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
        keywords: (state) => state.common.keywords,
      }),
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
    },
    watch: {
      checkStatus: {
        handler() {
          useSearch({ ...this.keywords, checkStatus: this.checkStatus });
          this.clearSelection();
        },
      },
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    data() {
      return {
        columns: columnsObj.COLUMNS,
        isSelectAll: false,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      async getTableList() {
        await this.getTableData();
        this.$nextTick(() => {
          if (this.isSelectAll) {
            this.tableData.forEach((row) => {
              this.$refs.tableRef.toggleRowSelection(row, true);
            });
          } else {
            this.$refs.tableRef.clearSelection();
          }
        });
      },

      clearSelection() {
        this.$nextTick(() => {
          this.isSelectAll = false;
          this.$refs.tableRef.clearSelection();
        });
      },
      handleSelectionAll() {
        this.isSelectAll = !this.isSelectAll;
      },

      // 头部全选框禁用
      cellClass(row) {
        if (row.columnIndex === 0 && this.checkStatus !== 'NOCONFIRM') {
          return 'disable-header-selection';
        } else {
          return '';
        }
      },
    },
  };
</script>

<style lang="scss">
  .cash-table {
    .el-table .disable-header-selection .cell .el-checkbox__inner {
      display: none;
      position: relative;
    }
    .el-table .disable-header-selection .cell:before {
      content: '';
      position: absolute;
    }
  }
</style>
