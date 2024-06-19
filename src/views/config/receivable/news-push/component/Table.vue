<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="tableHeight"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import columns from '../constant/columns';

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
        return this.$store.state.table.isExpand ? '625px' : '673px';
      },
    },
    data() {
      return {
        columns: columns.COLUMNS,
      };
    },
    mounted() {
      columns.sendThis(this);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      getTableList() {
        this.getTableData();
      },

      handleEnable(row) {
        const tips = `${row.status}` === '1' ? '确定要禁用吗？' : '确定要启用吗？';
        this.$confirm(tips, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.handleUpdate({
              params: {
                id: row.id,
                status: `${row.status}` === '1' ? 0 : 1,
              },
              typeName: 'config-news-push-disable',
            });
          })
          .catch(() => {});
      },
    },
  };
</script>
