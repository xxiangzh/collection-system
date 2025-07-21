<template>
  <div class="operate-button">
    <el-tabs v-model="curTab" class="tabs-line" @tab-click="tabClick">
      <el-tab-pane v-for="item in tabList" :key="item.label" :label="item.label" :name="item.label">
        <div slot="label">
          {{ item.label }}<span class="tabTotalCount" v-if="item.key">{{ statistData[item.key] || 0 }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>
    <!-- {
          name: '批量平账',
          type: 'primary',
          permission: 'BATCH_ALLOC',
          click: () => handleAction('batchAlloc'),
        }, -->
    <elm-buttons
      class="mt-15 mb-15"
      :groupOptions="{}"
      :buttons="[
        {
          name: '同步',
          type: 'primary',
          permission: 'HAND_SYNC',
          click: () => handleAction('handSync'),
        },
        {
          name: '自动平账',
          type: 'primary',
          permission: 'AUTO_ALLOC',
          click: () => handleAction('autoAlloc'),
        },
        {
          name: '批量删除',
          permission: 'BATCH_DELETE',
          click: () => handleAction('batchDelete'),
        },
        {
          name: '下载导入模板',
          click: () => {
            exportTemplate();
          },
          permission: 'DOWNLOAD',
          group: 'download',
        },
        { name: '导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleUpload({ file }) },
        {
          name: '导出',
          permission: 'EXPORT',
          click: () => {
            exportFile();
          },
          group: 'export',
        },
        {
          name: '导出平账明细流水',
          permission: 'EXPORT_BATCH',
          click: () => handleAction('exportBatch'),
          group: 'export',
        },
        {
          name: '导出平账明细汇总',
          permission: 'EXPORT_SUM',
          click: () => handleAction('exportSum'),
          group: 'export',
        },
      ]"
    >
    </elm-buttons>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { SET_SEARCH_KEYS } from '@/store/mutation-types/common';
  import api from '../service/api';

  export default {
    name: 'Operation',
    props: {
      data: {
        type: Object,
        default: () => ({}),
      },
    },

    data() {
      return {
        curTab: '全部流水',
        statistData: {},
      };
    },
    computed: {
      tabList() {
        return [
          { label: '全部流水', value: null, key: 'totalCount' },
          { label: '未平账', value: 'NOT', key: 'notAllocCount' },
          { label: '部分平账', value: 'PART', key: 'partAllocCount' },
          { label: '已平账', value: 'ALL', key: 'allAllocCount' },
        ];
      },
      keywords: {
        get() {
          return this.$store.state.common.keywords;
        },
        set(value) {
          this.$store.commit(`common/${SET_SEARCH_KEYS}`, value);
        },
      },
    },
    watch: {
      tabList() {
        if (!this.tabList.find((item) => item.label === this.curTab)) {
          this.curTab = this.tabList[0].label;
          this.keywordsFun();
        }
      },
      curTab() {
        this.$router.replace({
          query: {
            ...this.$route.query,
            curTab: this.curTab,
          },
        });
      },
    },
    activated() {
      this.$router.replace({
        query: {
          ...this.$route.query,
          curTab: this.curTab,
        },
      });
    },
    methods: {
      ...mapActions('upload', ['exportFile', 'exportTemplate', 'upload']),
      ...mapActions('table', ['getTableData']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
      async handleUpload({ file }) {
        await this.upload({ file });
        this.$emit('refreshTable');
      },
      keywordsFun() {
        const allocStateList = [this.tabList.find((item) => item.label === this.curTab)?.value].filter(Boolean);
        // eslint-disable-next-line vue/no-mutating-props
        this.data.allocStateList = allocStateList;
        this.$set(this.keywords, 'allocStateList', allocStateList);
      },
      tabClick() {
        this.keywordsFun();
        this.$nextTick(() => {
          this.$store.dispatch(`common/defaultQuery`, { pageNo: 1 });
          this.$emit('refreshTable');
        });
      },
      async getStatsCount() {
        const { data } = await api.baseApi({ ...this.keywords, allocStateList: undefined }, 'statsCount');
        this.statistData = data;
      },
    },
    created() {
      const { curTab } = this.$route.query;
      if (this.tabList.find((item) => item.label === curTab)) {
        this.curTab = curTab;
      }
      this.keywordsFun();
    },
  };
</script>
<style scoped lang="scss">
  .tabTotalCount {
    padding: 3px 6px;
    margin-left: 4px;
    background: #f55023;
    color: #fff;
    border-radius: 20px;
    font-size: 12px;
  }
</style>
