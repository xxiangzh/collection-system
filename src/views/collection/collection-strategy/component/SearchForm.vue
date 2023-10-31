<template>
  <search-form-prefix
    :labelWidth="'auto'"
    :field-list="formData.fieldList"
    :data="formData.data"
    :resetSearchFields="true"
    :initProjectList="true"
    :initProjectId="true"
    :initSearch="false"
  />
</template>

<script>
  export default {
    name: 'SearchForm',
    data() {
      return {
        formData: {
          data: {
            name: '',
          },
          fieldList: [
            {
              label: '名称',
              value: 'name',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
              },
            },
          ],
        },
      };
    },
  };
</script>
