<template>
  <div class="table">
    <ApproveAlert :codes="['ADD_PRODUCT', 'UPDATE_PRODUCT']"></ApproveAlert>
    <elm-vxe-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :row-key="(row) => (row.categoryId ? `${row.categoryId}-${row.id}` : `${row.id}`)"
      :tree-props="{ children: 'feeProductDetailsVOS' }"
      default-expand-all
      ref="table"
      v-loading="isLoading"
      max-height="633px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';
  import { childTableTranslators } from '../service/translators.js';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) =>
          state.table.tableData.map((item) => ({
            ...item,
            feeProductDetailsVOS: childTableTranslators(item.feeProductDetailsVOS, {}),
          })),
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
    watch: {
      tableData() {
        this.$nextTick(() => {
          this.$refs.table?.$refs.elmTable?.setAllTreeExpand?.(true);
        });
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 245,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                detail: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', !row.categoryId ? 'detail' : 'childDetail', row)}
                  >
                    查看
                  </el-button>
                ),
                update: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', !row.categoryId ? 'edit' : 'childEdit', row)}
                    disabled={row.isFixed || (row.categoryId && row.state === 0)}
                  >
                    修改
                  </el-button>
                ),
                createProduct: !row.categoryId ? (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'createChild', row)}
                    disabled={row.state === 0}
                  >
                    新建收费项
                  </el-button>
                ) : null,
                priceVersion: row.categoryId ? (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'priceVersion', row)}>
                    收费项版本
                  </el-button>
                ) : null,
                linkData: row.categoryId ? (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'linkData', row)}>
                    关联信息
                  </el-button>
                ) : null,
                delete: row.categoryId ? (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'childDelete', row)}
                    disabled={row.state === 0}
                  >
                    删除
                  </el-button>
                ) : null,
                enable: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'enable', row)}>
                    {row.state === 0 ? '取消封存' : '封存'}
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
