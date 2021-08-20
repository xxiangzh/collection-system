<template>
  <div class="table">
    <div class="sub-descript">
      <svg-icon name="sun"></svg-icon>
      数量 <span>{{ 1 }}</span> 个，其中<span> {{ 2 }}</span> 个
    </div>
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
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
        statistData: (state) => state.statistics.statistData,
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
            width: 100,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    查看
                  </el-button>
                  <el-button type="delete" size="medium" on-click={() => this.$emit('action', 'delete', row)}>
                    修改
                  </el-button>
                  <el-button type="delete" size="medium" on-click={() => this.$emit('action', 'delete', row)}>
                    新建子类别
                  </el-button>
                  <el-button type="delete" size="medium" on-click={() => this.$emit('action', 'delete', row)}>
                    删除
                  </el-button>
                </div>
              );
            },
          },
        ],
      };
    },
    created() {
      this.getTableData();
      this.getStatisticData();
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
    },
  };
</script>
