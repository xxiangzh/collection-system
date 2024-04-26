<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="633px"
      @pageChange="getTableData"
    />
  </div>
</template>

<script lang="jsx">
  import { Image } from 'element-ui';
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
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
    created() {
      this.getTableData();
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: 'logo',
            prop: 'address',
            minWidth: '120px',
            className: 'address',
            render: (h, { row }) => {
              const { address } = row;
              return address ? <Image src={address} preview-src-list={[address]}></Image> : <span>-</span>;
            },
          },
          {
            label: '分配物业项目',
            prop: 'allocationProjects',
            minWidth: '120px',
            render: (h, { row }) => {
              return (
                <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                  查看详情
                </el-button>
              );
            },
          },
          {
            label: '操作',
            width: '120px',
            render: (h, { row }) => {
              const BTN_ARR = {
                update: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'allocation', row)}>
                    分配物业项目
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
    methods: {
      ...mapActions('table', ['getTableData']),
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .address {
    padding: 4px 0 !important;
    .cell {
      line-height: unset;
    }
    img {
      max-height: 40px;
    }
  }
</style>
