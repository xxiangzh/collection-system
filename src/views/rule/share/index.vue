<template>
  <div>
    <search-form
      :fieldAllList="fieldAllList"
      :listTypeInfo="listTypeInfo"
      :formData="formData"
      @handleClick="handleClick"
      @getFormFields="(data) => (formData.fieldList = data)"
    />
    <div class="table-content">
      <page-operation @action="handleTableClick" />
      <page-table @action="handleTableClick" />
    </div>
    <dialog-log v-if="logVisible" v-model="logVisible"></dialog-log>
    <new-dialog v-if="newDialogshow" v-model="newDialogshow" :listTypeInfo="listTypeInfo" :update-row="dialogRow"></new-dialog>
    <!-- <share-dialog v-if="shareDialogShow" v-model="shareDialogShow" :update-row="shareRow"></share-dialog> -->
    <meter-dialog v-if="meterVisible" v-model="meterVisible"></meter-dialog>
    <meter-add-dialog v-if="meterAddVisible" v-model="meterAddVisible"></meter-add-dialog>
    <object-dialog v-if="objectVisible" v-model="objectVisible"></object-dialog>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useSearch, resetSearch } from '@/hooks/event/useSearch';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from './constant/searchFields';

  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import newDialog from './component/dialog/newDialog.vue';
  // import shareDialog from './component/dialog/shareDialog.vue';
  import DialogLog from './component/dialog/DialogLog.vue';
  import MeterDialog from './component/dialog/MeterDialog.vue';
  import MeterAddDialog from './component/dialog/MeterAddDialog.vue';
  import ObjectDialog from './component/dialog/ObjectDialog.vue';

  export default {
    name: 'share',

    components: {
      SearchForm,
      pageOperation,
      pageTable,
      newDialog,
      // shareDialog,
      DialogLog,
      MeterDialog,
      MeterAddDialog,
      ObjectDialog,
    },

    data() {
      return {
        newDialogshow: false,
        // shareDialogShow: false,
        logVisible: false,
        meterVisible: false,
        meterAddVisible: false,
        objectVisible: false,

        /* ---------------------- searchform data ---------------------*/
        // #region
        fieldAllList: FIELD_LIST,
        listTypeInfo: {
          projectList: [], // 物业项目
          shareValueList: [], // 分摊值计入
          shareWaylist: [], // 分摊方式
          shareTypeList: [], // 分摊基数类型
          feesCategoriesList: [],
        },
        formData: {
          ref: null,
          data: {
            projectId: '', // 物业项目
            type: '', // 分摊方式
            way: '', // 分摊基数类型
            name: '',
            productId: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [],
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
      handleTableClick(action, row) {
        switch (action) {
          case 'create':
            this.dialogRow = null;
            this.newDialogshow = true;
            break;
          case 'edit':
            this.dialogRow = { ...row, isEdit: true };
            this.newDialogshow = true;
            break;
          case 'detail':
            this.dialogRow = { ...row, detail: true, isEdit: true };
            this.newDialogshow = true;
            break;
          case 'delete':
            this.deleteData({ id: row.id });
            break;
          // case 'share':
          //   this.shareRow = { ...row };
          //   this.shareDialogShow = true;
          //   break;
          case 'meter':
            console.log('meter');
            this.meterVisible = true;
            break;
          case 'object':
            console.log('object');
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
        const { projectId, projectList } = await useProjectList();
        this.formData.data.projectId = projectId;
        this.listTypeInfo.projectList = projectList;
        await useSearch(this.formData.data);
        // 分摊值计入
        this.listTypeInfo.shareValueList = await this.getSelectData({
          apiName: 'getProductList',
          params: { projectId },
        });
        console.log(this.listTypeInfo.shareValueList, ' this.listTypeInfo.shareValueList');
        // 分摊方式
        this.listTypeInfo.shareWaylist = await useDictionary('SHTYPE');
        // 分摊基数类型
        this.listTypeInfo.shareTypeList = await useDictionary('SHBASE');
        await useSearch(this.formData.data); // 搜索
      },

      async handleClick(evName) {
        switch (evName) {
          case 'search':
            useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            // this.$emit('search');
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            resetSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
      // #endregion
    },
  };
</script>

<style lang="scss" scoped></style>
