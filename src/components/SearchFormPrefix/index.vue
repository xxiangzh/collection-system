<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => (formData.fieldList = data)">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      :btnList="formData.btnList"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      inline
      :label-width="labelWidth"
    >
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch, resetSearch } from '@/hooks/event/useSearch';
  import { deepClone } from '@/utils/util';
  import { FIELD_LIST } from './searchFields';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    props: {
      fieldList: {
        type: Array,
        default: () => [],
      },
      data: {
        type: Object,
        default: () => {},
      },
      listTypeInfo: {
        type: Object,
        default: () => {},
      },
      labelWidth: {
        type: String,
        default: '80px',
      },
      initSearch: {
        type: Boolean,
        default: true,
      },
      initProjectId: {
        type: Boolean,
        default: false,
      },
      resetSearchFields: {
        type: Boolean,
        default: false,
      },
    },
    data() {
      return {
        fieldAllList: [],
        listTypeInfoList: {
          cityList: {},
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            cityCode: '',
            projectId: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [],
        },
        initParams: {}, // 初始化查询参数
        tableData: {},
      };
    },
    created() {
      this.fieldAllList = [
        ...this.initFields,
        ...this.fieldList,
        {
          type: 'button',
          className: 'form-item--btns',
        },
      ];

      this.listTypeInfoList = { ...this.listTypeInfoList, ...this.listTypeInfo };
      this.initParams = deepClone(this.formData.data);
      this.init();
    },
    computed: {
      initFields() {
        return this.resetSearchFields ? [] : FIELD_LIST;
      },
    },
    watch: {
      listTypeInfo: {
        handler() {
          this.listTypeInfoList = { ...this.listTypeInfoList, ...this.listTypeInfo };
        },
        deep: true,
      },
      data: {
        handler(val) {
          if (val) {
            this.$set(val, 'cityCode', this.formData.data.cityCode);
            this.$set(val, 'projectId', this.formData.data.projectId);
            this.formData.data = val;
          }
        },
        deep: true,
        immediate: true,
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 项目列表
        const { projectId, projectList } = await useProjectList(this.formData.data);
        this.listTypeInfoList.projectList = projectList;

        // initProjectId 项目需要清除图标并无默认值
        this.fieldAllList = this.fieldAllList.map((item) => {
          if (item.value === 'projectId') item.el.clearable = this.initProjectId;
          return item;
        });
        this.formData.data.projectId = this.initProjectId ? '' : projectId;

        if (this.initSearch) {
          this.tableData = await useSearch(this.formData.data);
          this.$emit('init', this.tableData);
        } else {
          // 不在组件里进行搜索
          await this.$store.commit(`common/SET_SEARCH_KEYS`, this.formData.data);
        }
        // 城市列表
        const cityList = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
        this.listTypeInfoList.cityList = cityList;
        // 公司列表-项管中心-暂时注掉
        // this.listTypeInfoList.companyList = await this.getSelectData({ apiName: 'companyList' });
        // this.listTypeInfoList.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
      },
      async handleEvent(ev, val) {
        this.$emit('handleEvent', ev, val);
        switch (ev) {
          case 'companyList':
          case 'cityList':
          case 'projectManageList':
            const { projectId, projectList } = await useProjectList(this.formData.data);
            this.listTypeInfoList.projectList = projectList;
            this.formData.data.projectId = projectId;
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            // 查询并设置project
            const data = await useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            this.$emit('handleResult', data);
            break;
          case 'reset':
            // 重置
            await this.formData.ref.resetFields();
            // 重置一些没有挂在form组件里的属性（例如时间可能会被分成开始时间、结束时间，resetFields无法重置这个开始时间、结束时间）
            this.formData.data = deepClone(this.initParams); // for 带有日期的组件
            const result = await resetSearch(this.formData.data, this.initProjectId);
            // 重置城市-重新请求项目数据
            const { projectList } = await useProjectList({});
            this.listTypeInfoList.projectList = projectList;
            this.$emit('handleResult', result); // 获取查询结果
            break;
          default:
            break;
        }
      },
    },
  };
</script>
