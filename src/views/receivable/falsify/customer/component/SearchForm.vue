<!--
 * @Author: your name
 * @Date: 2021-11-04 09:23:44
 * @LastEditTime: 2021-11-05 16:49:51
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\receivable\falsify\customer\component\SearchForm.vue
-->
<template>
  <search-layout :data="formData.fieldList" @getFormFields="(data) => (formData.fieldList = data)" @handleClick="handleClick">
    <div class="search-form">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        inline
        label-width="initial"
      >
      </elm-form>
    </div>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useSearch, resetSearch } from '@/hooks/event/useSearch';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    data() {
      return {
        listTypeInfo: {
          buildingsList: [],
          feeList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: undefined, // 楼栋单元
            productId: '', // 收费类别
            customerName: '',
            projectId: null,
            roomNo: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: FIELD_LIST,
        },
      };
    },
    async created() {
      const { projectId, projectList } = await useProjectList();
      this.formData.data.projectId = projectId;
      this.listTypeInfo.projectList = projectList;
      await useSearch(this.formData.data);
      this.getSelectList();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getSelectList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.formData.data.projectId },
        });
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'feeList',
          params: { projectId: this.formData.data.projectId },
        });
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            // this.$emit('search');
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            resetSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
