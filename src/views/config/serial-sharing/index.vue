<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" @select="selectedRows = $event" />
    </div>
    <DialogAssign v-if="DialogAssignShow" v-model="DialogAssignShow" :update-row="uData" disabled />
    <no-edit-table v-if="dialogBailData.show" v-model="dialogBailData.show" :dialogData="dialogBailData"></no-edit-table>
    <no-edit-table
      v-if="dialogBailDetailData.show"
      v-model="dialogBailDetailData.show"
      :dialogData="dialogBailDetailData"
    ></no-edit-table>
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

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      NoEditTable,
      DialogAssign,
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
                  width: 80,
                  fixed: 'right',
                  render: (h, { row: r }) => {
                    return (
                      <el-button type="text" size="medium" on-click={() => this.handleEvent('bailDetail', r)}>
                        查看流水
                      </el-button>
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
              width: '90%',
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
          default:
            break;
        }
      },
    },
  };
</script>
