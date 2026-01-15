<template>
  <div class="operate-button">
    <el-tabs v-model="curTab" class="tabs-line" @tab-click="tabClick">
      <el-tab-pane v-for="item in tabList" :key="item.label" :label="item.label" :name="item.label">
        <div slot="label">
          {{ item.label }}<span class="tabTotalCount" v-if="item.key">{{ statistData[item.key] || 0 }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量复核',
          type: 'primary',
          permission: 'BATCH_AUDIT',
          click: () => handleAction('batchAudit'),
        },
        {
          name: '跳月强制复核',
          type: 'primary',
          permission: 'BATCH_SKIP_FORCE_AUDIT',
          disabled: data.meterType !== 1,
          click: () => handleAction('batchSkipForceAudit'),
        },
        {
          name: '导出',
          permission: 'EXPORT',
          click: () => {
            exportFile();
          },
          group: 'export',
        },
      ]"
    >
    </elm-buttons>
  </div>
</template>

<script>
  import { mapActions, mapState } from 'vuex';
  import { SET_SEARCH_KEYS } from '@/store/mutation-types/common';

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
        curTab: '全部',
      };
    },
    computed: {
      ...mapState({
        statistData: (state) => state.statistics.statistData,
      }),
      tabList() {
        return this.data.meterType === 1 || this.data.meterType === 4
          ? [
              { label: '全部', value: null },
              { label: '待复核', value: 0, key: 'waitCheckCount' },
              { label: '反冲待复核', value: 3, key: 'againWaitCheckCount' },
              { label: '待生成应收', value: 1 },
              { label: '已生成应收', value: 2 },
              { label: '未抄表', value: -1 },
            ]
          : [
              { label: '全部', value: null },
              { label: '待复核', value: 0, key: 'waitCheckCount' },
              { label: '已完成', value: 4 },
              { label: '未抄表', value: -1 },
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
      ...mapActions('upload', ['exportFile']),
      ...mapActions('table', ['getTableData']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
      keywordsFun() {
        const state = this.tabList.find((item) => item.label === this.curTab)?.value;
        // eslint-disable-next-line vue/no-mutating-props
        this.data.state = state;
        this.$set(this.keywords, 'state', state);
      },
      tabClick() {
        this.keywordsFun();
        this.$nextTick(() => {
          this.$store.dispatch(`common/defaultQuery`, { pageNo: 1 });
          this.getTableData();
        });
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
  ::v-deep.el-tabs {
    margin: -10px -15px 15px -15px;
    border-top: 1px solid #eee;
    padding-left: 15px;
    border-bottom: 1px solid #eee;
    .el-tabs__nav-wrap::after {
      display: none;
    }
  }
</style>
