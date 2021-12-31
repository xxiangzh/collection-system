<template>
  <div class="operate-button">
    <el-tabs
      v-model="curTab"
      type="card"
      @tab-click="
        params = { ...params, checkStatus: curTab };
        useSearch(params);
      "
    >
      <el-tab-pane v-for="{ label, value, total } in tabArr" :key="value" :label="label" :name="value">
        <div slot="label">
          {{ label }}<span class="tabTotalCount" v-if="value === 'NOAPPROVE'">{{ total || 0 }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'Operation',
    data() {
      return {
        curTab: '',
        tabArr: {},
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
      statistData(arr) {
        arr.forEach((item) => {
          if (Object.prototype.hasOwnProperty.call(this.tabArr, item.queryStatus)) {
            this.$set(this.tabArr[item.queryStatus], 'total', item.total);
          }
        });
      },
    },
    async created() {
      this.tabArr = await useDictionary('APPRST');
      const { projectId } = await useProject();
      this.curTab = Object.values(this.tabArr)[0].value;
      this.params = { ...QUERY_DATA, checkStatus: this.curTab, projectId };
      // useSearch(this.params);
    },
    methods: { useSearch },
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
