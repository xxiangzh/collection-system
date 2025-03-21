<template>
  <div class="table">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      <p v-for="(item, index) in statistData" :key="index" class="statist">
        {{ item ? item.statusText : '' }} <span>{{ item && item.total ? item.total : 0 }}</span> 封<i
          v-if="index !== statistData.length - 1"
          >，</i
        >
      </p>
    </div>
    <elm-vxe-table
      v-loading="isLoading"
      border
      max-height="600"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="true"
      row-key="id"
      @pageChange="getTableData"
      @selection-change="handleSelectRow"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        statistData: (state) => state.statistics.statistData,
        isLoading: (state) => state.common.isLoading,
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
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 200,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                update: (
                  <el-button type="text" on-click={() => this.$emit('action', 'edit', row)}>
                    修改
                  </el-button>
                ),
                waybillNo: (
                  <el-button type="text" on-click={() => this.$emit('action', 'waybillNo', row)}>
                    运单号
                  </el-button>
                ),
                // upload: (
                //   <el-button type="text" on-click={() => this.$emit('action', 'upload', row)}>
                //     上传附件
                //   </el-button>
                // ),
                // trackWaybill: (
                //   <el-button type="text" on-click={() => this.$emit('action', 'trackWaybill', row)}>
                //     查询运单状态
                //   </el-button>
                // ),
                generate: (
                  <el-button type="text" on-click={() => this.$emit('action', 'generate', row)}>
                    生成律师函
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
      };
    },
    watch: {
      tableData() {
        this.$emit('action', 'select', []);
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleSelectRow(selection) {
        this.$emit('action', 'select', selection);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .statist {
    display: inline;
  }
  ::v-deep .el-dropdown-link {
    cursor: pointer;
    color: #2d73da;
  }
  ::v-deep .el-icon-arrow-down {
    font-size: 12px;
  }
</style>
