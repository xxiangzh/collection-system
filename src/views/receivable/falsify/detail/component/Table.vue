<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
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
        columns: [
          ...columnsObj.COLUMNS,
          this?.showType === 'dialog'
            ? {}
            : {
                label: '操作',
                minWidth: '100',
                prop: 'name',
                fixed: 'right',
                render: (h, { row }) => {
                  const BTN_ARR = {
                    falsifyReduce: (
                      <el-button
                        type="text"
                        size="medium"
                        disabled={`${row.canReduce}` === '1' || `${row.penalStatus}` === '1'}
                        on-click={() => this.$emit('action', 'reduction', row)}
                      >
                        调整
                      </el-button>
                    ),
                    log: (
                      <el-button type="text" size="medium" on-click={() => this.$emit('action', 'log', row)}>
                        日志
                      </el-button>
                    ),
                  };
                  const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
                  return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
                },
              },
        ],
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
