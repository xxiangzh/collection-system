<template>
  <div class="operate-button">
    <el-tabs v-model="curTab" type="card" @tab-click="tabClick">
      <el-tab-pane
        v-for="({ queryStatusText, queryStatus, total }, index) in statistData"
        :key="index"
        :label="queryStatusText"
        :name="queryStatus"
      >
        <div slot="label">
          {{ queryStatusText }}<span class="tabTotalCount">{{ total }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>

    <el-button type="primary" style="margin-bottom: 10px" @click="$router.push(`${$route.path}/detail/add`)">+ 新建</el-button>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'Operation',
    data() {
      return {
        curTab: '0',
      };
    },
    computed: {
      ...mapState({
        statistData: (state) => state.statistics.statistData,
      }),
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
    },
    watch: {
      statistData(val) {
        if (this.curTab === '0') this.curTab = Object.values(val)[0].queryStatus;
      },
    },
    methods: {
      ...mapActions('statistics', ['getStatisticData']),
      ...mapActions('table', ['getTableData']),
      tabClick() {
        this.getTable();
        this.getStatisticData();
      },
      getTable() {
        delete this.params.contractStatus;
        this.params = this.curTab === 'ALL' ? { ...this.params } : { ...this.params, contractStatus: this.curTab };
        this.$emit('getOperaData', this.params)
        this.getTableData(this.params);
      },
    },
    async created() {
      this.params = QUERY_DATA;
      await this.getStatisticData();
      const { projectId } = await useProject()
      // this.params.projectId = projectId
      this.getTable();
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
</style>
