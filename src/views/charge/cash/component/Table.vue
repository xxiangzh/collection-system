<template>
  <div>
    <div class="operate-button">
      <el-button type="primary" @click="$emit('action', 'batchExamine')" v-if="checkStatus === 'NOAPPROVE'">批量审核</el-button>
    </div>
    <div class="table" v-loading="isLoading">
      <elm-table
        ref="tableRef"
        border
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        max-height="540px"
        @pageChange="getTableList"
        @select-all="handleSelectionAll"
        @selection-change="(val) => this.$emit('action', 'checked', val)"
      />
    </div>
  </div>
</template>

<script lang="jsx">
  import { useSearch } from '@/hooks/event/useSearch';
  import { mapActions, mapState } from 'vuex';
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
        // immediate: true,
      },
    },
    mounted() {
      columnsObj.sendThis(this);
      console.log(this.keywords, 'this.keywords');
      // useSearch({ ...this.keywords, checkStatus: this.checkStatus });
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
    },
  };
</script>
