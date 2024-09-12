<template>
  <search-form-prefix
    :labelWidth="'auto'"
    :field-list="formData.fieldList"
    :data="formData.data"
    :resetSearchFields="true"
    :initProjectList="true"
    :initProjectId="true"
    :initSearch="false"
    :listTypeInfo="listTypeInfo"
  />
</template>

<script>
  import { OR } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          orList: OR,
        },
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
            {
              label: '是否启用',
              value: 'isEnable',
              type: 'select',
              list: 'orList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '创建人',
              value: 'createBy',
              type: 'input',
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
  };
</script>
