<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      零星收费类别 <span>{{ total }}</span> 条
    </div>
    <elm-table
      v-if="!isLoading"
      lazy
      border
      ref="table"
      max-height="540px"
      :columns="columns"
      :data="tableData"
      :total="total"
      :highlight-current-row="false"
      row-key="id"
      :tree-props="{ children: 'products', hasChildren: 'hasChildren' }"
      :showPagination="false"
      @expand-change="handleExpandChange"
    />
    <!-- default-expand-all -->
    <!-- :row-key="(row) => (row.categoryId ? `${row.categoryId}-${row.id}-${Math.random()}` : `${row.id}-${Math.random()}`)" -->
    <!-- :load="load" -->
    <!-- @pageChange="getTableList" -->
    <!-- :listQuery.sync="params"
      :queryParams="GLOBAL.queryField" -->
    <div style="height: 540px" v-if="isLoading"></div>
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.tableData.length,
        tableData: (state) => state.table.tableData,
        // tableData: (state) => state.table.tableData,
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
                    on-click={() => this.$emit('action', !row.categoryId ? 'edit-category' : 'edit-product', row)}
                  >
                    修改
                  </el-button>
                  {!row.categoryId ? (
                    <el-button type="text" size="medium" on-click={() => this.$emit('action', 'create-product', row)}>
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
      // TODO: 表格懒加载实现重载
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
    },
  };
</script>
