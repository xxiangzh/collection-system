<template>
  <div class="operate-button">
    <el-tabs v-model="curTab" type="card" @tab-click="tabClick">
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
  import { SET_SEARCH_KEYS } from '@/store/mutation-types/common';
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
      this.curTab = Object.values(this.tabArr)[0].value;
    },
    methods: {
      tabClick() {
        this.$emit('changeForm', { checkStatus: this.curTab });
        useSearch({ ...this.keywords, checkStatus: this.curTab });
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
