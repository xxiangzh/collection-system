<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
</template>

<script>
  import searchFormPrefix from '@/components/SearchFormPrefix/index.vue';

  export default {
    name: 'SearchForm',
    components: {
      searchFormPrefix,
    },
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {
            chargeObjectName: '',
            customerName: '',
            debtTotalAmount: '',
          },
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '总欠费金额',
              value: 'debtTotalAmount',
              type: 'inputNumber',
              hidden: true,
              el: {
                clearable: true,
                controls: false,
                min: 0,
              },
            },
            {
              label: '客户手机号',
              value: 'customerMobile',
              type: 'input',
              hidden: true,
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
