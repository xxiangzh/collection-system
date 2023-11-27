<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      border
      :columns="columns"
      :data="showType === 'dialog' ? tTable : tableData"
      :total="showType === 'dialog' ? tTotal : total"
      :listQuery="showType === 'dialog' ? tParams : params"
      @update:listQuery="(val) => (showType === 'dialog' ? (tParams = val) : (params = val))"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :row-key="rowKey"
      :max-height="tableHeight"
      @pageChange="getTableList"
    />
  </div>
</template>

<script lang="jsx">
  import columnsObj from '../constant/columns';
  import tableSelectMixins from '@/mixins/tableSelectMixins';
  import dialogPageMixins from '@/mixins/dialogPageMixins';

  export default {
    name: 'PageTable',
    mixins: [tableSelectMixins, dialogPageMixins],
    computed: {
      tableHeight() {
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
    },
    data() {
      return {
        columns: columnsObj.COLUMNS,
        rowKey: 'penalCode',
      };
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    watch: {
      selectArr(selection) {
        this.selectChange(selection);
      },
    },
    methods: {
      getTableList() {
        if (this.pageDiy.rowCheckboxDisabled) {
          this.pageChange();
        } else {
          this?.showType === 'dialog' ? this.tPageChange() : this.getTableData();
          this.reset();
        }
      },
      selectChange(selection) {
        const params = {};
        if (this.checkedAll) {
          params.isFullExport = true;
          params.isFullReduction = true;
          params.exportSearchCondition = this.$store.state.common.keywords;
        } else {
          params.isFullExport = false;
          params.isFullReduction = false;
          params.penalIdList = selection.map((item) => item.penalId);
          params.penalCodeList = selection.map((item) => item.penalCode);
        }
        params.isSelected = selection.length > 0 || this.checkedAll;
        this.$emit('action', 'checked', params);
      },
      pageDiySelectAll() {
        this.pageDiy.rowCheckboxDisabled = true;
        this.pageDiy.allCheckboxDisabled = true;
      },
      pageDiyReset() {
        this.pageDiy.rowCheckboxDisabled = false;
        this.pageDiy.allCheckboxDisabled = false;
      },
    },
  };
</script>
