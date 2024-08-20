<template>
  <search-form-prefix
    :labelWidth="'auto'"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :resetSearchFields="true"
    :initProjectList="false"
    :initSearch="false"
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
