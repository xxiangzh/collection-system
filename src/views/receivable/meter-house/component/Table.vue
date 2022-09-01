<template>
  <div>
    <div class="operate-button">
      <!-- <el-button type="primary" @click="handleAction('lock')" v-if="status === '0'">锁定</el-button> -->
      <!-- <el-button type="primary" @click="handleAction('unlock')" v-if="status === '1'">解锁</el-button> -->
      <el-button @click="handleAction('exportTemplate')" v-permission="'DOWNLOAD'" v-if="status === '4'">下载模板</el-button>
      <el-upload
        action="#"
        style="margin: 0 10px"
        :http-request="({ file }) => handleAction('import', file)"
        :show-file-list="false"
        v-if="status === '4'"
      >
        <el-button v-permission="'IMPORT'">导入</el-button>
      </el-upload>
      <el-button @click="() => handleAction('export')" v-permission="'EXPORT'">导出</el-button>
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
        :max-height="tableHeight"
        :reserve-selection="true"
        row-key="id"
        @selection-change="handleSelectionChange"
        key="meterReadingId"
      />
    </div>
    <price-detail :data="ladderPriceJson" v-if="dialogShow" v-model="dialogShow"></price-detail>
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import PriceDetail from './PriceDetail.vue';

  export default {
    name: 'PageTable',
    props: {
      status: {
        type: String,
      },
    },
    components: {
      PriceDetail,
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
      tableHeight() {
        return this.$store.state.table.isExpand ? '532px' : '580px';
      },
    },
    data() {
      return {
        dialogShow: false,
        columns: [
          {
            type: 'selection',
            width: 50,
            reserveSelection: true,
          },
          {
            label: '物业项目',
            prop: 'projectName',
            width: 140,
            fixed: 'left',
            showOverflowTooltip: true,
          },
          {
            label: '楼栋单元',
            prop: 'buildUnitName',
            showOverflowTooltip: true,
            fixed: 'left',
            width: 140,
          },
          {
            label: '房间号',
            prop: 'roomNo',
            fixed: 'left',
            width: 140,
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
            width: 140,
          },
          {
            label: '上期读数',
            prop: 'priorPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '本期读数',
            prop: 'currentPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '本期用量',
            prop: 'currentPeriodUsage',
            showOverflowTooltip: true,
            render: (h, { row, column }) => (
              <span
                class={
                  this.status === '4' && row.costWarnThreshold > 0 && row.currentPeriodUsage > row.costWarnThreshold
                    ? 'warning-color'
                    : ''
                }
              >
                {row[column.property]}
              </span>
            ),
          },
          {
            label: '倍率',
            prop: 'magnification',
            showOverflowTooltip: true,
            render: (h, { row }) => <span>{row.meterCount === 0 ? row.magnification : '-'}</span>,
          },
          {
            label: '单价',
            prop: 'price',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              row.price.includes('[') ? (
                <el-button type="text" size="medium" onClick={() => this.handlePriceDetail(row)}>
                  详情
                </el-button>
              ) : (
                <span>{row.price}</span>
              ),
          },
          {
            label: '金额',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'receivableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '应收月份',
            prop: 'receivableMonth',
            showOverflowTooltip: true,
          },
          {
            label: '抄表来源',
            prop: 'readingSourceText',
            showOverflowTooltip: true,
            minWidth: 140,
          },
          {
            label: '抄表时间',
            prop: 'readingTime',
            showOverflowTooltip: true,
            width: 180,
          },
          {
            label: '抄表人',
            prop: 'readingBy',
            showOverflowTooltip: true,
            width: 100,
          },
          {
            label: '操作',
            width: 120,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              // <el-button type="text" size="medium" on-click={() => this.$emit('action', 'log', row)}>
              //   日志
              // </el-button>
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.meterCount === 0}
                    on-click={() => this.$emit('action', 'moreMeter', row)}
                  >
                    查看分表
                  </el-button>
                  {this.status === '4' && (
                    <el-button
                      type="text"
                      size="medium"
                      disabled={row.meterCount > 0}
                      on-click={() => this.$emit('action', 'edit', row)}
                    >
                      修改
                    </el-button>
                  )}
                </div>
              );
            },
            // <el-button
            //   type="text"
            //   size="medium"
            //   on-click={() => this.$emit('action', this.status === '0' ? 'lock' : 'unlock', row)}
            //  >
            //    {this.status === '0' ? '锁定' : '解锁'}
            // </el-button>
          },
        ],
        ids: [],
        isSelectAll: false,
        ladderPriceJson: [],
      };
    },
    watch: {
      status() {
        this.clearSelection();
      },
    },
    created() {
      this.clearSelection();
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // ...mapActions('statistics', ['getStatisticData']),
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      async handleAction(evName, file) {
        switch (evName) {
          // case 'lock':
          //   await getLockNumSum(this.ids);
          //   break;
          // case 'unlock':
          //   await cancelLock(this.ids);
          //   break;
          case 'export':
            const params = {
              isFullExport: this.ids.length ? false : true,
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
      },

      // 处理多选全选
      clearSelection() {
        this.$nextTick(() => {
          this.isSelectAll = false;
          this.$refs.multipleTable.clearSelection();
        });
      },
      handleSelectionChange(rows) {
        this.ids = rows.map((i) => i.meterReadingId);
      },
      // 阶梯计价
      handlePriceDetail(row) {
        this.dialogShow = true;
        const ladderPriceJson = JSON.parse(row.price);
        this.ladderPriceJson = ladderPriceJson.map((i, index) => {
          i.end = ladderPriceJson[index + 1]?.start;
          return i;
        });
      },
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
