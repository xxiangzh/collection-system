<template>
  <div>
    <div class="operate-button">
      <elm-buttons
        :groupOptions="{}"
        :buttons="[
          {
            name: '分摊抄表',
            type: 'primary',
            permission: 'METER_INIT',
            click: () => {
              $emit('action', 'monthMeter');
            },
          },

          {
            name: '下载抄表读数模板',
            click: () => {
              handleAction('exportMeterReadingTemplate');
            },
            permission: 'DOWNLOAD_METER_READING',
            group: 'download',
            show: status === '4',
          },
          {
            name: '导入抄表读数',
            permission: 'IMPORT_METER_READING',
            group: 'upload',
            click: ({ file }) => handleAction('importMeterReading', file),
            show: status === '4',
          },
          { name: '导出', click: () => handleAction('export'), permission: 'EXPORT', group: 'export', show: status === '4' },
        ]"
      >
      </elm-buttons>
      <!-- <el-button type="primary" v-permission="'METER_INIT'" @click="$emit('action', 'monthMeter')">分摊抄表</el-button>
      <el-button @click="handleAction('exportTemplate')" v-permission="'DOWNLOAD'" v-if="status === '4'">下载模板</el-button>
      <el-upload
        action="#"
        style="margin: 0 10px"
        :http-request="({ file }) => handleAction('import', file)"
        :show-file-list="false"
        v-if="status === '4'"
      >
        <el-button v-permission="'IMPORT'">导入</el-button>
      </el-upload> -->
    </div>
    <div class="table" v-loading="isLoading">
      <elm-vxe-table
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
            width: 60,
            prop: 'operation',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                update: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    修改
                  </el-button>
                ),
                updateCurrentPeriodReading: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'updateCurrentPeriodReading', row)}>
                    修改本期读数
                  </el-button>
                ),
                updatePriorPeriodReading: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'updatePriorPeriodReading', row)}>
                    修改上期读数
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(
                this.status === '4' ? ['update'] : ['updateCurrentPeriodReading', 'updatePriorPeriodReading']
              );
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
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
        this.columns.find((v) => v.prop === 'operation').width = this.status === '4' ? 60 : 220;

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
      // 处理按钮的事件
      async handleAction(evName, file) {
        switch (evName) {
          default:
            this.$emit('behavior', evName, file);
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
