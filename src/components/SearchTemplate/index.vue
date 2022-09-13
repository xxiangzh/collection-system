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
        this.formData.data.projectId = projectId ? Number(projectId) : projectId;
        this.$emit('init', projectId);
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
        if (val) {
          this.formData.data.projectId = this.listTypeInfo.projectList.at(0).value;
        }
      },
      handleEvent(e) {
        e === 'cityChange' && this.cityChange(this.formData.data.cityCode);
      },
      handleClick(e) {
        e === 'reset' && ((this.formData.data.cityCode = ''), this.cityChange(''));
        this.$emit('updateFormData', e, this.formData.data);
      },
    },
  };
</script>
