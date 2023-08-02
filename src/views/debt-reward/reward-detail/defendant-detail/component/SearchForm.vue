<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data"></search-form-prefix>
</template>

<script>
  import { MAINTAIN_TYPE, ACTIVE_STATUS } from '../constant/index';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          maintainTypeList: MAINTAIN_TYPE,
          activeStatusList: ACTIVE_STATUS,
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '房间号',
              value: 'roomNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '维护方式',
              value: 'type',
              type: 'select',
              list: 'maintainTypeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '状态',
              value: 'status',
              type: 'select',
              list: 'activeStatusList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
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
