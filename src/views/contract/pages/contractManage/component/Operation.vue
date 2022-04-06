<template>
  <div class="operate-button">
    <el-tabs v-model="curTab" type="card" @tab-click="tabClick">
      <el-tab-pane
        v-for="({ contractStatusText, contractStatus, total }, index) in statistData"
        :key="index"
        :label="contractStatusText"
        :name="contractStatus"
      >
        <div slot="label">
          {{ contractStatusText }}<span class="tabTotalCount" v-if="contractStatus === 'RENEWING'">{{ total }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>

    <el-button type="primary" style="margin-bottom: 10px" @click="$router.push(`${$route.path}/detail/add`)">+ 新建</el-button>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { SET_SEARCH_KEYS } from '@/store/mutation-types/common';
  // import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'Operation',
    data() {
      return {
        curTab: '0',
      };
    },
    props: {
      formData: {
        default: () => {},
      },
    },
    computed: {
      ...mapState({
        statistData: (state) => state.statistics.statistData,
      }),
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
      statistData(val) {
        if (this.curTab === '0') this.curTab = Object.values(val)[0].contractStatus;
      },
      'keywords.contractStatus': {
        handler(val) {
          if (val) {
            this.curTab = this.statistData.map((i) => i.contractStatus).includes(val) ? val : 'ALL';
          }
        },
      },
      '$route.query.contractStatus': {
        handler(val) {
          if (!val) {
            this.init();
          }
        },
      },
    },
    methods: {
      ...mapActions('statistics', ['getStatisticData']),
      ...mapActions('table', ['getTableData']),
      tabClick(tab) {
        this.$emit('changeForm', { contractStatus: tab.name === 'ALL' ? null : tab.name });
        this.getTable();
        // delete this.keywords.contractStatus;
        this.getStatisticData();
        this.$router.replace({
          query: {
            contractStatus: tab.name,
          },
        });
      },
      getTable() {
        // 后端接口中contractStatus条件为空报错，传null
        this.keywords.contractStatus = this.curTab === 'ALL' ? null : this.curTab;
        this.getTableData(this.keywords);
      },
      async init() {
        // 这里的逻辑是得先请求getStatisticData获取tab列表，再根据tab列表第一个获取table数据，tab列表和搜索筛选中contractStatus联动
        // const { projectId } = await useProject();
        // this.keywords.projectId = projectId;
        this.curTab = this.$route.query.contractStatus || '0';
        await this.getStatisticData();
        this.getTable();
        this.$emit('changeForm', { contractStatus: this.curTab === 'ALL' ? null : this.curTab });
      },
    },
    created() {
      this.init();
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .el-tabs__item {
    background: #f3f6fb;
    &.is-active {
      background: #fff;
    }
  }
  .tabTotalCount {
    padding: 3px 6px;
    margin-left: 4px;
    background: #f55023;
    color: #fff;
    border-radius: 20px;
    font-size: 12px;
  }
  .operate-button {
    margin-bottom: 0;
  }
</style>
