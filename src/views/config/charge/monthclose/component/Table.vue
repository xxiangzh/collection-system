<template>
  <div class="table" v-loading="isLoading">
    <div class="div-section" v-for="row in tableData" :key="row.id">
      <el-collapse v-model="activeNames">
        <el-collapse-item :name="row.id">
          <template slot="title">
            <div class="collapse-title">
              <div>{{ row.templateName }}</div>
              <div class="collapse-title-btn">
                <div
                  v-permission="'ENABLE'"
                  @click.stop.prevent
                  style="display: flex; justify-content: center; align-items: center"
                >
                  <span style="margin-right: 10px">{{ row.isEnabled ? '启用' : '禁用' }}</span>
                  <el-switch v-model="row.isEnabled" @change="(val) => $emit('action', 'enable', row, val)" style="zoom: 0.9" />
                </div>
                <el-divider direction="vertical" />
                <i
                  v-permission="'UPDATE'"
                  class="el-icon-edit"
                  @click.stop="$emit('action', 'update', row)"
                  style="margin-right: 10px"
                />
                <i v-permission="'DELETE'" class="el-icon-delete" @click.stop="$emit('action', 'del', row)" />
              </div>
            </div>
          </template>
          <div style="padding: 15px 15px 0 15px">
            <div style="display: flex">
              <div class="tableTitle">自动月结时间</div>
              <elm-table border :columns="columns" :data="[row]" style="flex: 1" />
            </div>
            <div class="projectTitle">适用物业项目</div>
            <div style="display: flex; flex-wrap: wrap">
              <div class="projectItem" v-for="item in row.projectInfos" :key="item.id">{{ item.projectName }}</div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
      }),
    },
    data() {
      return {
        activeNames: [],
        columns: COLUMNS,
      };
    },
    watch: {
      tableData(val) {
        this.activeNames = val.map((item) => item.id);
      },
    },
  };
</script>
<style lang="scss" scoped>
  $titlePadding: 15px;
  $titleFontSize: 18px;
  .title-style {
    font-size: $titleFontSize;
    font-weight: bold;
    color: $--color-text-primary;
    line-height: 50px;
  }
  ::v-deep .el-collapse-item__header {
    @extend .title-style;
    padding-left: $titlePadding;
    border-bottom: 1px solid #eee;
  }
  ::v-deep .div-section {
    margin-top: 20px;
    background: white;
  }
  .collapse-title {
    display: flex;
    width: 100%;
    justify-content: space-between;
    padding-right: 15px;
    align-items: center;

    .collapse-title-btn {
      display: flex;
      align-items: center;
      font-size: 14px;
      font-weight: normal;
      color: #5d5f64;
    }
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
</style>
