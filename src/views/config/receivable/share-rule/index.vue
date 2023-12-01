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
      <page-operation @action="handleClick" />
      <page-table @action="handleClick" />
    </div>
    <dialog-log v-if="logVisible" v-model="logVisible" :log-data="rowData"></dialog-log>
    <new-dialog v-if="newDialogshow" v-model="newDialogshow" :listTypeInfo="listTypeInfo" :update-row="rowData"></new-dialog>
    <meter-dialog v-if="meterVisible" v-model="meterVisible" :update-row="rowData"></meter-dialog>
    <object-dialog v-if="objectVisible" v-model="objectVisible" :update-row="rowData"></object-dialog>
    <SharePriceAdd
      :dialogData="dialogDataSharePriceAdd"
      v-if="dialogDataSharePriceAdd.show"
      v-model="dialogDataSharePriceAdd.show"
    />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from './constant/searchFields';

  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogLog from './component/dialog/DialogLog.vue';
  import NewDialog from './component/dialog/newAddDialog.vue';
  import MeterDialog from './component/dialog/MeterDialog.vue';
  import ObjectDialog from './component/dialog/ObjectDialog.vue';
  import SharePriceAdd from './component/dialog/SharePriceAdd.vue';

  export default {
    name: 'shareRule',
    components: {
      pageOperation,
      pageTable,
      NewDialog,
      DialogLog,
      MeterDialog,
      ObjectDialog,
      SharePriceAdd,
    },
    data() {
      return {
        newDialogshow: false,
        logVisible: false,
        meterVisible: false,
        meterAddVisible: false,
        objectVisible: false,
        rowData: {},
        dialogDataSharePriceAdd: {
          show: false,
          title: '',
          type: '',
          data: {},
        },

        /* ---------------------- searchform data ---------------------*/
        // #region
        listTypeInfo: {
          // projectList: [], // 物业项目
          shareValueList: [], // 分摊值计入
          shareTypeList: [], // 分摊方式
          shareWayList: [], // 分摊基数类型
          // shareRuleNameOrCode: '', // 分摊方案
        },
        formData: {
          ref: null,
          data: {
            projectId: '', // 物业项目
            shareRuleType: '', // 分摊方式
            shareRuleWay: '', // 分摊基数类型
            shareRuleNameOrCode: '', // 分摊方案
            productId: '', // 分摊值计入
          },
          rules: {},

          fieldList: FIELD_LIST,
        },
        // #endregion
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('logs', ['getlogsData']),
      async handleClick(action, row) {
        switch (action) {
          case 'create':
            this.rowData = null;
            await this.getSelect();
            this.newDialogshow = true;
            break;
          case 'price':
            this.dialogDataSharePriceAdd = {
              ...this.dialogDataSharePriceAdd,
              show: true,
              title: '单价维护',
              type: action,
              data: { projectId: useProject().projectId },
            };
            break;
          case 'edit':
            this.rowData = { ...row, isEnable: row.isEnable ? 1 : 0, isEdit: true };
            await this.getSelect();
            this.newDialogshow = true;
            break;
          case 'log':
            await this.getLogList(row);
            this.logVisible = true;
            break;
          case 'meter':
            this.rowData = { shareRuleName: row.shareRuleName, projectId: row.projectId, shareRuleId: row.shareRuleId };
            this.meterVisible = true;
            break;
          case 'object':
            this.rowData = {
              shareRuleName: row.shareRuleName,
              projectId: row.projectId,
              shareRuleId: row.shareRuleId,
              shareRuleType: row.shareRuleType,
              isExcludeEmpty: row.isExcludeEmpty,
            };
            this.objectVisible = true;
            break;
          default:
            break;
        }
      },

      // 获取日志信息
      async getLogList(row) {
        const data = await this.getlogsData({ params: { shareRuleId: row.shareRuleId || 0 } });
        this.rowData = data;
      },

      /* ---------------------- searchform 方法 ---------------------*/
      // #region
      async getSelect() {
        // 物业项目
        const { projectId } = await useProject();
        this.formData.data.projectId = projectId;

        const [shareValueList, shareTypeList, shareWayList, productChargeList] = await Promise.all([
          // 分摊值计入
          this.getSelectData({
            apiName: 'getProductList',
            params: { projectId },
            alias: {
              label: 'productName',
              value: 'productId',
            },
          }),
          // 分摊方式
          useDictionary('SHTYPE'),
          // 分摊基数类型
          useDictionary('SHBASE'),
          // 指定项目收费项
          this.getSelectData({
            apiName: 'getProductChargeList',
            params: { projectId },
            alias: {
              label: 'name',
              value: 'id',
            },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, shareValueList, shareTypeList, shareWayList, productChargeList };
      },

      async handleEvent(ev, val) {
        if (ev === 'projectId') {
          this.listTypeInfo.shareValueList = await this.getSelectData({
            apiName: 'getProductList',
            params: { projectId: val },
            alias: {
              label: 'productName',
              value: 'productId',
            },
          });

          // 指定项目收费项
          this.listTypeInfo.productChargeList = await this.getSelectData({
            apiName: 'getProductChargeList',
            params: { projectId: val },
            alias: {
              label: 'name',
              value: 'id',
            },
          });
        }
      },

      init() {
        this.getSelect();
      },

      // #endregion
    },
  };
</script>

<style lang="scss" scoped></style>
