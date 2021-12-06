<!--
 * @Author: wyf
 * @Date: 2021-10-12 10:56:36
 * @LastEditTime: 2021-12-06 11:21:48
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
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      row-key="shareMonthRecordId"
      @pageChange="getTableList"
      @selection-change="handleSelect"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import ElmBadge from '@/components/Elm-badge/index.vue';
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
            label: '分摊金额',
            width: 150,
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'account', row)}>
                    {row.shareAmount}
                  </el-button>
                </div>
              );
            },
          },
          {
            label: '分摊来源',
            width: 150,
            render: (h, { row }) => {
              return (
                <el-button type="text" size="medium" on-click={() => this.$emit('action', 'source', row)}>
                  查看详情
                </el-button>
              );
            },
          },
          {
            label: '来源状态',
            width: 150,
            prop: 'source',
            render: (h, { row }) => (
              <ElmBadge
                status={`${row.sourceState}` === '1' ? 'success' : ''}
                text={`${row.sourceState}` === '1' ? '已完成' : '未完成'}
              />
            ),
          },
          {
            label: '分摊对象',
            width: 150,
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'object', row)}>
                    查看详情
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
      async getTableList() {
        const tableData = await this.getTableData();
        this.$emit('handleResult', tableData);
      },
      handleSelect(row) {
        this.$emit('select', row);
      },
    },
  };
</script>
