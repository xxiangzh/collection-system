<!--
 * @Author: wyf
 * @Date: 2021-10-12 10:56:36
 * @LastEditTime: 2021-11-12 10:18:07
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Table.vue
-->
<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      分摊明细 <span>{{ total || 0 }}</span> 条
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
      row-key="shareMonthRecordId"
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
        // statistData: (state) => ({
        //   shareAmount: state.statist.shareAmount,
        //   shareCount: state.statist.shareCount,
        // }),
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
            label: '分摊金额',
            width: 150,
            // prop: 'shareAmount',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'delete', row)}>
                    {row.shareAmount}
                  </el-button>
                </div>
              );
            },
          },
          {
            label: '分摊来源',
            width: 150,
            // prop: 'source',
            render: (h, { row }) => {
              return (
                <span
                  class="mark-dot"
                  style={{
                    backgroundColor: `${row.source}` === '0' ? '#9DA1AA' : '#26BDB7',
                  }}
                >
                  {`${row.source}` === '0' ? '未完成' : '已完成'}
                </span>
              );
            },
          },
          {
            label: '来源状态',
            width: 150,
            prop: 'source',
          },
          {
            label: '分摊对象',
            width: 150,
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'childDelete', row)}>
                    查看详情
                  </el-button>
                </div>
              );
            },
          },
          {
            label: '操作',
            width: 150,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    分摊计算
                  </el-button>
                  <el-button
                    type="delete"
                    size="medium"
                    disabled={!row.isLock}
                    on-click={() => this.$emit('action', !row.categoryId ? 'delete' : 'childDelete', row)}
                  >
                    日志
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
