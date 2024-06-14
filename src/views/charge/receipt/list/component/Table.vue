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
      @selection-change="handleSelectionChange"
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
      // const productNamesIndex = COLUMNS.findIndex((item) => item.prop === 'productNames');
      // COLUMNS.splice(productNamesIndex, 1, {
      //   ...COLUMNS[productNamesIndex],
      //   render: (h, { row }) => (
      //     <el-button type="text" size="medium" on-click={() => this.$emit('action', 'productNamesDetail', row)}>
      //       详情
      //     </el-button>
      //   ),
      // });
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 200,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'productNamesDetail', row)}>
                    详情
                  </el-button>
                ),
                preview: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'preview', row)}>
                    预览
                  </el-button>
                ),
                print: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isEnabled}
                    on-click={() => this.$emit('action', 'print', row)}
                  >
                    打印
                  </el-button>
                ),
                invalidReceipt: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isEnabled}
                    on-click={() => this.$emit('action', 'invalidReceipt', row)}
                  >
                    作废收据
                  </el-button>
                ),
                // createReceipt: (
                //   <el-button
                //     type="text"
                //     size="medium"
                //     disabled={row.isEnabled}
                //     on-click={() => this.$emit('action', 'createReceipt', row)}
                //   >
                //     开立收据
                //   </el-button>
                // ),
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
      handleSelectionChange(rows) {
        this.$emit('action', 'checked', {
          selectData: rows,
          isAll: this.tableData.length === rows.length,
          params: this.tableData.length === rows.length ? this.keywords : undefined,
        });
      },
    },
  };
</script>
