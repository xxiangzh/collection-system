<template>
  <search-wrap v-bind="$attrs" v-on="$listeners">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :rules="formData.rules"
      :field-list="formData.fieldList"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      label-width="80px"
      inline
    >
    </elm-form>
  </search-wrap>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import { DEFAULTLIST, BTN_LIST } from './searchForm.jsx';
  import SearchWrap from './searchWrap.vue';

  export default {
    props: {
      outFieldList: {
        type: Array,
        default: () => [],
      },
      initProjectId: {
        // 是否初始化物业项目，true时不默认项目
        type: Boolean,
        default: false,
      },
    },
    components: {
      SearchWrap,
    },
    mounted() {
      this.$nextTick(() => {
        this.formData.fieldList = [
          ...DEFAULTLIST,
          ...this.outFieldList,
          {
            type: 'button',
            className: 'form-item--btns',
          },
        ];
        this.outFieldList.forEach((item) => {
          this.$set(this.formData.data, item.value, '');
        });

        // initProjectId 项目需要清除图标
        this.formData.fieldList = this.formData.fieldList.map((item) => {
          if (item.value === 'projectId') item.el.clearable = this.initProjectId;
          return item;
        });
      });
    },
    data() {
      return {
        cityList: [],
        projectList: [],
        formData: {
          ref: null,
          rules: {},
          fieldList: [],
          data: {
            cityCode: '', // 城市
            projectId: '', // 物业项目
          },
          btnList: BTN_LIST,
        },
        listTypeInfo: {
          cityList: [],
          projectList: [],
        },
      };
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const list = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
        this.listTypeInfo.cityList = [];
        Object.values(list).forEach((item) => {
          this.listTypeInfo.cityList.push(item);
        });
        const { projectList, projectId } = await useProjectList({});
        Object.values(projectList).forEach((item) => {
          this.listTypeInfo.projectList.push(item);
        });

        // initProjectId 项目无默认值
        this.formData.data.projectId = this.initProjectId ? '' : projectId ? Number(projectId) : projectId;
        this.$emit('init', this.formData.data.projectId);
      },
      async cityChange(val) {
        const obj = {
          cityCode: val,
          cityCodes: val,
          projectId: '',
        };
        const { projectList } = await useProjectList(obj);
        this.listTypeInfo.projectList = [];
        Object.values(projectList).forEach((item) => {
          this.listTypeInfo.projectList.push(item);
        });
        val && (this.formData.data.projectId = this.listTypeInfo.projectList[0].value);
      },
      handleEvent(e) {
        e === 'cityChange' && this.cityChange(this.formData.data.cityCode);
      },
      handleClick(e) {
        e === 'reset' && ((this.formData.data.cityCode = ''), this.cityChange(''));
        e === 'reset' && this.initProjectId && (this.formData.data.projectId = '');
        this.$emit('updateFormData', e, this.formData.data);
      },
    },
  };
</script>
