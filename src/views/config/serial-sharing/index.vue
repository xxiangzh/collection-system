<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" @select="selectedRows = $event" />
    </div>
    <DialogAssign v-if="DialogAssignShow" v-model="DialogAssignShow" :update-row="uData" disabled isDetail />
    <no-edit-table
      ref="bailTable"
      v-if="dialogBailData.show"
      v-model="dialogBailData.show"
      :dialogData="dialogBailData"
    ></no-edit-table>
    <no-edit-table
      v-if="dialogBailDetailData.show"
      v-model="dialogBailDetailData.show"
      :dialogData="dialogBailDetailData"
    ></no-edit-table>
    <DialogAdjustBail
      v-if="dialogAdjustBailShow"
      v-model="dialogAdjustBailShow"
      :update-row="uData"
      @refreshTable="refreshBailTable"
    />
    <DialogMerchantWithdraw v-if="dialogMerchantWithdrawShow" v-model="dialogMerchantWithdrawShow" />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import NoEditTable from '@/components/NoEditTable/index.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import { COLUMNS_BAIL, COLUMNS_BAIL_DETAIL } from './constant/columns';
  import DialogAssign from '../charge/charge-set/component/DialogAssign.vue';
  import DialogAdjustBail from './component/DialogAdjustBail.vue';
  import DialogMerchantWithdraw from './component/DialogMerchantWithdraw.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      NoEditTable,
      DialogAssign,
      DialogAdjustBail,
      DialogMerchantWithdraw,
    },
    data() {
      return {
        DialogAssignShow: false,
        dialogBailData: {
          show: false,
          data: {},
        },
        dialogBailDetailData: {
          show: false,
          data: {},
        },
        uData: null,
        selectedRows: [],
        dialogAdjustBailShow: false,
        dialogMerchantWithdrawShow: false,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @cancel 作废/取消作废
       * @log 作废日志
       * @manualTransfer 手动划拨
       */
      async handleEvent(type, row) {
        switch (type) {
          case 'detail':
            this.uData = { id: row.chargeConfigId, chargeBusinessType: row.chargeBusinessType };
            this.DialogAssignShow = true;
            break;
          case 'bail':
            this.dialogBailData = {
              title: '保底金额详情',
              show: true,
              columns: [
                ...COLUMNS_BAIL,
                {
                  label: '操作',
                  width: 180,
                  fixed: 'right',
                  render: (h, { row: r }) => {
                    return (
                      <div>
                        <el-button type="text" size="medium" on-click={() => this.handleEvent('bailDetail', r)}>
                          查看流水
                        </el-button>
                        <el-button
                          type="text"
                          size="medium"
                          on-click={() => this.handleEvent('adjustBail', r)}
                          disabled={new Date(r.sharingPeriod).getMonth() !== new Date().getMonth()}
                        >
                          调整未缴金额
                        </el-button>
                      </div>
                    );
                  },
                },
              ],
              params: {
                bailSharingNo: row.bailSharingNo,
                payChannel: row.payChannel,
                projectId: row.projectId,
                sharingRuleNo: row.sharingRuleNo,
              },
              showPagination: true,
              typeName: 'config-serial-sharing-bail',
              type,
              width: '95%',
            };
            break;
          case 'bailDetail':
            this.dialogBailDetailData = {
              title: '查看流水',
              show: true,
              columns: COLUMNS_BAIL_DETAIL,
              params: {
                bailId: row.id,
              },
              showPagination: true,
              typeName: 'config-serial-sharing-bail-detail',
              type,
              width: '80%',
            };
            break;
          case 'adjustBail':
            this.uData = { ...row };
            this.dialogAdjustBailShow = true;
            break;
          case 'merchantWithdraw':
            this.dialogMerchantWithdrawShow = true;
            break;
          default:
            break;
        }
      },
      refreshBailTable() {
        this.$refs.bailTable.getTableList();
      },
    },
  };
</script>
