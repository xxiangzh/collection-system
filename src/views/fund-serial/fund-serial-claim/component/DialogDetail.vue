<template>
  <div>
    <el-dialog
      title="认领明细"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="95%"
      top="40px"
      v-loading="loading"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div style="display: flex; justify-content: space-between">
        <elm-form
          :ref-obj.sync="searchFormData.ref"
          :data="searchFormData.data"
          :rules="searchFormData.rules"
          :field-list="searchFormData.fieldList"
          :btnList="searchFormData.btnList"
          :list-type-info="listTypeInfo"
          @handleEvent="handleEvent"
          @handleClick="handleClick"
          label-width="80px"
          inline
        >
        </elm-form>

        <div class="operate-button">
          <elm-buttons
            :groupOptions="{}"
            :buttons="[
              {
                name: '批量取消',
                type: 'primary',
                permission: 'BATCH_CANCEL',
                click: () => {
                  batchCancelClaim();
                },
              },
            ]"
          >
          </elm-buttons>
        </div>
      </div>

      <elm-vxe-table
        ref="tableRef"
        border
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        :max-height="500"
        @pageChange="getTableData"
        show-summary
        :summary-method="getSummaries"
        @selection-change="(val) => (selectedRows = val)"
        class="mb-15"
      />
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { SEARCH_FIELD_LIST_DETAIL } from '../constant/searchFields';
  import { COLUMNS_DETAIL } from '../constant/columns';
  import api from '../service/api';
  // import { getProjectAssign } from '../service/interactors';
  // import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'DialogPaymentClaim',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        columns: [
          {
            type: 'selection',
            width: '40px',
            selectable: (row) => row.serialClaimState === 0,
          },
          ...COLUMNS_DETAIL,
          {
            label: '操作',
            width: 80,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                cancelClaim: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.cancelClaim(row)}
                    disabled={row.serialClaimState !== 0}
                  >
                    取消认领
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
        tableData: [],
        selectedRows: [],
        form: {},
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_DETAIL,
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: {
          reconTranTypeList: [
            { label: '退款', value: 'OUT' },
            { label: '收款', value: 'IN' },
            { label: '付款', value: 'PAY' },
          ], // 交易类型
        },
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 100,
        },
      };
    },
    created() {
      this.init();
    },
    computed: {},
    watch: {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // const projectList = await getProjectAssign(this.updateRow);
        // this.listTypeInfo = {
        //   ...this.listTypeInfo,
        //   projectList,
        // };
        await this.getTableData();
      },
      async getTableData() {
        // const { projectIdList } = this.searchFormData.data;
        // const { projectId } = useProject();
        const { data } = await api.baseApi(
          {
            ...this.params,
            ...this.searchFormData.data,
            // projectIdList: projectIdList?.length > 0 ? projectIdList : this.listTypeInfo.projectList?.map((i) => i.value),
            // projectIdList: [projectId],
            // fundId: this.updateRow.id,
            claimAllocId: this.updateRow.claimAllocId,
          },
          'getClaimDetailList'
        );
        this.tableData = data?.records ?? [];
        this.total = data?.total ?? 0;
        this.$refs.tableRef.clearSelection();
      },
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
            sums[index] = '总计';
            return;
          }
          if (['amount', 'fee', 'claimFee'].includes(column.property)) {
            const values = data.map((item) => Number(item[column.property]));
            sums[index] = values
              .reduce((prev, curr) => {
                return prev.plus(curr || 0);
              }, this.Big(0))
              .toNumber();
          }
        });

        return sums;
      },
      // eslint-disable-next-line no-unused-vars
      async handleEvent(evName, val) {
        switch (evName) {
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            await this.getTableData();
            break;
          case 'cancel':
            this.$emit('input', false);
            this.$emit('refreshTable');
            break;
          default:
            break;
        }
      },
      async cancelClaim(row) {
        this.$confirm('您确定要取消认领吗?', '确认', {
          dangerouslyUseHTMLString: true,
          confirmButtonText: '取消认领',
          cancelButtonText: '再想想',
          customClass: 'danger-msg small-btn',
        })
          .then(async () => {
            this.loading = true;
            try {
              await this.existAccounting([row.serialNo]);
              await api.baseApi({ ...row, fundId: this.updateRow.id, claimAllocId: this.updateRow.claimAllocId }, 'cancelClaim');
              this.$message.success('操作成功');
              this.getTableData();
            } catch (error) {
              console.log(error);
            } finally {
              this.loading = false;
            }
          })
          .catch(() => {});
      },
      batchCancelClaim() {
        if (!this.selectedRows.length) {
          this.$message.warning('请选择需要操作的数据');
          return;
        }
        this.$confirm('您确定要批量取消认领吗?', '确认', {
          dangerouslyUseHTMLString: true,
          confirmButtonText: '取消认领',
          cancelButtonText: '再想想',
          customClass: 'danger-msg small-btn',
        })
          .then(async () => {
            this.loading = true;
            try {
              await this.existAccounting(this.selectedRows.map((item) => item.serialNo));
              await api.baseApi({ idList: this.selectedRows.map((item) => item.id) }, 'batchCancelClaim');
              this.$message.success('操作成功');
              this.getTableData();
            } catch (error) {
              console.log(error);
            } finally {
              this.loading = false;
            }
          })
          .catch(() => {});
      },
      async existAccounting(serialNoList) {
        const { data } = await api.baseApi({ serialNoList }, 'existAccounting');
        if (data?.length > 0) {
          await new Promise((resolve, reject) => {
            this.$alert(
              `该收款（支付单号${serialNoList.join(',')}）已经生成凭证，不能取消，如需取消请联系会计作废/删除凭证方可取消认领！`,
              '提示',
              {
                confirmButtonText: '知道了',
                callback: () => {
                  reject(new Error('操作终止'));
                },
              }
            );
          });
        }
      },
    },
  };
</script>

<style lang="scss" scoped></style>
