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
  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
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
          ],
        },
      };
    },
  };
</script>
