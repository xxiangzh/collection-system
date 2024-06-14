<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      border
      :columns="columns"
      :data="showType === 'dialog' ? tTable : tableData"
      :total="showType === 'dialog' ? tTotal : total"
      :listQuery="showType === 'dialog' ? tParams : params"
      @update:listQuery="(val) => (showType === 'dialog' ? (tParams = val) : (params = val))"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="tableHeight"
      @pageChange="pageChange"
    />
  </div>
</template>

<script lang="jsx">
  import { Image } from 'element-ui';
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  // import { COLUMNS } from '../constant/columns';
  import dialogPageMixins from '@/mixins/dialogPageMixins';

  export default {
    name: 'PageTable',
    mixins: [dialogPageMixins],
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
      tableHeight() {
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
    },
    data() {
      return {
        columns: [
          {
            label: '物业项目',
            prop: 'projectName',
            minWidth: '120px',
            showOverflowTooltip: true,
          },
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
            label: '操作',
            width: '120px',
            render: (h, { row }) => {
              const BTN_ARR = {
                update: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'edit', row)}
                    /* disabled={row.createType === 2} */
                  >
                    编辑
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
      async pageChange() {
        this?.showType === 'dialog' ? await this.tPageChange() : await this.getTableData();
      },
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
