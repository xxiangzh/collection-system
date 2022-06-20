<template>
  <div>
    <div class="operate-button">
      <el-button type="primary" v-permission="'METER_INIT'" @click="initShareMeter">月中抄表</el-button>
    </div>
    <div class="table" v-loading="isLoading">
      <!-- <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        已抄表读数 <span>{{ statistData.readCount }}</span> 条，未抄表读数<span> {{ statistData.unReadCount }}</span>
        条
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
        ref="multipleTable"
        max-height="540"
        :reserve-selection="true"
        row-key="id"
        key="meterReadingId"
      />
      <!-- @selection-change="handleSelectionChange"
        @select-all="handleSelectionAll" -->
    </div>
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { useSearch } from '@/hooks/event/useSearch';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';
  import { fetch } from '../service/interactors';
  import { useProject } from '@/hooks/event/useProject.js';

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
        // statistData: (state) => ({
        //   readCount: state.statistics.statistData?.readCount || 0,
        //   unReadCount: state.statistics.statistData?.unReadCount || 0,
        // }),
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
      async initShareMeter() {
        const { projectId } = useProject();
        await fetch(
          {
            projectId,
          },
          'initShareMeter'
        );
        this.getTableData();
        this.$message.success('操作成功');
      },
    },
  };
</script>
