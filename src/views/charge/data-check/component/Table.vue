<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      ref="tableRef"
      border
      :columns="columns"
      :data="tableData"
      :max-height="tableHeight"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      @selection-change="handleSelectRow"
    />
  </div>
</template>

<script lang="jsx">
  // import { mapActions } from 'vuex';
  // import { fetch } from '../service/interactors';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    props: {
      checkResult: {
        type: Object,
        default: () => ({}),
      },
      isLoading: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
      tableHeight() {
        return this.$store.state.table.isExpand ? '610px' : '660px';
      },
    },
    watch: {
      checkResult: {
        handler(newVal) {
          if (newVal?.type === 'checking') {
            this.tableData.map((item) => {
              item.state = '4';
              return item;
            });
            return;
          }
          Object.keys(newVal).forEach((key) => {
            this.tableData.map((item) => {
              if (item.id === key) {
                item.state = newVal[key].state ? '1' : '2';
                item.errorDetails = newVal[key].errorDetails;
              }
              return item;
            });
          });
        },
        deep: true,
      },
    },
    data() {
      return {
        columns: COLUMNS,
        tableData: [
          {
            id: '01',
            state: '3', // 1 通过 2 不通过，3未知状态，4检验中
            content: '单据.应收款=单据.（实收基本费+实收往月欠费+实收上月欠费+本次违约金+新增往月违约金+往月违约金）',
            errorDetails: '',
          },
          {
            id: '02',
            state: '3',
            content: '逻辑错误：有预收款却又有欠款（基本费欠款）',
            errorDetails: '',
          },
          {
            id: '03',
            state: '3',
            content: '应收款实收=∑收费明细实收',
            errorDetails: '',
          },
          {
            id: '04',
            state: '3',
            content: '应收款实收本次违约金∑收据收费项目本次违约金',
            errorDetails: '',
          },
          {
            id: '05',
            state: '3',
            content: '因收款后调整应收款出现逻辑错误的项目（累计实收应收）',
            errorDetails: '',
          },
          {
            id: '06',
            state: '3',
            content: '应收明细基本费=业主抄表基本费',
            errorDetails: '',
          },
          {
            id: '07',
            state: '3',
            content: '收费实收金额=收费明细实收',
            errorDetails: '',
          },
          {
            id: '08',
            state: '3',
            content: '收款流水列表页面金额=详情页面金额',
            errorDetails: '',
          },
          {
            id: '09',
            state: '3',
            content: '应收总览页面欠费金额=收费详情页面未收金额',
            errorDetails: '',
          },
          {
            id: '10',
            state: '3',
            content: '应收总览预收余额=详情页面流水金额计算的余额',
            errorDetails: '',
          },
        ],
        // isLoading: false,
      };
    },
    mounted() {
      this.$refs.tableRef.toggleAllSelection();
    },
    methods: {
      handleSelectRow(selection) {
        this.selectedRow = selection;
        this.$emit('action', this.selectedRow);
      },
    },
  };
</script>
