<!--
 * @Author: your name
 * @Date: 2021-11-04 15:17:53
 * @LastEditTime: 2021-12-28 17:39:17
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\DialogShareNum.vue
-->
<template>
  <el-dialog
    title="分摊金额"
    lock-scroll
    class="normal-dialog"
    width="1020px"
    :visible.sync="shareAccountVisible"
    @close="$emit('input', false)"
  >
    <div class="dialog-header">
      <span class="dialog-header-title"> {{ tableTitle }}</span>
      <span class="dialog-header-account">
        分摊总额：<span class="dialog-header-num">{{ shareAmount }}</span> 元 | 分摊来源：<span class="dialog-header-num">{{
          shareCount
        }}</span>
        个
      </span>
    </div>
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      未锁定的来源未算入分摊总额，请及时锁定。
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
    />
    <!-- @handleClick="handleClick" -->
  </el-dialog>
</template>

<script>
  import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_METER } from '../constant/columns';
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
    data() {
      return {
        shareAccountVisible: true,
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        columns: COLUMNS_METER,
        shareAmount: 0,
        shareCount: 0,
      };
    },
    mounted() {
      this.getTableList();
    },
    computed: {
      tableTitle() {
        return `${this.updateRow?.projectName} - ${this.updateRow?.receivableMonth.split('-')[1]}月份分摊金额明细`;
      },
    },
    methods: {
      async getTableList() {
        const params = {
          ...this.params,
          shareMonthId: this.updateRow?.shareMonthId,
        };
        this.isLoading = true;
        const { records, total, shareAmount, shareCount } = await getTableData(params, 'getMeterPage');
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
        color: $--color-text-primary;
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
