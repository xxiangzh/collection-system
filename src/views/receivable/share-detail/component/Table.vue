<!--
 * @Author: wyf
 * @Date: 2021-10-12 10:56:36
 * @LastEditTime: 2022-12-13 17:33:57
 * @LastEditors: caihuijie
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Table.vue
-->
<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      分摊明细 <span>{{ total || 0 }}</span> 条
    </div> -->
    <elm-vxe-table
      ref="table"
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      row-key="shareMonthId"
      @pageChange="getTableList"
      @selection-change="handleSelect"
      max-height="580px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  // import ElmBadge from '@/components/Elm-badge/index.vue';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';
  import { fetch } from '../service/interactors';

  export default {
    name: 'PageTable',
    props: {
      currentTab: {
        type: String,
        default: '2',
      },
    },
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => {
          return state.table.tableData.map((el) => {
            return { ...el, isEdit: false, shareNewAmount: 0 };
          });
        },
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
      currentTab: {
        handler(val) {
          if (val === '2') {
            this.columns.push({
              label: '操作',
              width: 70,
              render: (h, { row }) => {
                const BTN_ARR = {
                  // receivable: (
                  //   <el-button type="text" size="medium" on-click={() => this.$emit('action', 'createdReceivable', row)}>
                  //     生成应收
                  //   </el-button>
                  // ),
                  delete: (
                    <el-button type="text" size="medium" on-click={() => this.$emit('action', 'delete', row)}>
                      删除
                    </el-button>
                  ),
                };
                const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
                return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
              },
            });
          } else if (val === '1') {
            this.columns = this.columns.slice(0, -1);
          }
          this.$nextTick(this.$refs.table?.$refs.elmTable?.clearSelection);
        },
        immediate: true,
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '分摊金额',
            width: 150,
            render: (h, { row }) => {
              // return `${row.isUseMeter}` === '1' || `${row.completedShare}` === '1' ? (
              //   <el-button
              //     type="text"
              //     size="medium"
              //     disabled={`${row.completedShare}` === '1' && `${row.isUseMeter}` === '0'}
              //     on-click={() => this.$emit('action', 'account', row)}
              //   >
              //     {row.shareAmount}
              //   </el-button>
              // )

              // 如果是未分摊completedShare = 0界面， isUseMeter = 0未走表可以编辑（不可点击弹窗），isUseMeter = 1已走表不可编辑（可点击弹窗）
              // 如果是已分摊completedShare = 1界面， 都不可以编辑，且isUseMeter = 0 不走表，不能点击弹窗，isUseMeter = 1走表，可以点击弹窗 （待优化）
              return `${row.isUseMeter}` === '1' || `${row.completedShare}` === '1' ? (
                `${row.completedShare}` === '1' && `${row.isUseMeter}` === '0' ? (
                  <span>{row.shareAmount}</span>
                ) : (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'account', row)}>
                    {row.shareAmount}
                  </el-button>
                )
              ) : row.isEdit ? (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <el-input-number
                    value={row.shareAmount}
                    onInput={(value) => {
                      row.shareNewAmount = value;
                    }}
                    controls={false}
                    min={0}
                    precision={2}
                    style={{
                      display: 'flex',
                      flex: '0.9',
                    }}
                  ></el-input-number>
                  <i
                    class="el-icon-check pointer"
                    onClick={() => {
                      this.handleRate(row);
                    }}
                  ></i>
                  <i
                    class="el-icon-close pointer"
                    onClick={() => {
                      row.isEdit = false;
                    }}
                  ></i>
                </div>
              ) : (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      display: 'flex',
                      flex: '0.6',
                    }}
                  >
                    {row.shareAmount}
                  </span>
                  <i
                    class="el-icon-edit-outline pointer"
                    onClick={() => {
                      row.isEdit = true;
                    }}
                  ></i>
                </div>
              );
            },
          },
          {
            label: '分摊对象',
            width: 90,
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.detail}
                    on-click={() => this.$emit('action', 'object', row)}
                  >
                    查看详情
                  </el-button>
                </div>
              );
            },
          },
        ],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        this.getTableData();
      },
      handleSelect(row) {
        this.$emit('select', row);
      },
      async handleRate(row) {
        await fetch(
          {
            shareAmount: row.shareNewAmount,
            shareMonthId: row.shareMonthId,
          },
          'updateShareAmount'
        );
        row.shareAmount = this.Big(row.shareNewAmount).toNumber().toFixed(2);
        row.isEdit = false;
        this.$message.success('修改成功');
      },
    },
  };
</script>
