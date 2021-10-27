<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => (formData.fieldList = data)">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      inline
      label-width="90px"
    >
      <template v-slot:form-cityCode>
        <elm-cascader :level="2" @change="handleChange" :style="{ width: '240px' }" placeholder="请选择城市" />
      </template>
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import ElmCascader from '@/components/ElmCascader/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST, DEDUCTION_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
      ElmCascader,
    },
    data() {
      return {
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
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [],
        },
      };
    },
    props: {
      dialogBatchShow: {
        type: Boolean,
        default: false,
      },
    },
    watch: {
      dialogBatchShow(val) {
        if (val) {
          this.$EventBus.$emit('falsifyDialog', this.listTypeInfo);
        }
      },
    },
    created() {
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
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
        });
        this.listTypeInfo.feeList = await this.getSelectData({ apiName: 'feeList', params: { id: projectId } });
        // TODO: 关联对象数据字段只要规划房间/专有产权车位数据
        const chargeObjectList = await useDictionary('SPTPE');
        this.listTypeInfo.linkObjectList = {
          PLANHOUSE: chargeObjectList.PLANHOUSE,
          EXCLUSIVELOT: chargeObjectList.EXCLUSIVELOT,
        };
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
            this.listTypeInfo.projectList = projectList;
            this.formData.data.projectId = projectId;
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            useSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
