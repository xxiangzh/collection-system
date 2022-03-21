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
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'Operation',
    props: ['searchRef'],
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
    },
    watch: {
      statistData(arr) {
        arr.forEach((item) => {
          if (Object.prototype.hasOwnProperty.call(this.tabArr, item.checkStatusTag)) {
            this.$set(this.tabArr[item.checkStatusTag], 'total', item.total);
          }
        });
      },
    },
    async created() {
      this.tabArr = await useDictionary('APPRST');
      this.curTab = Object.values(this.tabArr)[0].value;
      this.$store.dispatch(`common/defaultQuery`, { checkStatusTag: this.curTab });
    },
    methods: {
      tabClick() {
        this.$store.dispatch(`common/defaultQuery`, { checkStatusTag: this.curTab });
        useSearch({ ...this.searchRef.formData.data, checkStatusTag: this.curTab });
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
