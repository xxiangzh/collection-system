<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :resetSearchFields="true"
    :initProjectList="false"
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
          data: {},
          fieldList: [
            {
              label: '短信组合名称',
              value: 'name',
              type: 'input',
              className: 'el-form-label-110',
              el: {
                clearable: true,
              },
            },
            {
              label: '短信组合编码',
              value: 'code',
              type: 'input',
              className: 'el-form-label-110',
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
            {
              label: '是否启用',
              value: 'enableFlag',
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
          ],
        },
      };
    },
  };
</script>
