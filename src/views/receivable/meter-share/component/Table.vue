<template>
  <div>
    <div class="operate-button">
      <el-button type="primary" v-permission="'METER_INIT'" @click="$emit('action', 'monthMeter')">月中抄表</el-button>
    </div>
    <div class="table" v-loading="isLoading">
      <elm-table
        border
        @pageChange="getTableList"
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        ref="multipleTable"
        :max-height="tableHeight"
        :reserve-selection="true"
        row-key="id"
        key="meterReadingId"
      />
    </div>
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { useSearch } from '@/hooks/event/useSearch';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    props: {
      status: {
        type: String,
      },
    },
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
        keywords: (state) => state.common.keywords,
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
        return this.$store.state.table.isExpand ? '532px' : '580px';
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 120,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              //  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'log', row)}>
              //    日志
              //  </el-button>
              return (
                <div>
                  {this.status === '4' ? (
                    <el-button
                      type="text"
                      size="medium"
                      {...this.directives.update}
                      on-click={() => this.$emit('action', 'edit', row)}
                    >
                      修改
                    </el-button>
                  ) : (
                    '-'
                  )}
                </div>
              );
            },
          },
        ],
        // ids: [],
        // multipleSelection: [],
      };
    },
    watch: {
      status() {
        const obj = {
          label: '本期用量',
          prop: 'currentPeriodUsage',
          showOverflowTooltip: true,
        };
        const objIndex = this.columns.findIndex((v) => v.prop === 'currentPeriodUsage');
        this.$set(
          this.columns,
          objIndex,
          this.status === '4'
            ? {
                ...obj,
                render: (h, { row, column }) => (
                  <span
                    class={row.costWarnThreshold > 0 && row.currentPeriodUsage > row.costWarnThreshold ? 'warning-color' : ''}
                  >
                    {row[column.property]}
                  </span>
                ),
              }
            : obj
        );

        useSearch({ ...this.keywords, readingStatus: this.status });
        // this.$nextTick(() => {
        //   this.$refs.multipleTable.clearSelection();
        // });
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('upload', ['exportFile']),
      getTableList() {
        this.getTableData();
      },
    },
  };
</script>
