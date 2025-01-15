<template>
  <div>
    <div class="operate-button">
      <elm-buttons
        :groupOptions="{}"
        :buttons="[
          {
            name: '新建',
            type: 'primary',
            permission: 'CREATE',
            click: () => {
              handleAction('create');
            },
            icon: 'el-icon-plus',
            show: status === '4',
          },
          {
            name: '下载模板',
            click: () => {
              handleAction('exportTemplate');
            },
            permission: 'DOWNLOAD',
            group: 'download',
            show: status === '4',
          },
          { name: '导出', click: () => handleAction('export'), permission: 'EXPORT', group: 'export' },
          { name: '导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleAction('import', file) },
          { name: '引用', click: () => handleAction('readingRef'), permission: 'READING_REF', show: status === '4' },
        ]"
      >
      </elm-buttons>
      <!-- <el-button type="primary" v-permission="'CREATE'" @click="handleAction('create')" icon="el-icon-plus" v-if="status === '4'"
        >新建</el-button
      >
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
      <el-button @click="() => handleAction('readingRef')" v-permission="'READING_REF'" v-if="status === '4'">引用</el-button> -->
    </div>
    <div class="table" v-loading="isLoading">
      <ApproveAlert :codes="status === '4' ? ['HOUSE_METER_READING_UPDATE'] : ['HOUSE_METER_READING_UPDATEV2']"></ApproveAlert>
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
        :row-key="rowKey"
        key="meterReadingId"
      />
    </div>
    <price-detail :data="ladderPriceJson" v-if="dialogShow" v-model="dialogShow"></price-detail>
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { COLUMNS, sendThis } from '../constant/columns';
  import PriceDetail from './PriceDetail.vue';
  import { getReadingLog } from '../service/interactors';
  import tableSelectMixins from '@/mixins/tableSelectMixins';

  export default {
    name: 'PageTable',
    mixins: [tableSelectMixins],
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
        tableData: (state) => state.table.tableData.map((i) => ({ ...i, CHECKED: false, table: [] })),
      }),
      tableHeight() {
        return this.$store.state.table.isExpand ? '532px' : '580px';
      },
    },
    data() {
      return {
        dialogShow: false,
        columns: COLUMNS,
        ids: [],
        isSelectAll: false,
        ladderPriceJson: [],
        rowKey: 'meterReadingId',
      };
    },
    watch: {
      status(val) {
        this.clearSelection();
        this.reset();
        this.columns[this.columns.length - 1].width = val === '4' ? 180 : 280;
      },
      selectArr(selection) {
        this.handleSelectionChange(selection);
      },
    },
    created() {
      this.clearSelection();
      sendThis(this);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      async handleAction(evName, file) {
        switch (evName) {
          case 'export':
            const params = {
              isFullExport: this.checkedAll,
              meterReadingIdList: this.ids,
            };
            this.$emit('behavior', evName, params);
            break;
          default:
            this.$emit('behavior', evName, file);
            break;
        }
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
      async getReadingDetail(row, type) {
        const data = await getReadingLog({ meterReadingId: row.meterReadingId, type });
        row.table = data;
      },
      getTableList() {
        if (this.pageDiy.rowCheckboxDisabled) {
          this.pageChange();
        } else {
          this.getTableData();
          this.reset();
        }
      },
      pageDiySelectAll() {
        this.pageDiy.rowCheckboxDisabled = true;
        this.pageDiy.allCheckboxDisabled = true;
      },
      pageDiyReset() {
        this.pageDiy.rowCheckboxDisabled = false;
        this.pageDiy.allCheckboxDisabled = false;
      },
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
