<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      零星计价方案 <span>{{ total || 0 }}</span> 条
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
      max-height="633px"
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
                    {...this.directives.update}
                    onClick={() => {
                      this.$emit('action', 'edit', row);
                    }}
                  >
                    修改
                  </el-button>
                  <el-button
                    type="text"
                    size="small"
                    {...this.directives.allot}
                    onClick={() => {
                      this.$emit('action', 'allot', row);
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
