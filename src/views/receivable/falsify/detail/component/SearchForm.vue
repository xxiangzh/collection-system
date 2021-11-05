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
          ref="cascader"
          :level="2"
          @change="(data) => $emit('handleChange', data)"
          :style="{ width: '240px' }"
          placeholder="请选择城市"
        />
      </template>
    </elm-form>
  </search-layout>
</template>

<script>
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import ElmCascader from '@/components/ElmCascader/index.vue';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
      ElmCascader,
    },
    data() {
      return {};
    },
    props: {
      dialogBatchShow: {
        type: Boolean,
        default: false,
      },
      listTypeInfo: {
        type: Object,
        default: () => {
          return {
            deductionList: [], // 违约类型
            companyList: [], // 公司名称
            cityList: [],
            projectManageList: [], // 项管中心
            buildingsList: [], // 楼栋单元
            feeList: [], // 收费类别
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
          };
        },
      },
      fieldAllList: {
        type: Array,
        default: () => [],
      },
    },
    watch: {},
    created() {},
    methods: {},
  };
</script>
