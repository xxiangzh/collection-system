<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      关联房间 <span>{{ statistData.planHouseCount }}</span> 条，关联车位<span> {{ statistData.parkLotCount }}</span>
      个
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
      :max-height="tableHeight"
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
        //   planHouseCount: state.statistics.statistData?.planHouseCount || 0,
        //   parkLotCount: state.statistics.statistData?.parkLotCount || 0,
        //   // contractCount: state.statistics.statistData?.contractCount || 0,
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
      tableHeight() {
        return this.$store.state.table.isExpand ? '585px' : '633px';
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
              const BTN_ARR = {
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    查看
                  </el-button>
                ),
                link: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'edit', row)}
                    disabled={!row.isRelationEnable}
                  >
                    关联
                  </el-button>
                ),
                editStartTime: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'editStartTime', row)}
                    disabled={!row.isRelationEnable}
                  >
                    修改开始时间
                  </el-button>
                ),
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
      // ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
    },
  };
</script>
