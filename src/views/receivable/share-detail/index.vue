<!--
 * @Author: wyf
 * @Date: 2021-10-12 10:54:31
 * @LastEditTime: 2021-11-11 17:23:29
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\index.vue
-->
<template>
  <div>
    <!-- <search-form
      ref="searchForm"
      :fieldAllList="fieldAllList"
      :listTypeInfo="listTypeInfo"
      :formData="formData"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      @handleChangeCascader="handleChangeCascader"
      @handleChangeDate="handleChangeDate"
      @getFormFields="(data) => (formData.fieldList = data)"
    /> -->
    <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" labelWidth="90px" />
    <!-- @statistics="getStatistics" -->
    <div class="table-content">
      <el-tabs type="card" v-model="formData.data.completedShare" class="tabs-card mb-15">
        <el-tab-pane name="0">
          <span slot="label">待分摊<span class="badge ml-5">15</span></span>
        </el-tab-pane>
        <el-tab-pane name="1">
          <span slot="label">已分摊<span class="badge ml-5">15</span></span>
        </el-tab-pane>
      </el-tabs>
      <page-operation :completedShare="formData.data.completedShare" @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-confirm v-if="confirmVisible" v-model="confirmVisible" @handleConfirm="handleConfirm"></dialog-confirm>
    <dialog-log v-if="logVisible" v-model="logVisible"></dialog-log>
    <dialog-share-num v-if="shareNumVisible" v-model="shareNumVisible"></dialog-share-num>
    <dialog-share-account v-if="shareAccountVisible" v-model="shareAccountVisible"></dialog-share-account>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  // import { useSearch, resetSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST } from './constant/searchFields';
  import { getDefaultDate, getShareStatistics } from './service/interactors';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  // import SearchForm from './component/SearchForm.vue';
  import DialogConfirm from './component/DialogConfirm.vue';
  import DialogLog from './component/DialogLog.vue';
  import DialogShareNum from './component/DialogShareNum.vue';
  import DialogShareAccount from './component/DialogShareAccount.vue';

  export default {
    components: {
      pageTable,
      // SearchForm,
      pageOperation,
      DialogConfirm,
      DialogLog,
      DialogShareNum,
      DialogShareAccount,
    },
    data() {
      return {
        confirmVisible: false,
        logVisible: false,
        shareNumVisible: false,
        shareAccountVisible: false,
        /* ------------search data--------------------- */
        // #region
        // fieldAllList: FIELD_LIST,
        listTypeInfo: {
          companyList: [],
          cityList: [],
          projectManageList: [],
          shareRuleList: [], // 分摊方案list
          projectList: [],
        },
        curProjectName: '', // 当前物业项目
        formData: {
          ref: null,
          data: {
            projectId: '',
            shareRuleId: '',
            receivableDate: getDefaultDate(),
            completedShare: '0',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: FIELD_LIST,
        },
        // #endregion
      };
    },
    created() {
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @reveive 生成应收
       * @share 分摊计算
       */
      handleTable(action) {
        switch (action) {
          case 'reveive':
            this.$refs.searchForm.getShareStatistics();
            if (JSON.stringify(this.confirmData) !== '{}') {
              console.log(this.confirmData, 'this.confirmData');
              this.dialogConfirmShow = true;
            }
            break;
          case 'share':
            this.confirmVisible = true;
            break;
          case 'log':
            this.logVisible = true;
            break;
          case 'number':
            this.shareNumVisible = true;
            break;
          case 'account':
            this.shareAccountVisible = true;
            break;
          default:
            break;
        }
      },
      // getStatistics(val) {
      //   this.confirmData = val;
      // },

      /* ---------------------- 弹窗方法 ---------------------*/
      handleConfirm() {},

      /* ---------------------- searchform 组件方法 ---------------------*/
      // #region
      async getSelect() {
        // 物业项目
        const { projectId } = await useProject(this.formData.data);
        // this.listTypeInfo.projectList = projectList;
        // this.formData.data.projectId = projectId;
        // this.curProjectName = projectName;
        // useSearch(this.formData.data);
        // 公司
        // this.listTypeInfo.companyList = await this.getSelectData({ apiName: 'companyList' });
        // 项管中心
        // this.listTypeInfo.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
        // 分摊方案
        this.listTypeInfo.shareRuleList = await this.getSelectData({
          apiName: 'getShareRuleList',
          params: { projectId },
        });
      },
      // 获取生成应收相关数据
      async getShareStatistics() {
        const { data } = await getShareStatistics(this.formData.data);
        if (data) {
          const statisticsData = { ...data, curProjectName: this.curProjectName, month: this.formData.data.receivableDate };
          this.$emit('statistics', statisticsData);
        }
      },
      // handleChangeCascader(val) {
      //   this.formData.data.cityCode = val.cityCode;
      //   this.handleEvent('cityList');
      // },
      // handleChangeDate(val) {
      //   this.formData.data.receivableDate = val;
      // },
      // async handleEvent(ev) {
      //   switch (ev) {
      //     case 'companyList':
      //     case 'cityList':
      //     case 'projectManageList':
      //       const { projectId, projectList, projectName } = await useProjectList(this.formData.data);
      //       this.listTypeInfo.projectList = projectList;
      //       this.formData.data.projectId = projectId;
      //       this.curProjectName = projectName;
      //       break;
      //     case 'shareRuleId':
      //       break;
      //     case 'projectId':
      //       break;
      //     default:
      //       break;
      //   }
      // },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            // useSearch(this.formData.data);
            // useProject('set', this.formData.data.projectId);
            break;
          case 'reset':
            // await this.formData.ref.resetFields();
            // resetSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
      // #endregion
    },
  };
</script>
