<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      labelWidth="100px"
    />
    <div class="table-content">
      <page-operation @action="handleClick" />
      <page-table @action="handleClick" />
    </div>
    <dialog-log v-if="logVisible" v-model="logVisible"></dialog-log>
    <new-dialog v-if="newDialogshow" v-model="newDialogshow" :listTypeInfo="listTypeInfo" :update-row="rowData"></new-dialog>
    <meter-dialog v-if="meterVisible" v-model="meterVisible" :update-row="rowData"></meter-dialog>
    <meter-add-dialog v-if="meterAddVisible" v-model="meterAddVisible"></meter-add-dialog>
    <object-dialog v-if="objectVisible" v-model="objectVisible" :update-row="rowData"></object-dialog>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  // import { useSearch } from '@/hooks/event/useSearch';
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from './constant/searchFields';

  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import newDialog from './component/dialog/newDialog.vue';
  import DialogLog from './component/dialog/DialogLog.vue';
  import MeterDialog from './component/dialog/MeterDialog.vue';
  import MeterAddDialog from './component/dialog/MeterAddDialog.vue';
  import ObjectDialog from './component/dialog/ObjectDialog.vue';

  export default {
    name: 'shareRule',

    components: {
      pageOperation,
      pageTable,
      newDialog,
      DialogLog,
      MeterDialog,
      MeterAddDialog,
      ObjectDialog,
    },

    data() {
      return {
        newDialogshow: false,
        logVisible: false,
        meterVisible: false,
        meterAddVisible: false,
        objectVisible: false,
        rowData: {},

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
          // btnList: [
          //   { label: '查询', type: 'primary', event: 'search' },
          //   { label: '重置', type: 'default', event: 'reset' },
          // ],
          fieldList: FIELD_LIST,
        },
        // #endregion
      };
    },

    mounted() {
      this.getSelect();
    },

    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('selects', ['getSelectData']),
      handleClick(action, row) {
        switch (action) {
          case 'create':
            this.rowData = null;
            this.newDialogshow = true;
            break;
          case 'edit':
            this.rowData = { ...row, isEnable: row.isEnable ? 1 : 0, isEdit: true };
            this.newDialogshow = true;
            break;
          case 'log':
            this.rowData = { ...row };
            this.logVisible = true;
            break;
          case 'meter':
            console.log('meter');
            this.rowData = { shareRuleName: row.shareRuleName, projectId: row.projectId, shareRuleId: row.shareRuleId };
            this.meterVisible = true;
            break;
          case 'object':
            console.log('object');
            this.rowData = {
              shareRuleName: row.shareRuleName,
              projectId: row.projectId,
              shareRuleId: row.shareRuleId,
              shareRuleType: row.shareRuleType,
            };
            this.objectVisible = true;
            break;
          default:
            break;
        }
      },

      /* ---------------------- searchform 方法 ---------------------*/
      // #region
      async getSelect() {
        // 物业项目
        const { projectId } = await useProject();
        this.formData.data.projectId = projectId;
        // 分摊值计入
        this.listTypeInfo.shareValueList = await this.getSelectData({
          apiName: 'getProductList',
          params: { projectId },
          alias: {
            label: 'productName',
            value: 'productId',
          },
        });
        // 分摊方式
        this.listTypeInfo.shareTypeList = await useDictionary('SHTYPE');
        // 分摊基数类型
        this.listTypeInfo.shareWayList = await useDictionary('SHBASE');
      },

      // async handleClick(evName) {
      //   switch (evName) {
      //     case 'search':
      //       useSearch(this.formData.data);
      //       useProject('set', this.formData.data.projectId);
      //       // this.$emit('search');
      //       break;
      //     case 'reset':
      //       await this.formData.ref.resetFields();
      //       resetSearch(this.formData.data);
      //       break;
      //     default:
      //       break;
      //   }
      // },
      // #endregion
    },
  };
</script>

<style lang="scss" scoped></style>
