<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog arrearage" :visible.sync="dialogData.show" width="800px">
    <div v-loading="isLoading">
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        违约明细 <span>{{ total }}</span> 条， 违约金额<span> {{ dialogData.data[dialogData.type] }}</span>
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
      />
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        columns: [
          {
            label: '应收月份',
            prop: 'receivableDate',
            showOverflowTooltip: true,
          },
          {
            label: '基本费',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '开始时间',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '终止时间',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约天数',
            prop: 'penalDayNumber',
            showOverflowTooltip: true,
          },
          {
            label: '违约金额',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '减免金额',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '实际应缴',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '状态',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        isLoading: false,
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.getTableList();
          }
        },
      },
    },
    methods: {
      async getTableList() {
        this.isLoading = true;
        const { data } = await Api.baseApi({ ...this.dialogData.data }, this.dialogData.type);
        this.tableData = data;
        this.isLoading = false;
      },
    },
  };
</script>
