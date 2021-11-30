<template>
  <div>
    <div class="operate-button">
      <el-button type="primary" @click="handleAction('lock')" v-if="status === '0'">锁定</el-button>
      <el-button type="primary" @click="handleAction('unlock')" v-if="status === '1'">解锁</el-button>
      <el-button @click="handleAction('exportTemplate')" v-if="status === '0'">下载模板</el-button>
      <el-upload
        action="#"
        class="el-button el-button--default el-button--small is-plain"
        :http-request="({ file }) => handleAction('import', file)"
        :show-file-list="false"
        v-if="status === '0'"
      >
        导入
      </el-upload>
      <el-button @click="() => handleAction('export')">导出</el-button>
    </div>
    <div class="table" v-loading="isLoading">
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        已抄表读数 <span>{{ statistData.readCount }}</span> 条，未抄表读数<span> {{ statistData.unReadCount }}</span>
        条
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
        ref="multipleTable"
        max-height="540"
        :reserve-selection="true"
        row-key="id"
        @selection-change="handleSelectionChange"
        @select-all="handleSelectionAll"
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
  import { getLockNumSum, cancelLock } from '../service/interactors';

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
        statistData: (state) => ({
          readCount: state.statistics.statistData?.readCount || 0,
          unReadCount: state.statistics.statistData?.unReadCount || 0,
        }),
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
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 150,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  {this.status === '0' ? (
                    <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                      修改
                    </el-button>
                  ) : (
                    ''
                  )}
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', this.status === '0' ? 'lock' : 'unlock', row)}
                  >
                    {this.status === '0' ? '锁定' : '解锁'}
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'log', row)}>
                    日志
                  </el-button>
                </div>
              );
            },
          },
        ],
        ids: [],
        isSelectAll: false,
      };
    },
    watch: {
      status() {
        useSearch({ ...this.keywords, readingStatus: this.status });
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      async handleAction(evName, file) {
        switch (evName) {
          case 'lock':
            await getLockNumSum(this.ids);
            break;
          case 'unlock':
            await cancelLock(this.ids);
            break;
          case 'export':
            const params = {
              isFullExport: this.isSelectAll,
              meterReadingIdList: this.ids,
            };
            this.$emit('behavior', evName, params);
            break;
          default:
            this.$emit('behavior', evName, file);
            break;
        }
      },
      async getTableList() {
        await this.getTableData();
        this.$nextTick(() => {
          if (this.isSelectAll) {
            this.tableData.forEach((row) => {
              this.$refs.multipleTable.toggleRowSelection(row, true);
            });
          } else {
            this.$refs.multipleTable.clearSelection();
          }
        });
      },
      handleSelectionChange(rows) {
        this.ids = rows.map((i) => i.meterReadingId);
      },
      handleSelectionAll() {
        this.isSelectAll = !this.isSelectAll;
      },
    },
  };
</script>
