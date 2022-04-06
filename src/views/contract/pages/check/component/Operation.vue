<template>
  <div class="operate-button">
    <el-tabs v-model="curTab" type="card" @tab-click="tabClick">
      <el-tab-pane
        v-for="{ checkStatusTagText, checkStatusTag, total } in tabArr"
        :key="checkStatusTag"
        :label="checkStatusTagText"
        :name="checkStatusTag"
      >
        <div slot="label">
          {{ checkStatusTagText }}<span class="tabTotalCount" v-if="checkStatusTag === 'NOAPPROVE'">{{ total || 0 }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'Operation',
    props: ['searchRef'],
    data() {
      return {
        curTab: '',
        tabArr: [],
      };
    },
    computed: {
      ...mapState({
        statistData: (state) => state.statistics.statistData,
      }),
    },
    async created() {
      await this.getStatisticData();
      this.tabArr = this.statistData;
      this.init();
    },
    watch: {
      '$route.query.checkStatusTag': {
        handler(val) {
          if (!val) {
            this.init();
          }
        },
      },
    },
    methods: {
      ...mapActions('statistics', ['getStatisticData']),
      init() {
        this.curTab = this.$route.query.checkStatusTag || Object.values(this.statistData)[0].checkStatusTag;
        this.$store.dispatch(`common/defaultQuery`, { checkStatusTag: this.curTab });
        useSearch();
      },
      tabClick() {
        this.$store.dispatch(`common/defaultQuery`, { checkStatusTag: this.curTab });
        useSearch({ ...this.searchRef.formData.data, checkStatusTag: this.curTab });
        this.$router.replace({
          query: {
            checkStatusTag: this.curTab,
          },
        });
      },
    },
  };
</script>

<style lang="scss" scoped>
  .tabTotalCount {
    padding: 3px 6px;
    margin-left: 4px;
    background: #f55023;
    color: #fff;
    border-radius: 20px;
    font-size: 12px;
  }
  ::v-deep .el-tabs__item {
    background: #f3f6fb;
    &.is-active {
      background: #fff;
    }
  }
  .operate-button {
    margin-bottom: 0;
  }
</style>
