<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      零星收费类别 <span>{{ total }}</span> 条
    </div> -->
    <elm-table
      v-if="!isLoading"
      lazy
      border
      ref="table"
      max-height="640px"
      :columns="columns"
      :data="tableData"
      :total="total"
      :highlight-current-row="false"
      :row-key="(row) => (row.categoryId ? `${row.categoryId}-${row.id}` : `${row.id}`)"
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
            width: 200,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.update}
                    on-click={() => this.$emit('action', !row.categoryId ? 'edit-category' : 'edit-product', row)}
                  >
                    修改
                  </el-button>
                  {!row.categoryId ? (
                    <el-button
                      type="text"
                      size="medium"
                      {...this.directives.createProduct}
                      on-click={() => this.$emit('action', 'create-product', row)}
                    >
                      新建收费项
                    </el-button>
                  ) : (
                    <span></span>
                  )}
                </div>
              );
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
        row.resolve = resolve;
        await getChildTable({ categoryId: row.id, categoryName: row.name }, resolve);
      },
    },
  };
</script>
