<template>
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
      label-width="auto"
    >
    </elm-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useSearch } from '@/hooks/event/useSearch';
  import { useProject, useProjectList } from '@/hooks/event/useProject';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          feesCategoriesList: [],
        },
        formData: {
          ref: null,
          data: {
            projectId: '',
            categoryId: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            // { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              event: 'setProjectId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
            {
              label: '收费类别',
              value: 'categoryId',
              type: 'select',
              list: 'feesCategoriesList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
      };
    },
    async created() {
      this.getFeesCategoriesList();
      const { projectId, projectList } = await useProjectList();
      this.formData.data.projectId = projectId;
      this.listTypeInfo.projectList = projectList;
      await useSearch(this.formData.data);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getFeesCategoriesList() {
        this.listTypeInfo.feesCategoriesList = await this.getSelectData({ apiName: 'feeCategoriesList' });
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
