<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      收费类别 <span>{{ total }}</span> 个
    </div> -->
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :row-key="(row) => (row.categoryId ? `${row.categoryId}-${row.id}` : `${row.id}`)"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      :load="load"
      lazy
      ref="table"
      v-if="!isLoading"
      @expand-change="handleExpandChange"
      max-height="633px"
    />
    <div style="height: 540px" v-if="isLoading"></div>
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { useProject } from '@/hooks/event/useProject';
  import { COLUMNS, sendThis } from '../constant/columns';
  import { getChildTable, getPriceLog } from '../service/interactors';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData.map((item) => ({ ...item, hasChildren: true })),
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
      sendThis(this);
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 180,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.detail}
                    on-click={() => this.$emit('action', !row.categoryId ? 'detail' : 'childDetail', row)}
                  >
                    查看
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.update}
                    on-click={() => this.$emit('action', !row.categoryId ? 'edit' : 'childEdit', row)}
                    disabled={row.isFixed}
                  >
                    修改
                  </el-button>
                  {!row.categoryId ? (
                    <el-button
                      type="text"
                      size="medium"
                      {...this.directives.createProduct}
                      on-click={() => this.$emit('action', 'createChild', row)}
                    >
                      新建收费项
                    </el-button>
                  ) : null}
                </div>
                // <el-button type="text" size="medium" on-click={() => this.$emit('action', 'link', row)}>
                //   关联对象
                // </el-button>
                // <el-button
                //     type="delete"
                //     size="medium"
                //     on-click={() => this.$emit('action', !row.categoryId ? 'delete' : 'childDelete', row)}
                //   >
                //     删除
                //   </el-button>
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
        // console.log(this.$refs.tablee.store.states)
        // this.$refs.table.store.states.treeData = {};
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
        await getChildTable(
          {
            categoryId: row.id,
            categoryName: row.name,
            projectId: useProject().projectId,
            orderBuzCode: row.orderBuzCode,
          },
          resolve
        );
      },
      async getPriceDetail(row) {
        const data = await getPriceLog({ id: row.productId });
        this.$set(row, 'table', data);
        this.$set(row, 'show', true);
      },
    },
  };
</script>
