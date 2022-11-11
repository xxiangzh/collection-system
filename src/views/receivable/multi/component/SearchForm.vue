<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" ref="search" />
</template>

<script>
  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {
            contractNo: '',
            renterName: '',
          },
          fieldList: [
            {
              label: '客户名称',
              value: 'renterName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '合同编号',
              value: 'contractNo',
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
