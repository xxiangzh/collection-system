<!--
 * @Author: your name
 * @Date: 2021-10-12 10:56:36
 * @LastEditTime: 2021-11-15 11:06:25
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Table.vue
-->
<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      零星计价方案 <span>{{ total || 0 }}</span> 条
    </div>
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
    />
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
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            title: '操作',
            key: 'action',
            width: 100,
            align: 'center',
            render: (h, { row }) => {
              return (
                <div class="action">
                  <el-button
                    type="text"
                    size="small"
                    onClick={() => {
                      console.log(row);
                      // this.handleDetail(params.row);
                    }}
                  >
                    修改
                  </el-button>
                  <el-button
                    type="text"
                    size="small"
                    onClick={() => {
                      console.log(row);
                      // this.handleDetail(params.row);
                    }}
                  >
                    分配
                  </el-button>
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
    },
  };
</script>
