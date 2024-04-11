<template>
  <div class="monthItem">
    <div style="display: flex">
      <div class="tableTitle">自动月结时间</div>
      <elm-table class="monthTable" border :columns="columns" :data="[row]" style="flex: 1" />
    </div>
    <div class="projectTitle">适用物业项目</div>
    <div style="display: flex; flex-wrap: wrap">
      <div class="projectItem" v-for="item in row.projectInfos" :key="item.id">{{ item.projectName }}</div>
    </div>
  </div>
</template>

<script>
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'MonthItem',
    props: {
      row: {
        type: Object,
        default: () => {
          return {};
        },
      },
    },
    data() {
      return {
        columns: COLUMNS,
      };
    },
    created() {
      console.log(this.row);
    },
  };
</script>

<style lang="scss" scoped>
  .monthItem {
    line-height: 27px;
  }
  .projectTitle {
    font-size: 16px;
    font-weight: bold;
    color: $--color-text-primary;
    margin: 10px 0;
  }
  .projectItem {
    padding: 4px 15px;
    background: #f3f4f6;
    color: $--color-text-primary;
    font-size: 14px;
    margin: 0 10px 10px 0;
  }
  .tableTitle {
    font-size: 16px;
    font-weight: bold;
    color: $--color-text-primary;
    white-space: nowrap;
    padding: 0 22px;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px solid #ebeef5;
    border-right: none;
  }
  .monthTable::v-deep .el-table .cell > div {
    line-height: 14px;
    > span {
      display: block;
      margin-bottom: 4px;
    }
  }
</style>
