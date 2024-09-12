<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @handleEvent="handleEvent"
      @init="init"
    />
    <div class="table-content">
      <page-table @action="handleTable" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-refund v-if="dialogRefundShow" v-model="dialogRefundShow" :update-row="rowData"></dialog-refund>
    <dialog-transfer-other-room
      v-if="dialogTransferOtherRoomShow"
      v-model="dialogTransferOtherRoomShow"
      :update-row="rowData"
    ></dialog-transfer-other-room>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST } from './constant/searchFields';
  import { COLUMNS_DETAIL } from './constant/columns';
  import { customerStatusList } from '@/enums/commonEnum';

  // 组件
  import pageTable from './component/Table.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogTransferOtherRoom from '../collect/component/DialogTransferOtherRoom.vue';

  export default {
    components: {
      pageTable,
      DialogRefund,
      DialogTransferOtherRoom,
    },
    data() {
      return {
        dialogRefundShow: false,
        dialogRedShow: false,
        dialogTransferOtherRoomShow: false,
        rowData: null,
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogPayData: {
          show: false,
        },

        // ----------------------searchForm-data-------------------------------
        listTypeInfo: {
          paywayList: [], // 支付渠道
          approveList: [], // 审批状态
          buildingsList: [],
          customerStatusList,
          chargeChannelTypeList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingIdList: [],
            dataMigrationFlag: true, // 数据迁移标志
            chargeChannelList: [],
          },
          rules: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @new 新增收款
       * @refund 退款
       * @log 日志
       */
      handleTable(action, row) {
        switch (action) {
          case 'refund':
            this.rowData = { ...row };
            this.dialogRefundShow = true;
            break;
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                serialNo: row.no,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'detail':
            this.dialogLogData = {
              show: true,
              title: '查看收费详情',
              params: {
                serialNo: row.no,
              },
              type: action,
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'view-charge-odd-detail',
              width: '1200px',
            };
            break;
          case 'transferOtherRoom':
            this.rowData = { ...row };
            this.dialogTransferOtherRoomShow = true;
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async getSelect(projectId) {
        const [buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, buildingsList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          buildingIdList: [],
        };
      },
      async init() {
        const [paywayList, approveList, chargeChannelTypeList] = await Promise.all([
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
          useDictionary('APPRST'),
          useDictionary('CHRCHL'),
          this.getSelect(useProject().projectId),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, paywayList, approveList, chargeChannelTypeList };
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            if (!val) {
              this.$set(this.formData.data, 'chargeTimeStart', undefined);
              this.$set(this.formData.data, 'chargeTimeEnd', undefined);
              return;
            }
            this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            break;
          case 'businessMonth':
            this.formData.data.businessMonth = `${val}-01`;
            break;
          case 'projectId':
            this.getSelect(val);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
