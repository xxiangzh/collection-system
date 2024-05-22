<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :row-key="rowKey"
      :max-height="tableHeight"
      @pageChange="pageChange"
    />
  </div>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import columnsObj from '../constant/columns';
  import tableSelectMixins from '@/mixins/tableSelectMixins';

  export default {
    name: 'PageTable',
    mixins: [tableSelectMixins],
    computed: {
      ...mapState({
        isLoading: (state) => state.common.isLoading,
      }),
      tableHeight() {
        return this.$store.state.table.isExpand ? '600px' : '648px';
      },
    },
    data() {
      return {
        columns: columnsObj.COLUMNS,
        rowKey: 'id',
      };
    },
    mounted() {
      columnsObj.sendThis(this);
    },
  };
</script>
