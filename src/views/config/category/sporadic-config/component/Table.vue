<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      零星收费类别 <span>{{ total }}</span> 条
    </div> -->
    <elm-vxe-table
      v-if="!isLoading"
      lazy
      border
      ref="table"
      max-height="675px"
      :columns="columns"
      :data="tableData"
      :total="total"
      :highlight-current-row="false"
      :row-key="rowKey"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      :showPagination="false"
      :load="load"
      @expand-change="handleExpandChange"
    />
    <div style="height: 540px" v-if="isLoading"></div>
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { COLUMNS } from '../constant/columns';
  import { getChildTable } from '../service/interactors';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.tableData.length,
        tableData: (state) => state.table.tableData.map((item) => ({ ...item, hasChildren: true })),
        isLoading: (state) => state.common.isLoading,
      }),
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 140,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                update: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', !row.categoryId ? 'edit-category' : 'edit-product', row)}
                  >
                    修改
                  </el-button>
                ),
                createProduct: !row.categoryId ? (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'create-product', row)}>
                    新建收费项
                  </el-button>
                ) : null,
                delete: row.categoryId ? (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'childDelete', row)}>
                    删除
                  </el-button>
                ) : null,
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
      getTableList() {
        this.getTableData();
      },
      toggleRowExpansion(row) {
        for (const i of this.tableData) {
          if (i.id !== row.id) {
            this.$refs.table.toggleRowExpansion(i, false);
          }
        }
      },
      handleExpandChange(row, expanded) {
        if (expanded) {
          this.toggleRowExpansion(row);
        }
      },
      async load(row, treeNode, resolve) {
        const refreshResolve = (data) => {
          resolve(data);
          const table = this.$refs.table?.$refs.elmTable;
          if (table) {
            table.reloadTreeExpand?.(row);
            const store = table.store;
            if (store?.states?.lazyTreeNodeMap) {
              store.$set(store.states.lazyTreeNodeMap, this.rowKey(row), data);
            }
          }
        };
        row.resolve = refreshResolve;
        await getChildTable({ categoryId: row.id, categoryName: row.name }, refreshResolve);
      },
      rowKey(row) {
        return row.categoryId ? `${row.categoryId}-${row.id}` : `${row.id}`;
      },
    },
  };
</script>
