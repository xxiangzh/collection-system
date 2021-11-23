<template>
  <div class="operate-button">
    <el-tabs v-model="curTab" type="card" @tab-click="pageRefresh({ ...params, checkStatus: curTab })">
      <el-tab-pane v-for="{ label, value, total } in tabArr" :key="value" :label="label" :name="value">
        <div slot="label">
          {{ label }}<span class="tabTotalCount">{{ total || 0 }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { pageRefresh } from '@/views/contract/service/interactors';

  export default {
    name: 'Operation',
    data() {
      return {
        curTab: 'waiting',
        tabArr: {},
      };
    },
    computed: {
      ...mapState({
        statistData: (state) => state.statistics.statistData,
        params: (state) => state.common.tableQuery,
      }),
    },
    watch: {
      statistData(arr) {
        arr.forEach((item) => {
          if (Object.prototype.hasOwnProperty.call(this.tabArr, 'item.queryStatus')) {
            this.$set(this.tabArr[item.queryStatus], 'total', item.total);
          }
        });
      },
    },
    async created() {
      this.tabArr = await useDictionary('APPRST');
      this.curTab = Object.values(this.tabArr)[0].value;
    },
    methods: { pageRefresh },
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
</style>
