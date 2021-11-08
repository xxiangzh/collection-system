<template>
  <search-layout>
    <div class="search-form">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        @handleClick="handleClick"
        inline
        label-width="80px"
      >
      </elm-form>
    </div>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useSearch } from '@/hooks/event/useSearch';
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
            // { label: '重置', type: 'default', event: 'reset' },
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
          params: { id: this.formData.data.projectId },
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
            useSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
