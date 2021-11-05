<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => $emit('getFormFields', data)">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleEvent="(data) => $emit('handleEvent', data)"
      @handleClick="(data) => $emit('handleClick', data)"
      inline
      label-width="90px"
    >
      <template v-slot:form-cityCode>
        <elm-cascader
          :level="2"
          @change="(data) => $emit('handleChangeCascader', data)"
          :style="{ width: '240px' }"
          placeholder="请选择城市"
        />
      </template>
      <template v-slot:form-receivableDate>
        <el-date-picker
          v-model="receivableDate"
          v-bind="$attrs"
          value-format="yyyy-MM"
          @change="changeDate"
          type="month"
          placeholder="选择月"
        >
        </el-date-picker>
      </template>
    </elm-form>
  </search-layout>
</template>

<script>
  // import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import ElmCascader from '@/components/ElmCascader/index.vue';
  // import { useProject, useProjectList } from '@/hooks/event/useProject';
  // import { useSearch } from '@/hooks/event/useSearch';
  // import { FIELD_LIST } from '../constant/searchFields';
  import { getDefaultDate } from '../service/interactors';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
      ElmCascader,
    },
    props: {
      listTypeInfo: {
        type: Object,
        default: () => {
          return {
            companyList: [],
            cityList: [],
            projectManageList: [],
            shareRuleList: [], // 分摊方案list
            projectList: [],
          };
        },
      },
      formData: {
        type: Object,
        default: () => {
          return {
            ref: null,
            data: {
              projectId: '',
              shareRuleId: '',
              receivableDate: '',
            },
            rules: {},
            btnList: [{ label: '查询', type: 'primary', event: 'search' }],
            fieldList: [],
          };
        },
      },
      fieldAllList: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        receivableDate: getDefaultDate(),
        // fieldAllList: FIELD_LIST,
        // listTypeInfo: {
        //   companyList: [],
        //   cityList: [],
        //   projectManageList: [],
        //   shareRuleList: [], // 分摊方案list
        //   projectList: [],
        // },
        // curProjectName: '', // 当前物业项目
        // formData: {
        //   ref: null,
        //   data: {
        //     projectId: '',
        //     shareRuleId: '',
        //     receivableDate: getDefaultDate(),
        //   },
        //   rules: {},
        //   btnList: [{ label: '查询', type: 'primary', event: 'search' }],
        //   fieldList: [],
        // },
        // monthDate: '',
      };
    },
    created() {
      // this.getSelect();
    },
    computed: {},
    methods: {
      changeDate(data) {
        this.receivableDate = data;
        this.$emit('handleChangeDate', data);
      },
      // ...mapActions('selects', ['getSelectData']),
      // async getSelect() {
      //   // 物业项目
      //   const { projectId, projectList, projectName } = await useProjectList(this.formData.data);
      //   this.listTypeInfo.projectList = projectList;
      //   this.formData.data.projectId = projectId;
      //   this.curProjectName = projectName;
      //   useSearch(this.formData.data);
      //   // 公司
      //   this.listTypeInfo.companyList = await this.getSelectData({ apiName: 'companyList' });
      //   // 项管中心
      //   this.listTypeInfo.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
      //   // 分摊方案
      //   this.listTypeInfo.shareRuleList = await this.getSelectData({
      //     apiName: 'getShareRuleList',
      //     params: { projectId },
      //   });
      // },
      // // 获取生成应收相关数据
      // async getShareStatistics() {
      //   const { data } = await getShareStatistics(this.formData.data);
      //   if (data) {
      //     const statisticsData = { ...data, curProjectName: this.curProjectName, month: this.formData.data.receivableDate };
      //     this.$emit('statistics', statisticsData);
      //   }
      // },
      // handleChange(val) {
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
      // async handleClick(evName) {
      //   switch (evName) {
      //     case 'search':
      //       useSearch(this.formData.data);
      //       useProject('set', this.formData.data.projectId);
      //       break;
      //     case 'reset':
      //       await this.formData.ref.resetFields();
      //       useSearch(this.formData.data);
      //       break;
      //     default:
      //       break;
      //   }
      // },
    },
  };
</script>
