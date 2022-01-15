<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogVisible"
    width="800px"
    append-to-body
  >
    <div v-loading="isLoading">
      <elm-table
        border
        @pageChange="getTableList"
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        :showPagination="false"
      />
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import dayjs from 'dayjs';
  import { QUERY_DATA } from '@/store/Enums';
  import { fetch } from '../service/interactors.js';
  import { multipliedByHundred } from '@/utils/util';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        columns: [
          {
            type: 'index',
            label: '序号',
            width: 80,
          },
          {
            label: '基本费',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金比例',
            prop: 'penalRatio',
            showOverflowTooltip: true,
            render: (h, { row }) => <span>{row.penalRatio !== undefined ? `${multipliedByHundred(row.penalRatio)}%` : '-'}</span>,
          },
          {
            label: '开始时间',
            prop: 'startDate',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span>{dayjs(row.startDate).format('YYYY-MM-DD')}</span>;
            },
          },
          {
            label: '终止时间',
            prop: 'endDate',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span>{dayjs(row.endDate).format('YYYY-MM-DD')}</span>;
            },
          },
          {
            label: '违约天数',
            prop: 'penalDayNumber',
            showOverflowTooltip: true,
          },
          {
            label: '违约金额',
            prop: 'penalAmount',
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        isLoading: false,
      };
    },
    computed: {
      dialogTitle() {
        return '违约金额明细';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      this.getTableList();
    },
    methods: {
      async getTableList() {
        this.isLoading = true;
        this.tableData = await fetch({ penalId: this.form.penalId }, 'getLiquidatedDetail');
        this.total = this.tableData?.length || 0;
        this.isLoading = false;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
