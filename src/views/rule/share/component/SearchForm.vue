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
        inline
        label-width="100px"
      >
      </elm-form>
    </div>
  </search-layout>
</template>

<script>
  // import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  // import { useSearch } from '@/hooks/event/useSearch';
  // import { useProject, useProjectList } from '@/hooks/event/useProject';
  // import { useDictionary } from '@/hooks/data/useDictsData.js';
  // import { FIELD_LIST } from '../constant/searchFields';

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
      return {
        // fieldAllList: FIELD_LIST,
        // listTypeInfo: {
        //   projectList: [], // 物业项目
        //   shareValueList: [], // 分摊值计入
        //   shareWaylist: [], // 分摊方式
        //   shareTypeList: [], // 分摊基数类型
        //   feesCategoriesList: [],
        // },
        // formData: {
        //   ref: null,
        //   data: {
        //     projectId: '', // 物业项目
        //     type: '', // 分摊方式
        //     way: '', // 分摊基数类型
        //     name: '',
        //     productId: '',
        //   },
        //   rules: {},
        //   btnList: [
        //     { label: '查询', type: 'primary', event: 'search' },
        //     // { label: '重置', type: 'default', event: 'reset' },
        //   ],
        //   fieldList: [],
        // },
      };
    },
    async created() {
      // // 物业项目
      // const { projectId, projectList } = await useProjectList();
      // this.formData.data.projectId = projectId;
      // this.listTypeInfo.projectList = projectList;
      // // 分摊值计入
      // this.listTypeInfo.shareValueList = await this.getSelectData({
      //   apiName: 'getProductList',
      //   params: { projectId },
      // });
      // console.log(this.listTypeInfo.shareValueList, ' this.listTypeInfo.shareValueList');
      // // 分摊方式
      // this.listTypeInfo.shareWaylist = await useDictionary('SHTYPE');
      // this.listTypeInfo.shareTypeList = await useDictionary('SHBASE');
      // await useSearch(this.formData.data); // 搜索
    },
    methods: {
      // ...mapActions('selects', ['getSelectData']),
      // async handleClick(evName) {
      //   switch (evName) {
      //     case 'search':
      //       useSearch(this.formData.data);
      //       useProject('set', this.formData.data.projectId);
      //       // this.$emit('search');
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
