<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="dialogWidth"
    append-to-body
    @close="$emit('input', false)"
  >
    <div v-if="updateRow.source === 'project' && updateRow" class="info-box">
      <h2 class="info-title">{{ updateRow.collectionActRelName }}</h2>
      <div class="info-content">
        <div class="info-item">
          <span class="info-label">催收行为：</span>
          <span class="info-value">{{ updateRow.collectionActionName }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">调度状态：</span>
          <ElmBadge
            :status="updateRow.state === 'DONE' ? 'success' : updateRow.state === 'ONGOING' ? 'warning' : 'error'"
            :text="updateRow.stateText"
          />
        </div>
        <div class="info-item"> </div>
      </div>
      <div class="info-content">
        <div class="info-item">
          <span class="info-label">调度项目数：</span>
          <span class="info-value">{{ updateRow.scheduleProjectCount }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">调度开始时间：</span>
          <span class="info-value">{{ updateRow.scheduleStartTime }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">调度完成时间：</span>
          <span class="info-value">{{ updateRow.scheduleEndTime || '-' }}</span>
        </div>
      </div>
    </div>

    <elm-vxe-table
      v-loading="isLoading"
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      showPagination
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="maxHeight"
      :span-method="arraySpanMethod"
    />
    <dialog-record v-if="dialogRecordShow" v-model="dialogRecordShow" :update-row="uData"></dialog-record>
  </el-dialog>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import api from '../constant/api';

  export default {
    name: 'DialogRecord',
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        dialogVisible: true,
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        isLoading: false,
        dialogRecordShow: false,
        uData: null,
        maxHeight: 600,
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.source === 'project' ? '调度项目详情' : '策略调度记录';
      },
      dialogWidth() {
        return this.updateRow.source === 'project' ? '945px' : '95%';
      },
      columns() {
        return this.updateRow.source === 'project'
          ? [
              { label: '物业项目', prop: 'projectName' },
              { label: '调度总户数', prop: 'scheduleObjectCount' },
              {
                label: '工单生成成功户数',
                prop: 'scheduleWorkOrderSuccessCount',
                render: (h, { row }) => <span>{row.scheduleWorkOrderSuccessCount ?? '-'}</span>,
              },
              {
                label: '工单生成失败户数',
                prop: 'scheduleWorkOrderFailCount',
                render: (h, { row }) => {
                  return (
                    <span style={{ color: row.scheduleWorkOrderFailCount > 0 ? 'red' : '' }}>
                      {row.scheduleWorkOrderFailCount ?? '-'}
                    </span>
                  );
                },
              },
              {
                label: '函件生成成功户数',
                prop: 'scheduleLetterSuccessCount',
                render: (h, { row }) => <span>{row.scheduleLetterSuccessCount ?? '-'}</span>,
              },
              {
                label: '函件生成失败户数',
                prop: 'scheduleLetterFailCount',
                render: (h, { row }) => {
                  return (
                    <span style={{ color: row.scheduleLetterFailCount > 0 ? 'red' : '' }}>
                      {row.scheduleLetterFailCount ?? '-'}
                    </span>
                  );
                },
              },
            ]
          : [
              { label: '行为组', prop: 'collectionActRelName', showOverflowTooltip: false },
              { label: '催收行为', prop: 'collectionActionName', showOverflowTooltip: false },
              {
                label: '调度状态',
                prop: 'state',
                render: (h, { row }) => {
                  return (
                    <ElmBadge
                      status={row.state === 'DONE' ? 'success' : row.state === 'ONGOING' ? 'warning' : 'error'}
                      text={row.stateText}
                    />
                  );
                },
              },
              {
                label: '调度开始时间',
                prop: 'scheduleStartTime',
                width: 110,
                showOverflowTooltip: false,
                render: (h, { row }) =>
                  row.scheduleStartTime ? (
                    <span>
                      {row.scheduleStartTime.split(' ')[0]}
                      <br />
                      {row.scheduleStartTime.split(' ')[1]}
                    </span>
                  ) : (
                    <span>-</span>
                  ),
              },
              {
                label: '调度完成时间',
                prop: 'scheduleEndTime',
                width: 110,
                showOverflowTooltip: false,
                render: (h, { row }) =>
                  row.scheduleEndTime ? (
                    <span>
                      {row.scheduleEndTime.split(' ')[0]} <br />
                      {row.scheduleEndTime.split(' ')[1]}
                    </span>
                  ) : (
                    <span>-</span>
                  ),
              },
              {
                label: '调度项目数',
                prop: 'scheduleProjectCount',
                showOverflowTooltip: false,
                render: (h, { row }) => {
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span>{row.scheduleProjectCount}</span>
                      <el-tooltip content="点击查看项目详情" placement="top">
                        <i
                          class="el-icon-document"
                          style={{ cursor: 'pointer' }}
                          on-click={() => {
                            this.uData = { ...row, source: 'project' };
                            this.dialogRecordShow = true;
                          }}
                        ></i>
                      </el-tooltip>
                    </div>
                  );
                },
              },
              {
                label: '调度总户数',
                prop: 'scheduleObjectCount',
                showOverflowTooltip: false,
              },
              {
                label: '工单生成成功户数',
                prop: 'scheduleWorkOrderSuccessCount',
                showOverflowTooltip: false,
                render: (h, { row }) => <span>{row.scheduleWorkOrderSuccessCount ?? '-'}</span>,
              },
              {
                label: '工单生成失败户数',
                prop: 'scheduleWorkOrderFailCount',
                showOverflowTooltip: false,
                render: (h, { row }) => {
                  return (
                    <span style={{ color: row.scheduleWorkOrderFailCount > 0 ? 'red' : '' }}>
                      {row.scheduleWorkOrderFailCount ?? '-'}
                    </span>
                  );
                },
              },
              {
                label: '函件生成成功户数',
                prop: 'scheduleLetterSuccessCount',
                showOverflowTooltip: false,
                render: (h, { row }) => <span>{row.scheduleLetterSuccessCount ?? '-'}</span>,
              },
              {
                label: '函件生成失败户数',
                prop: 'scheduleLetterFailCount',
                showOverflowTooltip: false,
                render: (h, { row }) => {
                  return (
                    <span style={{ color: row.scheduleLetterFailCount > 0 ? 'red' : '' }}>
                      {row.scheduleLetterFailCount ?? '-'}
                    </span>
                  );
                },
              },
            ];
      },
    },
    mounted() {
      const maxHeight = window.innerHeight - (this.updateRow.source === 'project' ? 300 : 210);
      if (maxHeight) {
        this.maxHeight = maxHeight;
      }
      this.getTableList();
    },
    methods: {
      arraySpanMethod({ row, /* column, */ rowIndex, columnIndex }) {
        // 只处理行为组和催收行为列
        if (this.updateRow.source === 'project' || (columnIndex !== 0 && columnIndex !== 1)) {
          return;
        }

        // 确定合并条件
        const isSameGroup = (curr, prev) => curr.collectionActRelId === prev.collectionActRelId;
        const isSameAction = (curr, prev) => curr.collectionActionId === prev.collectionActionId && isSameGroup(curr, prev);
        const compareFunc = columnIndex === 0 ? isSameGroup : isSameAction;

        // 查找当前行之前有多少相同的行（包括当前行）
        let count = 1;
        for (let i = rowIndex - 1; i >= 0; i--) {
          if (compareFunc(row, this.tableData[i])) {
            count = 0; // 当前行不是第一个出现的行，需要隐藏
            break;
          }
        }

        // 当前行是第一个出现的行，计算连续相同的行数
        if (count === 1) {
          for (let i = rowIndex + 1; i < this.tableData.length; i++) {
            if (compareFunc(row, this.tableData[i])) {
              count++;
            } else {
              break;
            }
          }
        }

        return {
          rowspan: count,
          colspan: count > 0 ? 1 : 0,
        };
      },
      async getTableList() {
        try {
          this.isLoading = true;

          const params =
            this.updateRow.source === 'project'
              ? {
                  id: this.updateRow.id,
                }
              : { ruleId: this.updateRow.id };
          const { data } = await api.baseApi(
            {
              ...this.params,
              ...params,
            },
            this.updateRow.source === 'project' ? 'projectDetailPage' : 'ruleSchedule'
          );

          this.tableData = data?.records || [];
          this.total = data?.total ?? 0;
        } finally {
          this.isLoading = false;
        }
      },
    },
  };
</script>

<style scoped>
  .info-box {
    margin-bottom: 20px;
    box-shadow: 0px 1px 0px 0px #eeeeee;
  }

  .info-title {
    font-weight: 600;
    font-size: 16px;
    color: #333333;
    line-height: 22px;
    margin-bottom: 13px;
  }

  .info-content {
    display: flex;
    flex-wrap: wrap;
    line-height: 20px;
    padding-bottom: 10px;
  }

  .info-item {
    display: flex;
    align-items: center;
    flex: 1;
  }

  .info-label {
    color: #606266;
  }

  .info-value {
    color: #333333;
  }
</style>
