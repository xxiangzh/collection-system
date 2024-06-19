<template>
  <div class="detail-table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      模板配置 <span>{{ total || 0 }}</span> 条
    </div> -->
    <elm-vxe-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="633px"
      @pageChange="getTableData"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import columnsObj from '../constant/columns';
  import { handleTemplate } from '../service/interactors';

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
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    data() {
      return {
        columns: columnsObj.COLUMNS,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('deletes', ['deleteData']),
      async handleEnable(row) {
        const params = {
          id: row.id,
          disableCode: row.status === 'enabled' ? 'disabled' : 'enabled',
        };
        await handleTemplate(params);
        this.getTableData();
      },
      async handleUse(id, type) {
        await handleTemplate({
          id,
          type,
        });
      },
    },
  };
</script>
<style lang="scss"></style>
