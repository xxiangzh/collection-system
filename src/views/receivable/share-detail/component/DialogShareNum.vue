<!--
 * @Author: your name
 * @Date: 2021-11-04 15:17:53
 * @LastEditTime: 2021-11-08 10:23:09
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\DialogShareNum.vue
-->
<template>
  <el-dialog title="分摊对象" lock-scroll class="normal-dialog" :visible.sync="shareNumVisible" @close="$emit('input', false)">
    <div class="dialog-header">
      <span class="dialog-header-title"> 北12期12栋1单元公摊电费方案-9月份分摊金额明细 </span>
      <span class="dialog-header-account">
        分摊总额：<span class="dialog-header-num">5000</span> 元 | 分摊总户数：<span class="dialog-header-num">5000</span> 户
      </span>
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
  import { COLUMNS, COLUMNS_PROJECT } from '../constant/dialogColumns';

  export default {
    name: 'DialogForm',
    props: {
      tableData: {
        type: Array,
        default: () => [],
      },
    },
    watch: {
      shareNumVisible(val) {
        if (val) {
          // this.getTableList();
          this.columns = COLUMNS;
        } else {
          this.columns = COLUMNS_PROJECT;
        }
      },
    },
    mounted() {
      this.getTableList();
    },
    data() {
      return {
        shareNumVisible: true,
        // tableData: [],
        total: 0,
        params: QUERY_DATA,
        amount: 0,
        columns: [
          {
            label: '楼栋单元',
            prop: 'projectName',
            // width: 50,
            showOverflowTooltip: true,
          },
          {
            label: '房间号',
            prop: 'projectName',
            // width: 120,
            showOverflowTooltip: true,
          },
          {
            label: '空置房',
            prop: 'projectName',
            // width: 300,
            showOverflowTooltip: true,
          },
          {
            label: '建筑面积/抄表读数',
            prop: 'projectName',
            // width: 80,
            showOverflowTooltip: true,
          },
          {
            label: '分摊比例',
            prop: 'projectName',
            // width: 170,
            showOverflowTooltip: true,
          },
          {
            label: '分摊金额',
            prop: 'projectName',
            // width: 170,
            showOverflowTooltip: true,
          },
        ],
      };
    },
    methods: {
      getTableList() {},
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
