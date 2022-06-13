<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1200px"
  >
    <div v-loading="isLoading">
      <div class="project mb-25">{{ form.projectName }}-{{ form.chargeObjectName }}</div>
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        违约明细 <span>{{ total }}</span> 条， 实际应缴<span> {{ form.penaltyPendingAmount }}</span>
        元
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
        :showPagination="false"
      />
    </div>
    <dialog-liquidated-detail
      v-if="dialogLiquidatedShow"
      v-model="dialogLiquidatedShow"
      :update-row="uData"
    ></dialog-liquidated-detail>
  </el-dialog>
</template>

<script lang="jsx">
  import dayjs from 'dayjs';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import { fetch } from '../service/interactors.js';
  import DialogLiquidatedDetail from './DialogLiquidatedDetail.vue';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      DialogLiquidatedDetail,
    },
    data() {
      return {
        dialogVisible: true,
        dialogLiquidatedShow: false,
        uData: {},
        columns: [
          {
            label: '应收月份',
            prop: 'receivableMonth',
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
          },
          {
            label: '基本费',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '开始时间',
            prop: 'startDate',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span>{row.startDate ? dayjs(row.startDate).format('YYYY-MM-DD') : '-'}</span>;
            },
          },
          {
            label: '终止时间',
            prop: 'endDate',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span>{row.endDate ? dayjs(row.endDate).format('YYYY-MM-DD') : '-'}</span>;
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
            render: (h, { row }) => {
              return row.penalAmount ? (
                <el-button type="text" onClick={() => this.handleTableClick(row)}>
                  {row.penalAmount}
                </el-button>
              ) : (
                <span>{row.penalAmount}</span>
              );
            },
          },
          {
            label: '调整金额',
            prop: 'deductionAmount',
            showOverflowTooltip: true,
          },
          {
            label: '实际应缴',
            prop: 'actualPenalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '状态',
            prop: 'penalStatus',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <ElmBadge status={row.penalStatus === 0 ? 'error' : 'success'} text={row.penalStatus === 0 ? '未缴清' : '已缴清'} />
            ),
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
        return '违约金总额';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };
      this.getTableList();
    },
    methods: {
      async getTableList() {
        this.isLoading = true;
        this.tableData = await fetch(
          {
            chargeObjectId: this.form.chargeObjectId,
            chargeObjectType: this.form.chargeObjectType,
          },
          'getLiquidated'
        );
        this.total = this.tableData?.length || 0;
        this.isLoading = false;
      },
      handleTableClick(row) {
        this.dialogLiquidatedShow = true;
        this.uData = row;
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
