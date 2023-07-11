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

    <el-button
      type="primary"
      icon="el-icon-plus"
      style="margin-bottom: 10px"
      v-permission="'CREATE'"
      @click="$router.push(`${$route.path}/detail/add`)"
      >新建</el-button
    >
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { SET_SEARCH_KEYS } from '@/store/mutation-types/common';
  import { useProject } from '@/hooks/event/useProject';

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
      'keywords.contractStatus': {
        handler(val) {
          if (val) {
            this.curTab =
              this.statistData?.length > 0 && this.statistData.map((i) => i.contractStatus).includes(val) ? val : 'ALL';
          } else {
            this.$set(this.keywords, 'contractStatus', this.curTab === 'ALL' ? null : this.curTab);
          }
          this.$emit('changeForm', {
            data: { contractStatus: val || (this.curTab === 'ALL' ? null : this.curTab) },
            noInitParams: this.curTab === 'ALL' ? {} : { contractStatus: this.curTab },
          });
        },
      },
      '$route.query.contractStatus': {
        handler(val) {
          if (!val) {
            // 点击左侧菜单时会重置地址栏参数，通过跳转保证地址栏参数不变
            this.$router.replace({
              query: {
                contractStatus: this.curTab,
              },
            });
          }
        },
      },
      curTab(val) {
        if (this.statistData.length > 0 && this.statistData.find((v) => v.contractStatus === val)) {
          // 切换tab时修改地址栏参数
          this.$router.replace({
            query: {
              contractStatus: val,
            },
          });
        }
      },
    },
    methods: {
      ...mapActions('statistics', ['getStatisticData']),
      ...mapActions('table', ['getTableData']),
      // 设置contractStatus为默认参数，并更新搜索筛选中contractStatus
      keywordsFun() {
        this.$emit('changeForm', {
          data: { contractStatus: this.curTab === 'ALL' ? null : this.curTab },
          noInitParams: this.curTab === 'ALL' ? {} : { contractStatus: this.curTab },
        });
        this.$store.dispatch(`common/defaultQuery`, {
          contractStatus: this.curTab === 'ALL' ? null : this.curTab,
          projectId: useProject().projectId,
        });
      },
      tabClick() {
        this.keywordsFun();
        this.getTable();
        this.getStatisticData();
      },
      getTable() {
        // 后端接口中contractStatus条件为空报错，传null
        this.$set(this.keywords, 'contractStatus', this.curTab === 'ALL' ? null : this.curTab);
        this.getTableData(this.keywords);
      },
    },
    async created() {
      // 这里的逻辑是得先请求getStatisticData获取tab列表，再根据tab列表第一个获取table数据，tab列表和搜索筛选中contractStatus联动
      await this.getStatisticData({ params: { projectId: useProject().projectId } });
      this.curTab = this.$route.query.contractStatus || Object.values(this.statistData)[0].contractStatus;
      this.keywordsFun();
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
  .operate-button {
    margin-bottom: 0;
  }
</style>
