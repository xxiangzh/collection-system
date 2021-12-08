<template>
  <div>
    <search-form
      ref="searchform"
      :dialogBatchShow="dialogBatchShow"
      :fieldAllList="fieldAllList"
      :listTypeInfo="listTypeInfo"
      :formData="formData"
      @handleChange="handleChange"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
      @getFormFields="(data) => (formData.fieldList = data)"
    />
    <div class="table-content">
      <!-- <page-operation @action="handleTable" /> -->
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-batch v-if="dialogBatchShow" v-model="dialogBatchShow" :listTypeInfo="listTypeInfo"></dialog-batch>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch, resetSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST, DEDUCTION_LIST } from './constant/searchFields';

  // 组件
  import pageTable from './component/Table.vue';
  // import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogBatch from './component/DialogBatch.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogBatch,
      // pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogBatchShow: false,
        uData: null,

        // ----------------------searchForm-data-------------------------------
        fieldAllList: FIELD_LIST,
        listTypeInfo: {
          deductionList: DEDUCTION_LIST, // 违约类型
          companyList: [], // 公司名称
          cityList: [],
          projectManageList: [], // 项管中心
          buildingsList: [], // 楼栋单元
          feeList: [], // 收费类别
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: '',
            roomNo: '',
            receivableId: '',
            productId: '',
            isDeduction: '',
            customerName: '',
            projectId: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [],
        },
      };
    },
    created() {
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @batch-reduction 批量减免
       * @reduction 减免
       */
      handleTable(action, row) {
        switch (action) {
          case 'reduction':
            this.uData = row;
            this.dialogShow = true;
            break;
          case 'batch-reduction':
            // this.uData = { ...row, isEdit: true };
            this.dialogBatchShow = true;
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async getSelect() {
        const { projectId, projectList } = await useProjectList(this.formData.data);
        this.listTypeInfo.projectList = projectList;
        this.formData.data.projectId = projectId;
        await useSearch(this.formData.data);
        this.listTypeInfo.companyList = await this.getSelectData({ apiName: 'companyList' });
        // this.listTypeInfo.cityList = await this.getSelectData({ apiName: 'cityList' });
        this.listTypeInfo.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.formData.data.projectId },
          keepRest: true,
          alias: {
            value: 'id',
            label: ['name', 'unitName'],
          },
        });
        this.listTypeInfo.feeList = await this.getSelectData({ apiName: 'feeList', params: { id: projectId } });
        // TODO: 关联对象数据字段只要规划房间/专有产权车位数据
        const chargeObjectList = await useDictionary('SPTPE');
        this.listTypeInfo.linkObjectList = chargeObjectList;
      },
      handleChange(val) {
        this.formData.data.cityCode = val.cityCode;
        this.handleEvent('cityList');
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'companyList':
          case 'cityList':
          case 'projectManageList':
            const { projectId, projectList } = await useProjectList(this.formData.data);
            console.log(this.formData.data, 'daddd');
            this.listTypeInfo.projectList = projectList;
            this.formData.data.projectId = projectId;
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        console.log(evName, 'name');
        switch (evName) {
          case 'search':
            useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            this.$refs.searchform.$refs.cascader.cascaderVal = ''; // 手动清空城市列表选择框
            await this.handleChange({ cityCode: '' }); // 清空后重新获取projectId
            resetSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
