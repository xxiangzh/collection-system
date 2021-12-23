<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => $emit('getFormFields', data)">
    <div class="search-form">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        @handleClick="(data) => $emit('handleClick', data)"
        @handleEvent="handleEvent"
        inline
        label-width="100px"
      >
      </elm-form>
    </div>
  </search-layout>
</template>

<script>
  import SearchLayout from '@/components/SearchLayout/index.vue';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    props: {
      listTypeInfo: {
        type: Object,
        default: () => {
          return {
            projectList: [], // 物业项目
            shareValueList: [], // 分摊值计入
            shareWaylist: [], // 分摊方式
            shareTypeList: [], // 分摊基数类型
            feesCategoriesList: [],
          };
        },
      },
      formData: {
        type: Object,
        default: () => {
          return {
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
              // { label: '重置', type: 'default', event: 'reset' },
            ],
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
      return {};
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'collectionTime':
            if (!val) {
              this.$set(this.formData.data, 'chargeTimeStart', undefined);
              this.$set(this.formData.data, 'chargeTimeEnd', undefined);
              return;
            }
            this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
