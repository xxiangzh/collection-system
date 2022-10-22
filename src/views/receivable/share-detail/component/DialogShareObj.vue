<template>
  <el-dialog title="分摊对象" lock-scroll class="normal-dialog" :visible.sync="shareNumVisible" @close="$emit('input', false)">
    <div class="dialog-header">
      <span class="dialog-header-title"> {{ updateRow.projectName }} </span>
      <!-- 分摊总额：<span class="dialog-header-num">{{ shareAmount }}</span> 元 |  -->
      <span class="dialog-header-account">
        分摊总户数：<span class="dialog-header-num">{{ shareCount }}</span>
        户
      </span>
    </div>
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      max-height="500"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
    />
    <!-- @handleClick="handleClick" -->
  </el-dialog>
</template>

<script>
  import { useProject } from '@/hooks/event/useProject';
  import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_DIALOG, COLUMNS_PROJECT } from '../constant/columns';
  import { getTableData } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => ({
          projectName: '',
        }),
      },
    },
    watch: {
      'updateRow.shareRuleType': {
        handler(val) {
          if (val === 'METER_USAGE') {
            // 指定项目用量
            this.columns = COLUMNS_PROJECT;
          } else {
            this.columns = COLUMNS_DIALOG;
          }
        },
        immediate: true,
      },
    },
    mounted() {
      this.getTableList();
    },
    data() {
      return {
        shareNumVisible: true,
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        amount: 0,
        columns: [],
        shareAmount: 0,
        shareCount: 0,
      };
    },
    methods: {
      async getTableList() {
        const params = {
          ...this.params,
          shareMonthId: this.updateRow?.shareMonthId,
          projectId: useProject().projectId,
        };
        this.isLoading = true;
        const { records, total, shareAmount, shareCount } = await getTableData(params, 'getObjPage');
        this.isLoading = false;
        this.tableData = records;
        this.shareAmount = shareAmount;
        this.shareCount = shareCount;
        this.total = total;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog {
    .dialog-header {
      display: flex;
      justify-content: space-between;
      height: 30px;
      &-title {
        color: #1b355a;
        font-size: 16px;
        font-weight: 600;
      }
      &-account {
        font-size: 12px;
        .dialog-header-num {
          color: #2d73da;
        }
      }
    }
  }
</style>
